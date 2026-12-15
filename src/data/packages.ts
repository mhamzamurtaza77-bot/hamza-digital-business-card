export const WHATSAPP_PHONE = '923486417933';
export const WHATSAPP_DIRECT_URL = `https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=Assalam-o-Alaikum%20Hamza!`;
export const INSTAGRAM_DM_URL = 'https://www.instagram.com/hamzamurtaza.aiapps/';
export const PORTFOLIO_URL = 'https://hamza-ai-mobile-app-portfolio.vercel.app/';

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
