import emailjs from 'emailjs-com';

// Initialize EmailJS with your Public Key (User ID)
// These should ideally be environment variables, but for this frontend-only environment
// we will set placeholders or use variables if available.
// NOTE: You must replace these placeholders with your actual EmailJS credentials
export const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_placeholder';
export const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_placeholder';
export const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'public_key_placeholder';
export const ADMIN_EMAIL = 'Tomasz.Szymanski@webnovaapp.com';

// Initialize
emailjs.init(EMAILJS_PUBLIC_KEY);

export default emailjs;