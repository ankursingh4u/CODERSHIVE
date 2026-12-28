import { SITE } from '@/data/site';

/** "Show us your product" — opens WhatsApp with a ready message, so a seller
 *  can start by sending nothing more than a photo. */
export default function WhatsAppCta({ className = 'btn' }) {
  const { number, message } = SITE.grow.whatsapp;
  return (
    <a className={className} href={`https://wa.me/${number}?text=${encodeURIComponent(message)}`}
      target="_blank" rel="noopener noreferrer">
      Show us your product
    </a>
  );
}
