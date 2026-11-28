# Voice Legal Help — Voice-First Legal AI for Indian Citizens

> **Voice First Legal AI powered by AWS and Wispr Flow**

A mobile-first, accessible legal rights and formal complaint assistant built for everyday Indian citizens, rural communities, and shopkeepers across Tier-2 and Tier-3 cities. Citizens can speak in **8 Indian languages & dialects** (Hindi, English, Hinglish, Bhojpuri, Haryanvi, Marathi, Tamil, and Bengali) to understand their legal rights and generate ready-to-submit formal complaints.

---

## How Wispr Flow Powers Voice-First Citizen Intake & Rapid Development

- **Zero-Friction, Hands-Free Dictation Across Dialects:** Every text input in the app — the main `"बोलिए, क्या हुआ?"` story box (with instant `autoFocus`) and all follow-up detail inputs — is optimized for **Wispr Flow** voice dictation (`inputMode="text"`, `spellCheck`, `autoComplete`), letting citizens speak naturally in Hindi, Hinglish, Bhojpuri, or Haryanvi without struggling with small mobile keyboards.
- **Dual Voice Capture:** Alongside Wispr Flow system-wide dictation, the app includes a large 128px built-in microphone button with Web Speech API live streaming and `MediaRecorder` audio playback fallback.
- **Fast AI-Assisted Iteration:** Built rapidly using voice-driven AI workflows, pairing Wispr Flow's natural speech input with modern React + Vite + Tailwind CSS engineering.

---

## How AWS AI Powers Legal Reasoning, Transcription & Voice Playback

Voice Legal Help integrates official **AWS SDK v3** clients in `src/services/awsAiService.js` with **automatic, zero-crash local fallbacks** when AWS credentials are not configured:

1. **Amazon Bedrock (`@aws-sdk/client-bedrock-runtime`):**
   - Uses Claude 3 / Amazon Titan (`InvokeModelCommand`) to analyze the citizen's spoken incident, classify the dispute, explain **3 key Indian legal rights** (**BNSS Section 173 Zero FIR**, **National Cyber Helpline 1930**, **Consumer Protection Act 2019**), and draft a ready-to-submit formal complaint letter.
   - Automatically falls back to the built-in `legalEngine.js` classifier and template generator if AWS keys are absent.
2. **Amazon Transcribe Streaming (`@aws-sdk/client-transcribe-streaming`):**
   - Configured for `hi-IN` and `en-IN` streaming speech-to-text, falling back seamlessly to the browser Web Speech API / `MediaRecorder` when running offline or without keys.
3. **Amazon Polly (`@aws-sdk/client-polly`):**
   - Powers the **"Listen, आवाज़ में सुनें"** button (`SynthesizeSpeechCommand` with `Kajal` neural voice for `hi-IN`/`en-IN`) so citizens with low literacy can hear their legal rights read aloud, falling back to browser `window.speechSynthesis`.

---

## Key Features

- **8 Indian Languages:** हिंदी (Hindi), English, Hinglish, भोजपुरी (Bhojpuri), हरियाणवी (Haryanvi), मराठी (Marathi), தமிழ் (Tamil), বাংলা (Bengali).
- **A-to-Z Indian Law, Authority, Lawyer & Court Navigator:** Covers UPI/Bank Fraud (1930 + RBI Ombudsman), Police FIR Refusal (BNSS 173/175), Consumer Disputes (1915), Divorce/Maintenance (Family Court), Criminal Assault/Bail (Sessions Court), Land/Property (Civil/SDM Court), and Unpaid Salary (Labor Court), plus **NALSA 15100** free government lawyer info.
- **Urgency & Golden Hour Risk Triage:** Risk score (0–100) and a 3-step action timeline.
- **Evidence Checklist & Formal Letter Export:** Interactive evidence checkboxes auto-added as Enclosures, plus **Copy**, **WhatsApp Share**, and **Print / Save PDF**.
- **Security Hardening:** SHA-256 salted citizen authentication, 5-attempt brute-force lockout, XSS input sanitization, and strict `vercel.json` CSP/HSTS headers.

---

## Setup & Running Locally

```bash
# 1. Install dependencies
npm install

# 2. (Optional) Configure AWS AI keys
cp .env.example .env
# Fill in VITE_AWS_REGION, VITE_AWS_ACCESS_KEY_ID, VITE_AWS_SECRET_ACCESS_KEY

# 3. Start local dev server
npm run dev

# 4. Build for production
npm run build
```

> **Disclaimer:** Voice Legal Help provides legal information and complaint draft assistance only. It is not formal legal representation. In an emergency, call **112**, **1930** (Cyber Crime), or **15100** (NALSA Free Legal Aid).
