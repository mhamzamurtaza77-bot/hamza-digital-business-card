export type CurrencyCode = 'USD' | 'PKR';

export interface CompactPackage {
  id: 'starter' | 'ai-3d';
  name: string;
  delivery: string;
  prices: {
    USD: string;
    PKR: string;
  };
  highlighted?: boolean;
}

export const WHATSAPP_PHONE = '923486417933';
export const WHATSAPP_DIRECT_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(
  'Assalam-o-Alaikum Hamza!'
)}`;
export const INSTAGRAM_DM_URL = 'https://www.instagram.com/hamzamurtaza.aiapps/';
export const LOCATION_TEXT = 'G-13 / I-9, Islamabad, Pakistan';

export const PACKAGES: CompactPackage[] = [
  {
    id: 'starter',
    name: 'Starter Modern Web App & Renewal',
    delivery: '3–4 Days Delivery',
    prices: {
      USD: '$150',
      PKR: 'PKR 35,000',
    },
    highlighted: false,
  },
  {
    id: 'ai-3d',
    name: 'Modern 3D & AI Web App',
    delivery: '5–7 Days Delivery',
    prices: {
      USD: '$250',
      PKR: 'PKR 65,000',
    },
    highlighted: true,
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

export function buildWhatsAppPackageUrl(packageName: string, price: string): string {
  const message = `Assalam-o-Alaikum Hamza! I'd like to book "${packageName}" (${price}).`;
  return `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(message)}`;
}

export function openWhatsAppPackage(packageName: string, price: string): void {
  openExternalSecurely(buildWhatsAppPackageUrl(packageName, price));
}

export function downloadVCard(): void {
  const vcardLines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Murtaza;Hamza;;;',
    'FN:Hamza Murtaza',
    'TITLE:AI & 3D Web App Developer',
    'TEL;TYPE=CELL,VOICE:+923486417933',
    'ADR;TYPE=WORK:;;G-13 / I-9;Islamabad;;Pakistan',
    'NOTE:Instagram @hamzamurtaza.aiapps',
    'END:VCARD',
  ];
  const blob = new Blob([vcardLines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
  const blobUrl = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = blobUrl;
  link.download = 'Hamza-Murtaza.vcf';
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
}
