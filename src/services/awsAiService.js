import {
  BedrockRuntimeClient,
  InvokeModelCommand,
} from '@aws-sdk/client-bedrock-runtime';
import {
  TranscribeStreamingClient,
} from '@aws-sdk/client-transcribe-streaming';
import { PollyClient, SynthesizeSpeechCommand } from '@aws-sdk/client-polly';
import { generateLegalAnalysis } from '../utils/legalEngine';

const AWS_REGION = import.meta.env.VITE_AWS_REGION || 'ap-south-1';
const AWS_ACCESS_KEY_ID = import.meta.env.VITE_AWS_ACCESS_KEY_ID || '';
const AWS_SECRET_ACCESS_KEY = import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '';
const BEDROCK_MODEL_ID =
  import.meta.env.VITE_AWS_BEDROCK_MODEL_ID ||
  'anthropic.claude-3-haiku-20240307-v1:0';
const POLLY_VOICE_ID = import.meta.env.VITE_AWS_POLLY_VOICE_ID || 'Kajal';

export function hasAwsCredentials() {
  return Boolean(AWS_ACCESS_KEY_ID && AWS_SECRET_ACCESS_KEY);
}

function getAwsCredentialsConfig() {
  return {
    region: AWS_REGION,
    credentials: {
      accessKeyId: AWS_ACCESS_KEY_ID,
      secretAccessKey: AWS_SECRET_ACCESS_KEY,
    },
  };
}

/**
 * Returns a configured Amazon Transcribe Streaming client when AWS credentials are present,
 * supporting hi-IN and en-IN voice-to-text, or null to trigger browser Web Speech fallback.
 */
export function getTranscribeClient() {
  if (!hasAwsCredentials()) return null;
  return new TranscribeStreamingClient(getAwsCredentialsConfig());
}

/**
 * Uses Amazon Bedrock (Claude 3 / Titan) to analyze the citizen's story and generate
 * 3 Indian legal rights (BNSS Sec 173 Zero FIR, 1930 Cyber Helpline, Consumer Protection Act 2019)
 * plus a ready-to-submit formal complaint letter.
 * Automatically falls back to the local legal engine when AWS keys are not configured.
 */
export async function analyzeWithBedrockOrFallback({
  transcript,
  answers,
  language,
  user,
  selectedEvidence,
}) {
  const localResult = generateLegalAnalysis(
    transcript,
    answers,
    language,
    user,
    selectedEvidence
  );

  if (!hasAwsCredentials()) {
    return {
      ...localResult,
      provider: 'local-fallback',
    };
  }

  try {
    const client = new BedrockRuntimeClient(getAwsCredentialsConfig());
    const systemPrompt = `You are an Indian Legal Rights Assistant for everyday citizens.
Respond strictly in valid JSON with keys: "categoryLabel", "rights" (array of 3 objects with "law" and "detail"), and "draft" (formal complaint letter addressed to SHO/Cyber Cell/Consumer Commission).
Reference real Indian laws: BNSS Section 173 (Zero FIR), National Cyber Helpline 1930, and Consumer Protection Act 2019.`;

    const userPrompt = `Language: ${language}
Story: ${transcript}
Details: ${JSON.stringify(answers)}
Evidence: ${selectedEvidence.join(', ')}`;

    const isClaude = BEDROCK_MODEL_ID.includes('anthropic');
    const body = isClaude
      ? JSON.stringify({
          anthropic_version: 'bedrock-2023-05-31',
          max_tokens: 1200,
          system: systemPrompt,
          messages: [{ role: 'user', content: userPrompt }],
        })
      : JSON.stringify({
          inputText: `${systemPrompt}\n\n${userPrompt}`,
          textGenerationConfig: { maxTokenCount: 1200, temperature: 0.3 },
        });

    const command = new InvokeModelCommand({
      modelId: BEDROCK_MODEL_ID,
      contentType: 'application/json',
      accept: 'application/json',
      body,
    });

    const response = await client.send(command);
    const decoded = JSON.parse(new TextDecoder().decode(response.body));
    const rawText = isClaude
      ? decoded?.content?.[0]?.text
      : decoded?.results?.[0]?.outputText;

    const parsed = JSON.parse(rawText);
    if (parsed?.categoryLabel && Array.isArray(parsed?.rights) && parsed?.draft) {
      return {
        ...localResult,
        categoryLabel: parsed.categoryLabel,
        rights: parsed.rights.slice(0, 3),
        draft: parsed.draft,
        provider: 'aws-bedrock',
      };
    }
  } catch {
    // Graceful fallback to local engine on network/CORS/key errors
  }

  return {
    ...localResult,
    provider: 'local-fallback',
  };
}

/**
 * Synthesizes speech using Amazon Polly (Kajal / Aditi neural voice) when AWS credentials
 * are configured, returning an object URL for playback. Returns null to fall back to browser speechSynthesis.
 */
export async function synthesizeWithPollyOrNull(text, language = 'hi') {
  if (!hasAwsCredentials() || !text?.trim()) {
    return null;
  }

  try {
    const client = new PollyClient(getAwsCredentialsConfig());
    const command = new SynthesizeSpeechCommand({
      Text: text.slice(0, 2800),
      OutputFormat: 'mp3',
      VoiceId: POLLY_VOICE_ID,
      Engine: 'neural',
      LanguageCode: language === 'en' ? 'en-IN' : 'hi-IN',
    });

    const response = await client.send(command);
    if (response?.AudioStream) {
      const bytes = await response.AudioStream.transformToByteArray();
      const blob = new Blob([bytes], { type: 'audio/mpeg' });
      return URL.createObjectURL(blob);
    }
  } catch {
    // Fall back to browser Web SpeechSynthesis
  }

  return null;
}
