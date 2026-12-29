// Only InitiateCheckout is triggered by the landing-page CTA.
// Purchase must be recorded by SuperProfile after a successful payment.
document.querySelectorAll('.checkout-link').forEach(function(link){
  link.addEventListener('click', function(){
    if (typeof window.fbq === 'function') {
      window.fbq('track', 'InitiateCheckout', {
        content_name: 'અંક શાસ્ત્ર સંપૂર્ણ ગાઈડ',
        content_category: 'Gujarati Digital Ebook',
        value: 199,
        currency: 'INR'
      });
    }
  });
});
