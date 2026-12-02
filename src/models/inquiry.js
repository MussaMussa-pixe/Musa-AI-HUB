import { company } from './company.js';

// Model: inquiry form definition, validation and delivery (no backend required).
export const projectTypes = [
  'Artificial Intelligence / Machine Learning',
  'Generative AI / Agentic AI Systems',
  'Computer Vision & Deep Learning',
  'Web or Flutter Mobile App Development',
  'Backend Development & FastAPI',
  'AI Research & Development',
];

export const emptyInquiry = { name: '', email: '', phone: '', company: '', type: projectTypes[0], message: '' };

export function validateInquiry(v) {
  const errors = {};
  if (!v.name.trim()) errors.name = 'Please enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) errors.email = 'Please enter a valid email address.';
  if (v.message.trim().length < 10) errors.message = 'Please describe your project (at least 10 characters).';
  return errors;
}

export function inquiryToText(v) {
  const lines = [`Name: ${v.name}`, `Email: ${v.email}`];
  if (v.phone.trim()) lines.push(`Phone: ${v.phone}`);
  if (v.company.trim()) lines.push(`Company: ${v.company}`);
  lines.push(`Project type: ${v.type}`, '', v.message);
  return lines.join('\n');
}

export const buildMailtoUrl = (v) =>
  `mailto:${company.email}?subject=${encodeURIComponent(`Project inquiry: ${v.type}`)}&body=${encodeURIComponent(inquiryToText(v))}`;

export const buildWhatsAppUrl = (v) =>
  `https://wa.me/${company.whatsappDigits}?text=${encodeURIComponent(`Hello Musa AI Hub,\n\n${inquiryToText(v)}`)}`;
