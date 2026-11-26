import {FormEvent, useState} from 'react';
import {CheckCircle2, Mail, MapPin, Clock, Sparkles} from 'lucide-react';
import {SITE_CONFIG, UI_COPY} from '../../data/siteContent';
import {Language} from '../../types/content';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({language}: ContactPageProps) {
  const copy = UI_COPY[language];
  const formCopy = copy.contactForm;
  const pageMeta = copy.pageLabels.contact;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(formCopy.topics[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !message.trim()) {
      setError(formCopy.errorRequired);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      setError(formCopy.errorEmail);
      return;
    }

    setSubmitted(true);
  };

  const mailtoHref = `mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
    `[Mosarof Creator BD] ${topic} — ${name}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`
  )}`;

  const handleReset = () => {
    setName('');
    setEmail('');
    setMessage('');
    setError(null);
    setSubmitted(false);
  };

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
      <header className="space-y-3 border-b border-slate-100 pb-6">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          {pageMeta.title}
        </h1>
        <p className="text-base text-slate-600 max-w-2xl">{pageMeta.subtitle}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Form Card */}
        <div className="lg:col-span-7 bg-white border border-sky-100 rounded-2xl p-6 sm:p-8">
          {submitted ? (
            <div className="py-6 space-y-5">
              <div className="inline-flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                <span>{formCopy.successTitle}</span>
              </div>
              <p className="text-base text-slate-600 leading-relaxed">
                {formCopy.successBody}
              </p>
              <div className="p-4 bg-sky-50/70 border border-sky-100 rounded-xl text-sm text-slate-700 space-y-1">
                <p>
                  <span className="font-semibold">{formCopy.nameLabel}:</span>{' '}
                  {name}
                </p>
                <p>
                  <span className="font-semibold">{formCopy.emailLabel}:</span>{' '}
                  {email}
                </p>
                <p>
                  <span className="font-semibold">{formCopy.topicLabel}:</span>{' '}
                  {topic}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>{formCopy.openEmailApp}</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2.5 text-sm font-semibold text-sky-800 bg-sky-50 border border-sky-200 hover:border-sky-400 rounded-lg transition-colors cursor-pointer"
                >
                  {formCopy.sendAnother}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="space-y-1">
                <h2 className="text-xl font-bold text-slate-900">
                  {formCopy.title}
                </h2>
                <p className="text-sm text-slate-600">{formCopy.subtitle}</p>
              </div>

              {error && (
                <div
                  role="alert"
                  className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-sm font-medium text-rose-800"
                >
                  {error}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {formCopy.nameLabel}
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={formCopy.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-sky-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    {formCopy.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={formCopy.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-sky-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-topic"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {formCopy.topicLabel}
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-sky-200 rounded-xl text-slate-900 focus:outline-none focus:border-sky-500"
                >
                  {formCopy.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-slate-800"
                >
                  {formCopy.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={formCopy.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-sky-200 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-sky-500 resize-y"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl transition-colors cursor-pointer"
              >
                {formCopy.submitBtn}
              </button>
            </form>
          )}
        </div>

        {/* Direct Information Sidebar */}
        <aside className="lg:col-span-5 bg-sky-50/70 border border-sky-100 rounded-2xl p-6 sm:p-8 space-y-6">
          <h2 className="text-xl font-bold text-slate-900">
            {formCopy.directInfoTitle}
          </h2>

          <div className="space-y-5 text-sm">
            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-sky-700 mt-1 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-500">
                  {formCopy.emailField}
                </p>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-sky-800 hover:text-sky-950 break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-emerald-700 mt-1 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-500">
                  {formCopy.locationField}
                </p>
                <p className="font-semibold text-slate-800">
                  {SITE_CONFIG.location[language]}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-sky-700 mt-1 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-500">
                  {formCopy.responseField}
                </p>
                <p className="font-semibold text-slate-800">
                  {SITE_CONFIG.responseTime[language]}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 pt-3 border-t border-sky-100">
              <Sparkles className="w-4 h-4 text-emerald-700 mt-1 shrink-0" aria-hidden="true" />
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-slate-500">
                  {formCopy.focusField}
                </p>
                <p className="text-slate-700 leading-relaxed">
                  {formCopy.focusValue}
                </p>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
