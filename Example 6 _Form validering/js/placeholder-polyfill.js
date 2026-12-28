(function() {                                        // Placera kod i en IIFE
  // Test: Skapa ett input-element och se om placeholder stöds
  if ('placeholder' in document.createElement('input')) {
    return;
  }

  const length = document.forms.length;             // Hämta antal formulär
  for (let i = 0; i < length; i++ ) {               // Loopa genom varje ett - uppdaterad kortare syntax
    showPlaceholder(document.forms[i].elements);    // Anropa showPlaceholder()
  }

  function showPlaceholder(elements) {              // Deklarera funktion
    const l = elements.length;
    for (let i = 0; i < l; i++) {                   // För varje element
      const el = elements[i];                       // Lagra det elementet

      if (!el.placeholder) {                        // Om ingen placeholder är satt
        continue;                                   // Gå till nästa element
      }                                             // Annars

      el.style.color = '#666666';                      // Sätt text till grå
      el.value = el.placeholder;                    // Lägg till placeholder-text

      el.addEventListener('focus', function () {    // Om det får fokus
        if (this.value === this.placeholder) {      // Om värdet=placeholder 
          this.value = '';                          // Töm textinmatningen
          this.style.color = '#000000';                // Gör text svart
        }
      });

      el.addEventListener('blur', function () {     // Vid blur-event
        if (this.value === '') {                    // Om inmatningen är tom
          this.value = this.placeholder;            // Sätt värdet till placeholder
          this.style.color = '#666666';                      // Sätt text till grå
        }
      }); 
    }                                                // Slut på for-loop
  }                                                  // Slut showPlaceholder()
}());