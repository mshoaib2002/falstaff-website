/* ==================================================================
   RESERVERINGSWIDGET – INSTELLINGEN
   ------------------------------------------------------------------
   Dit is het ENIGE bestand dat je moet aanpassen om een
   reserveringssysteem (resOS, TheFork, Zenchef, Guestplan, ...)
   aan de site te koppelen. Kies één van de twee manieren:

   1) embedCode  – plak hier de volledige HTML/script-code die je
                   reserveringssysteem je geeft ("widget code",
                   "embed code", "Link & widget"). Alles tussen de
                   backticks ` ` laten staan.

   2) boekingsUrl – heb je alleen een link naar een boekingspagina
                   (bv. https://.../falstaff)? Zet die hier; de pagina
                   wordt dan in een kader getoond.

   Laat beide leeg ('') en bezoekers zien een nette melding met
   telefoon en e-mail, zodat ze toch kunnen reserveren.
   ================================================================== */

window.FALSTAFF_RESERVERING = {
  // Naam van het systeem (alleen ter info, wordt niet getoond)
  systeem: 'nog niet gekozen',

  // Manier 1: plak de embed-code van je reserveringssysteem
  embedCode: ``,

  // Manier 2: link naar een online boekingspagina
  boekingsUrl: '',

  // Hoogte van het kader bij manier 2 (in pixels)
  hoogte: 720
};
