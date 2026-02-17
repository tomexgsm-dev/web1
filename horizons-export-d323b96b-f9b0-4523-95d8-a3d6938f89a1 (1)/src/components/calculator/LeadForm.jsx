import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Loader2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';
import { sendQuoteEmails } from '@/utils/sendEmails';

const LeadForm = ({ projectDetails }) => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePhone = (phone) => {
    return /^[\d\s\-\+\(\)]+$/.test(phone) && phone.replace(/\D/g, '').length >= 9;
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Pole wymagane';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Pole wymagane';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Nieprawidłowy format email';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Pole wymagane';
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Nieprawidłowy numer telefonu';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      toast({
        title: "Błąd walidacji",
        description: "Sprawdź poprawność wypełnionych pól",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);

    try {
      // 1. Send emails via EmailJS - Passing new primary contact email
      const emailResult = await sendQuoteEmails({
        ...formData,
        primaryContactEmail: 'Tomexgsm@gmail.com'
      }, projectDetails);

      if (emailResult.success) {
        // 2. Store in localStorage (backup/legacy behavior)
        const leadData = {
          ...formData,
          projectDetails,
          timestamp: new Date().toISOString()
        };
        const existingLeads = JSON.parse(localStorage.getItem('priceCalculatorLeads') || '[]');
        existingLeads.push(leadData);
        localStorage.setItem('priceCalculatorLeads', JSON.stringify(existingLeads));

        setIsSubmitted(true);
        toast({
          title: "Sukces!",
          description: "Email z wyceną został wysłany na Twój adres email! Potwierdzenie wysłano również do naszego zespołu.",
          variant: "default",
          className: "bg-green-50 border-green-200"
        });
      } else {
        throw new Error(emailResult.message);
      }
    } catch (error) {
      toast({
        title: "Błąd wysyłania",
        description: error.message || "Nie udało się wysłać wiadomości. Spróbuj ponownie.",
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-12"
      >
        <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 rounded-full mb-4">
          <CheckCircle className="w-10 h-10 text-green-600" />
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Dziękujemy za kontakt!
        </h3>
        <p className="text-gray-600 mb-6 max-w-lg mx-auto">
          Twoje zgłoszenie zostało wysłane pomyślnie. Sprawdź swoją skrzynkę mailową - wysłaliśmy tam szczegółowe podsumowanie wyceny.
          Skontaktujemy się z Tobą w ciągu 24 godzin. Masz pilne pytania? Zadzwoń: <a href="tel:+48669582886" className="text-purple-600 font-bold hover:underline">+48 669 582 886</a>
        </p>
        <Button 
          variant="outline" 
          onClick={() => window.location.reload()}
          className="mt-4"
        >
          Wróć do strony głównej
        </Button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-gray-900 mb-3">
          Odbierz szczegółową wycenę
        </h3>
        <p className="text-gray-600">
          Wypełnij formularz, aby otrzymać wycenę na email.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
            Imię / Firma *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
            className={`w-full px-4 py-3 bg-white text-gray-900 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all ${
              errors.name ? 'border-red-500' : 'border-gray-200'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            placeholder="Jan Kowalski"
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-600">{errors.name}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
            className={`w-full px-4 py-3 bg-white text-gray-900 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all ${
              errors.email ? 'border-red-500' : 'border-gray-200'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            placeholder="jan@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-600">{errors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
            Telefon / WhatsApp *
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={isLoading}
            className={`w-full px-4 py-3 bg-white text-gray-900 border-2 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all ${
              errors.phone ? 'border-red-500' : 'border-gray-200'
            } ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            placeholder="+48 669 582 886"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-600">{errors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Opis projektu (opcjonalnie)
          </label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            disabled={isLoading}
            rows={4}
            className={`w-full px-4 py-3 bg-white text-gray-900 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 transition-all resize-none ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
            placeholder="Opowiedz nam więcej o swoim projekcie..."
          />
        </div>

        <Button
          type="submit"
          size="lg"
          disabled={isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-6 text-lg"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Wysyłanie wyceny...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Odbierz dokładną wycenę
            </>
          )}
        </Button>

        <p className="text-xs text-center text-gray-500">
          * Pola wymagane. Twoje dane są bezpieczne i nie będą udostępniane osobom trzecim.
        </p>
      </form>
    </motion.div>
  );
};

export default LeadForm;