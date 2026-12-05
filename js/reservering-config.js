/* ==================================================================
   RESERVERINGSWIDGET – INSTELLINGEN
   ------------------------------------------------------------------
   Dit is het ENIGE bestand dat je moet aanpassen om een
   reserveringssysteem aan de site te koppelen.

   embedCode   – de code die resOS (of een ander systeem) je geeft.
                 {{taal}}      wordt automatisch fr / nl / en
                 {{knoptekst}} wordt automatisch "Réserver" / "Reserveren" / "Book a table"
   boekingsUrl – alleen gebruiken als je geen embedCode hebt.

   Laat beide leeg ('') en bezoekers zien een melding met
   telefoon en e-mail.
   ================================================================== */

window.FALSTAFF_RESERVERING = {
  systeem: 'resOS',

  // resOS booking widget v3 (Settings & add-ons > General > Link & widget)
  embedCode: `<!-- Resos Booking widget v3 script START -->
<a class="resos-booking-widget" href="https://falstaff.resos.com/booking?lang={{taal}}" data-lang="{{taal}}" data-restaurant-id="NJBNKm5ffo7463JRd" data-domain="falstaff.resos.com">{{knoptekst}}</a><div id="resos-booking-script-3" style="text-align:center;opacity:0.6;font-size:70%;margin-top:10px;"><a target="_blank" rel="noopener" href="https://resos.com/?utm_source=restaurantsite&utm_medium=bookingwidget&utm_term=Powered-by-Resos&utm_content=widget-v3">Powered by Resos</a></div><script type="text/javascript">(function() {const scr=document.createElement("script");scr.src="https://falstaff.resos.com/embed/booking/widget.js?ts="+new Date().getTime();document.getElementById("resos-booking-script-3").appendChild(scr);})()</script>
<!-- Resos Booking widget v3 script END -->`,

  // Directe link naar de boekingspagina (ook te gebruiken in Google / Facebook)
  boekingsUrl: '',

  hoogte: 720
};
