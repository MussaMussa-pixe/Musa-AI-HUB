import { company } from '../../models/company.js';
import Icon from './Icon.jsx';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${company.whatsappDigits}`}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Musa AI Hub on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-success text-white shadow-xl shadow-success/40 transition hover:scale-110"
    >
      <Icon name="chat" className="text-2xl" filled />
    </a>
  );
}
