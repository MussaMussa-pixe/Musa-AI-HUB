import { projectTypes } from '../../models/inquiry.js';
import { useInquiryForm } from '../../controllers/useInquiryForm.js';
import Icon from './Icon.jsx';

function Field({ label, name, error, required, children }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-label text-sm font-semibold text-navy-deep">
        {label}{required && <span className="text-error"> *</span>}
      </span>
      {children}
      {error && <span role="alert" className="mt-1 block text-sm text-error">{error}</span>}
    </label>
  );
}

export default function ContactForm() {
  const { values, errors, sent, onChange, submit, sendWhatsApp, reset } = useInquiryForm();

  if (sent) {
    return (
      <div className="animate-pop rounded-xl border border-success/30 bg-white p-10 text-center shadow-card" role="status">
        <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
          <Icon name="check_circle" className="text-4xl" filled />
        </div>
        <h3 className="font-headline text-2xl font-semibold text-navy-deep">Thank you!</h3>
        <p className="mx-auto mt-2 max-w-sm leading-7 text-light-on-surface-variant">
          Your inquiry has been prepared for Musa AI Hub. Please send the message in your email or WhatsApp app to complete it.
        </p>
        <button type="button" onClick={reset} className="btn-outline mt-6">Send another inquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-5 rounded-xl border border-light-outline-variant bg-white p-6 shadow-card md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" required error={errors.name}>
          <input className="field" name="name" value={values.name} onChange={onChange} autoComplete="name" placeholder="Your full name" />
        </Field>
        <Field label="Email Address" required error={errors.email}>
          <input className="field" type="email" name="email" value={values.email} onChange={onChange} autoComplete="email" placeholder="you@company.com" />
        </Field>
        <Field label="Phone Number">
          <input className="field" type="tel" name="phone" value={values.phone} onChange={onChange} autoComplete="tel" placeholder="+92 ..." />
        </Field>
        <Field label="Company Name (Optional)">
          <input className="field" name="company" value={values.company} onChange={onChange} autoComplete="organization" placeholder="Your company" />
        </Field>
      </div>
      <Field label="Project Type">
        <select className="field" name="type" value={values.type} onChange={onChange}>
          {projectTypes.map((t) => <option key={t}>{t}</option>)}
        </select>
      </Field>
      <Field label="Project Description" required error={errors.message}>
        <textarea className="field min-h-[140px] resize-y" name="message" value={values.message} onChange={onChange} placeholder="Tell us about your idea, challenge, or requirements..." />
      </Field>
      <div className="flex flex-wrap gap-3 pt-1">
        <button type="submit" className="btn-primary">Submit Inquiry <Icon name="send" className="text-lg" /></button>
        <button type="button" onClick={sendWhatsApp} className="btn-outline">
          <Icon name="chat" className="text-lg" /> Send via WhatsApp
        </button>
      </div>
    </form>
  );
}
