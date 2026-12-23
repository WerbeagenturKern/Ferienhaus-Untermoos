/**
 * Enquiry delivery on GitHub Pages (static hosting, no server function):
 * the form posts to Web3Forms (https://web3forms.com), which emails the enquiry to the hosts.
 * The access key is created on web3forms.com with the hosts' address (sonja.ruprechter@icloud.com)
 * and is public by design – it only allows sending to that address.
 * Empty key = the form falls back to /api/enquiry (Cloudflare) and then to a prepared e-mail.
 */
export const WEB3FORMS_KEY = '8a1917d4-c58a-4ee2-8ea0-8e5f8d2e5e5b';
export const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
