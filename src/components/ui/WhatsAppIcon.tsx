/** Lucide has no brand icons, so the WhatsApp mark is a local SVG. */
export function WhatsAppIcon({ className = "size-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
      <path d="M12 2.9a9.1 9.1 0 0 0-7.800 13.800L3 21.1l4.5-1.200A9.100 9.100 0 1 0 12 2.9Z" />
      <path fill="currentColor" stroke="none" d="M8.9 7.4c.3 0 .5 0 .7.500l.9 2.100c.1.200 0 .400-.100.600l-.600.700c-.1.200-.2.300 0 .600a7 7 0 0 0 3.200 2.800c.3.100.5.100.600-.1l.800-1c.2-.2.4-.2.600-.1l2 .900c.3.100.4.300.4.400 0 .5-.2 1.300-.7 1.700-.5.500-1.200.800-2 .7-1.100-.1-2.600-.6-4.400-2.100-1.600-1.400-2.700-3.200-3-4.200-.300-1.100.100-2.100.600-2.600.300-.300.700-.400 1-.400Z" />
    </svg>
  );
}
