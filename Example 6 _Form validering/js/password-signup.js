(function () {
  const password = document.querySelector('#password'); // Lagra lösenordsinmatningar
  const passwordConfirm = document.querySelector('#conf-password');
 
  function setErrorHighlighter(e) {
    const target = e.target || e.srcElement;           // Hämta målElementet
    if (target.value.length < 8) {                     // Om längden är < 8
      target.className = 'fail';                       // Sätt klassen till fail
    } else {                                           // Annars
      target.className = 'pass';                       // Sätt klassen till pass
    }
  }

  function removeErrorHighlighter(e) {
    const target = e.target || e.srcElement;            // Hämta målElementet
    if (target.className === 'fail') {                  // Om klassen visar fail
      target.className = '';                            // Rensa klassen
    }
  }

  function passwordsMatch(e) {
    const target = e.target || e.srcElement;             // Hämta målElementet
    // Om värdet matchar lösenordet och är längre än 8 tecken
    if ((password.value === target.value) && target.value.length >= 8) { 
      target.className = 'pass';                         // Sätt klassen till pass
    } else {                                             // Annars
      target.className = 'fail';                         // Sätt klassen till fail
    }
  }

  password.addEventListener('focus', removeErrorHighlighter);
  password.addEventListener('blur', setErrorHighlighter);
  passwordConfirm.addEventListener('focus', removeErrorHighlighter);
  passwordConfirm.addEventListener('blur', passwordsMatch);
}());