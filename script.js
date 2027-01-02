// Business Vastu landing page tracking. Purchase must be sent only by checkout after successful payment.
document.querySelectorAll('.checkout-link').forEach(function(link){
  link.addEventListener('click',function(event){
    event.preventDefault();
    if(typeof window.fbq==='function'){
      window.fbq('track','InitiateCheckout',{content_name:'ધંધા-દુકાન વાસ્તુ ગાઈડ + વેપારી બોનસ કિટ',content_category:'Gujarati Digital PDF',value:199,currency:'INR'});
    }
    alert('ચુકવણી લિંક હજી ઉમેરવાની બાકી છે. SuperProfile checkout URL ઉમેર્યા પછી ખરીદી શરૂ થશે.');
  });
});