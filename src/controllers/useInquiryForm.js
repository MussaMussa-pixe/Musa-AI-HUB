import { useState } from 'react';
import { emptyInquiry, validateInquiry, buildMailtoUrl, buildWhatsAppUrl } from '../models/inquiry.js';

// Controller: connects the inquiry Model to the ContactForm View.
export function useInquiryForm() {
  const [values, setValues] = useState(emptyInquiry);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const validate = () => {
    const found = validateInquiry(values);
    setErrors(found);
    return Object.keys(found).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    window.location.href = buildMailtoUrl(values);
    setSent(true);
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    window.open(buildWhatsAppUrl(values), '_blank', 'noopener');
    setSent(true);
  };

  const reset = () => {
    setValues(emptyInquiry);
    setErrors({});
    setSent(false);
  };

  return { values, errors, sent, onChange, submit, sendWhatsApp, reset };
}
