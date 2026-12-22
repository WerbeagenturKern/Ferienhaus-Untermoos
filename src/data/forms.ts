/**
 * Enquiry delivery on GitHub Pages (static hosting, no server function):
 * the form posts to Web3Forms (https://web3forms.com), which emails the enquiry to the hosts.
 * The access key is created on web3forms.com with the hosts' address (sonja.ruprechter@icloud.com)
 * and is public by design – it only allows sending to that address.
 * Empty key = the form falls back to /api/enquiry (Cloudflare) and then to a prepared e-mail.
 */
export const WEB3FORMS_KEY = '';
export const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
