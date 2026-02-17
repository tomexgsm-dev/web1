import emailjs from 'emailjs-com';
import {
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  EMAILJS_PUBLIC_KEY,
  ADMIN_EMAIL
} from '../config/emailConfig';
import { getClientEmailTemplate, getAdminEmailTemplate } from './emailTemplates';

export const sendQuoteEmails = async (clientData, quoteData) => {
  try {
    // Check if configuration is present (simple check for placeholders)
    if (EMAILJS_SERVICE_ID === 'service_placeholder') {
      console.warn('EmailJS not configured. Using mock success for demo purposes.');
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { success: true, message: 'Demo mode: Emails simulated successfully' };
    }

    const clientHtml = getClientEmailTemplate(clientData, quoteData);
    const adminHtml = getAdminEmailTemplate(clientData, quoteData);

    // Prepare parameters for EmailJS template
    // NOTE: Your EmailJS template should have fields like:
    // to_email, to_name, subject, message_html

    // 1. Send to Client
    const clientParams = {
      to_email: clientData.email,
      to_name: clientData.name,
      subject: `Wycena Twojego projektu WebNova: ${quoteData.projectType?.name}`,
      message_html: clientHtml,
      // Add text version if needed or other specific template vars
      project_type: quoteData.projectType?.name,
      final_price: quoteData.finalPrice
    };

    // 2. Send to Admin
    const adminParams = {
      to_email: ADMIN_EMAIL,
      to_name: "Admin",
      subject: `Nowy Lead WebNova: ${clientData.name} - ${quoteData.finalPrice} PLN`,
      message_html: adminHtml,
      client_name: clientData.name,
      client_email: clientData.email,
      client_phone: clientData.phone
    };

    // Send emails in parallel
    await Promise.all([
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, clientParams, EMAILJS_PUBLIC_KEY),
      emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, adminParams, EMAILJS_PUBLIC_KEY)
    ]);

    return { success: true, message: 'Emails sent successfully' };

  } catch (error) {
    console.error('Email send failed:', error);
    return {
      success: false,
      message: error.text || 'Wystąpił błąd podczas wysyłania wiadomości. Spróbuj ponownie później.'
    };
  }
};

export const sendContactEmail = async (formData) => {
  try {
    if (EMAILJS_SERVICE_ID === 'service_placeholder') {
      console.warn('EmailJS not configured. Using mock success for demo purposes.');
      await new Promise(resolve => setTimeout(resolve, 1500));
      return { success: true, message: 'Demo: Wiadomość wysłana (symulacja)' };
    }

    const templateParams = {
      to_email: ADMIN_EMAIL,
      to_name: 'Admin',
      from_name: formData.name,
      from_email: formData.email,
      phone: formData.phone,
      message: formData.message,
      subject: `Nowa wiadomość formularza kontaktowego WebNova od: ${formData.name}`,
      // Fallback fields often used in default templates
      reply_to: formData.email,
      message_html: `
        <h3>Nowa wiadomość kontaktowa WebNova</h3>
        <p><strong>Imię/Firma:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        <p><strong>Telefon:</strong> ${formData.phone}</p>
        <p><strong>Wiadomość:</strong></p>
        <p>${formData.message}</p>
      `
    };

    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams,
      EMAILJS_PUBLIC_KEY
    );

    return { success: true, message: 'Wiadomość została wysłana!' };
  } catch (error) {
    console.error('Contact email failed:', error);
    return {
      success: false,
      message: 'Nie udało się wysłać wiadomości. Spróbuj ponownie później.'
    };
  }
};