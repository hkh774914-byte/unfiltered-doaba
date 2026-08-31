/* ==========================================================================
   FORM VALIDATION & WHATSAPP INTEGRATION (forms.js)
   ========================================================================== */

// Official WhatsApp Number for Unfiltered Doaba (with India +91 country code)
const WHATSAPP_CONFIG = {
  phoneNumber: '919855736600',
  defaultMessage: 'Hello Unfiltered Doaba, I would like to connect and discuss a story/promotion.'
};

document.addEventListener('DOMContentLoaded', () => {
  const enquiryForm = document.getElementById('enquiryForm');
  const directWhatsAppBtn = document.getElementById('directWhatsAppBtn');

  // Direct WhatsApp Button handler
  if (directWhatsAppBtn) {
    directWhatsAppBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const encodedMsg = encodeURIComponent(WHATSAPP_CONFIG.defaultMessage);
      window.open(`https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMsg}`, '_blank', 'noopener,noreferrer');
    });
  }

  // Floating WhatsApp handler
  const floatingWhatsApp = document.querySelector('.whatsapp-float');
  if (floatingWhatsApp) {
    floatingWhatsApp.addEventListener('click', (e) => {
      e.preventDefault();
      const encodedMsg = encodeURIComponent(WHATSAPP_CONFIG.defaultMessage);
      window.open(`https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedMsg}`, '_blank', 'noopener,noreferrer');
    });
  }

  // Enquiry Form Handler
  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('clientName')?.value.trim();
      const business = document.getElementById('businessName')?.value.trim();
      const phone = document.getElementById('clientPhone')?.value.trim();
      const category = document.getElementById('businessCategory')?.value;
      const promoType = document.getElementById('promoType')?.value;
      const message = document.getElementById('clientMessage')?.value.trim();

      if (!name || !business || !phone) {
        alert('Please fill in all required fields (Name, Business Name, and Phone Number).');
        return;
      }

      // Format WhatsApp query message
      const formattedMsg = `*New Promotion Enquiry - Unfiltered Doaba*\n\n*Name:* ${name}\n*Business:* ${business}\n*Contact:* ${phone}\n*Category:* ${category || 'General'}\n*Service Required:* ${promoType || 'Brand Feature'}\n*Details:* ${message || 'No additional notes'}`;

      const encodedQuery = encodeURIComponent(formattedMsg);

      // Feedback to user
      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      if (submitBtn) {
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = 'Connecting to WhatsApp...';
        submitBtn.disabled = true;

        setTimeout(() => {
          window.open(`https://wa.me/${WHATSAPP_CONFIG.phoneNumber}?text=${encodedQuery}`, '_blank', 'noopener,noreferrer');
          submitBtn.innerHTML = 'Enquiry Sent ✓';
          enquiryForm.reset();

          setTimeout(() => {
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
          }, 3000);
        }, 600);
      }
    });
  }
});
