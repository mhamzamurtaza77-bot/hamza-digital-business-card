export type CurrencyCode = 'USD' | 'PKR';

export interface RatePackage {
  id: 'simple' | 'ai-3d';
  label: string;
  name: string;
  delivery: string;
  prices: {
    USD: string;
    PKR: string;
  };
}

export const WHATSAPP_PHONE = '923486417933';
export const WHATSAPP_DIRECT_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=Assalam-o-Alaikum%20Hamza!`;
export const INSTAGRAM_DM_URL = 'https://www.instagram.com/hamzamurtaza.aiapps/';
export const PORTFOLIO_URL = 'https://hamza-ai-mobile-app-portfolio.vercel.app/';

export const RATE_PACKAGES: RatePackage[] = [
  {
    id: 'simple',
    label: 'Option 1',
    name: 'Simple Modern Website / Redesign',
    delivery: '3–4 Days Delivery',
    prices: {
      USD: '$150',
      PKR: 'PKR 35,000',
    },
  },
  {
    id: 'ai-3d',
    label: 'Option 2',
    name: '3D Web App + 24/7 AI Booking',
    delivery: '5–7 Days Delivery',
    prices: {
      USD: '$250',
      PKR: 'PKR 65,000',
    },
  },
];

export function openExternalSecurely(url: string): void {
  const newWindow = window.open(url, '_blank', 'noopener,noreferrer');
  if (!newWindow) {
    const tempLink = document.createElement('a');
    tempLink.href = url;
    tempLink.target = '_blank';
    tempLink.rel = 'noopener noreferrer';
    tempLink.style.display = 'none';
    document.body.appendChild(tempLink);
    tempLink.click();
    document.body.removeChild(tempLink);
  }
}

export function buildRateInquiryUrl(params: {
  packageName: string;
  price: string;
  note: string;
}): string {
  const lines = [
    `Assalam-o-Alaikum Hamza! I'd like to inquire about "${params.packageName}" (${params.price}).`,
  ];
  if (params.note.trim()) {
    lines.push(`Business Type / Problem: ${params.note.trim()}`);
  }
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(
    lines.join('\n')
  )}`;
}

export function openRateInquiry(params: {
  packageName: string;
  price: string;
  note: string;
}): void {
  openExternalSecurely(buildRateInquiryUrl(params));
}
