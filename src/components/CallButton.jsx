import { Phone } from 'lucide-react';
import { propertyInfo } from '../data/propertyData';

const PHONE = propertyInfo.contact.phones[0];
const PHONE_HREF = `tel:${PHONE.replace(/\s/g, '')}`;

// Replaces the old Contact page: every "contact us" action now just calls the office.
export default function CallButton({ className = '', iconSize = 15, label, ...rest }) {
  const display = /(^|\s)(hidden|flex|inline-flex|block)(\s|$)/.test(className) ? '' : 'inline-flex';
  return (
    <a href={PHONE_HREF} className={`${display} items-center justify-center gap-2 ${className}`} {...rest}>
      <Phone size={iconSize} /> {label ?? `Call ${PHONE}`}
    </a>
  );
}
