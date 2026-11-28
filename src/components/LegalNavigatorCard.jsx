import { useState } from 'react';
import {
  BookOpen,
  Scale,
  Building2,
  UserCheck,
  Landmark,
  CheckCircle2,
  PhoneCall,
} from 'lucide-react';
import { LEGAL_DOMAINS } from '../data/legalKnowledgeBase';

export default function LegalNavigatorCard({ language, activeDomainId, onSelectExample }) {
  const [selectedId, setSelectedId] = useState(activeDomainId || 'upi_fraud');
  const langKey = language === 'en' ? 'en' : language === 'hinglish' ? 'hinglish' : 'hi';

  const domain =
    LEGAL_DOMAINS.find((d) => d.id === selectedId) || LEGAL_DOMAINS[0];

  return (
    <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#1E3A8A]">
          <BookOpen className="h-6 w-6" aria-hidden="true" />
        </div>
        <div>
          <h2 className="text-lg font-extrabold text-[#1E3A8A] sm:text-xl">
            {langKey === 'en'
              ? 'A-to-Z Indian Law, Lawyer & Court Guide'
              : langKey === 'hinglish'
                ? 'A-to-Z Kanoon, Wakeel aur Court Guide'
                : 'A-to-Z भारतीय कानून, वकील और कोर्ट गाइड'}
          </h2>
          <p className="mt-0.5 text-sm text-slate-600">
            {langKey === 'en'
              ? 'Tap any issue to see exact sections, which authority to contact (RBI, Police, Consumer), which lawyer & which court.'
              : 'कोई भी समस्या चुनें और जानें: कौन सी धारा लगती है, किस विभाग (RBI/थाना/कंज्यूमर) में जाएँ, किस वकील से मिलें और किस कोर्ट में केस जाएगा।'}
          </p>
        </div>
      </div>

      {/* Category Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {LEGAL_DOMAINS.map((item) => {
          const isActive = item.id === domain.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`min-h-[40px] rounded-xl border px-3 py-2 text-sm font-bold transition-colors cursor-pointer ${
                isActive
                  ? 'border-[#1E3A8A] bg-[#1E3A8A] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50 hover:text-[#1E3A8A]'
              }`}
            >
              {item.title[langKey]}
            </button>
          );
        })}
      </div>

      {/* Detailed 4-Pillar A-to-Z Breakdown */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#1E3A8A]">
            <Scale className="h-4 w-4" />
            <span>
              {langKey === 'en'
                ? '1. Applicable Laws & Sections'
                : '1. कौन सी धारा / कानून लगता है'}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
            {domain.laws[langKey]}
          </p>
        </div>

        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-[#059669]">
            <Building2 className="h-4 w-4" />
            <span>
              {langKey === 'en'
                ? '2. Where to Complain (Authority)'
                : '2. कहाँ और किस विभाग में जाएँ'}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
            {domain.authority[langKey]}
          </p>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-amber-800">
            <UserCheck className="h-4 w-4" />
            <span>
              {langKey === 'en'
                ? '3. Which Lawyer You Need'
                : '3. किस वकील (Lawyer) के पास जाएँ'}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
            {domain.lawyer[langKey]}
          </p>
        </div>

        <div className="rounded-xl border border-purple-200 bg-purple-50/50 p-3.5">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-purple-900">
            <Landmark className="h-4 w-4" />
            <span>
              {langKey === 'en'
                ? '4. Which Court & Jurisdiction'
                : '4. किस कोर्ट (Court) में मामला जाएगा'}
            </span>
          </div>
          <p className="mt-1.5 text-sm font-medium leading-relaxed text-slate-800">
            {domain.court[langKey]}
          </p>
        </div>
      </div>

      {/* Step-by-Step Procedure */}
      <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
        <p className="text-sm font-bold text-slate-900">
          {langKey === 'en'
            ? 'Step-by-Step What You Should Do:'
            : 'कदम-दर-कदम आपको क्या करना चाहिए:'}
        </p>
        <ul className="mt-2 space-y-1.5">
          {domain.procedure[langKey].map((step, i) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Free Govt Lawyer Banner (NALSA 15100) + Quick Draft Button */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[#1E3A8A] p-3.5 text-white">
        <div className="flex items-center gap-2.5 text-sm">
          <PhoneCall className="h-5 w-5 shrink-0 text-emerald-300" />
          <span>
            <strong>Free Govt Lawyer (NALSA):</strong> Call{' '}
            <strong>15100</strong> (24x7 मुफ्त कानूनी मदद)
          </span>
        </div>
        {onSelectExample && (
          <button
            type="button"
            onClick={() => onSelectExample(domain)}
            className="rounded-lg bg-[#059669] px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 cursor-pointer"
          >
            {langKey === 'en' ? 'Draft Complaint for This' : 'इस पर शिकायत लिखें'}
          </button>
        )}
      </div>
    </section>
  );
}
