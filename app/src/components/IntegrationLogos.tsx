import {
  siShopee,
  siGrab,
  siXero,
  siShopify,
  siWoocommerce,
  siWhatsapp,
  siZapier,
  siGooglesheets,
} from 'simple-icons';

const SimpleIcon = ({
  icon,
  className,
}: {
  icon: typeof siShopee;
  className?: string;
}) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d={icon.path} />
  </svg>
);

export const TokopediaLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="9" cy="10" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="15" cy="10" r="1.5" fill="currentColor" stroke="none" />
    <path d="M10 15c.6.8 1.8 1.2 3.5.8" />
    <path d="M7.5 7.5c1.5-1 3-1.2 4.5-.8" />
    <path d="M16.5 7.5c-1.5-1-3-1.2-4.5-.8" />
  </svg>
);

export const GojekLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 7v5l3.5 2" />
    <path d="M8.5 14.5c1 1.5 3 2 4.5 1.5" />
  </svg>
);

export const JurnalLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <path d="M12 7v6c0 1.5-1 2.5-2.5 2.5" />
    <path d="M9.5 17h5" />
  </svg>
);

export const SlackLogo = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor">
    <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52Zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313ZM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834Zm0 1.271a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312Zm10.124 2.521a2.528 2.528 0 0 1 2.52-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.52V8.834Zm-1.271 0a2.528 2.528 0 0 1-2.522 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.522 2.522v6.312Zm-2.522 10.124a2.528 2.528 0 0 1 2.522 2.52A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.52h2.52Zm0-1.271a2.527 2.527 0 0 1-2.52-2.522 2.527 2.527 0 0 1 2.52-2.52h6.313A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.522h-6.313Z" />
  </svg>
);

export const integrationLogos: Record<string, React.FC<{ className?: string }>> = {
  Tokopedia: TokopediaLogo,
  Shopee: ({ className }) => <SimpleIcon icon={siShopee} className={className} />,
  Gojek: GojekLogo,
  Grab: ({ className }) => <SimpleIcon icon={siGrab} className={className} />,
  Xero: ({ className }) => <SimpleIcon icon={siXero} className={className} />,
  Jurnal: JurnalLogo,
  Shopify: ({ className }) => <SimpleIcon icon={siShopify} className={className} />,
  WooCommerce: ({ className }) => <SimpleIcon icon={siWoocommerce} className={className} />,
  Slack: SlackLogo,
  'WhatsApp Business': ({ className }) => <SimpleIcon icon={siWhatsapp} className={className} />,
  'Google Sheets': ({ className }) => <SimpleIcon icon={siGooglesheets} className={className} />,
  Zapier: ({ className }) => <SimpleIcon icon={siZapier} className={className} />,
};
