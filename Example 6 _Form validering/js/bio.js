(function () {
  var bio = document.getElementById('bio');
  var bioCounter = document.getElementById('bio-count');

  // visa räknaren när fältet är fokuserat och uppdatera klassen
  // beroende på antal återstående tecken
  bio.addEventListener('focus', updateCounter);
  bio.addEventListener('keyup', updateCounter);

  // när vi lämnar textarea döljer vi räknaren såvida det inte finns för
  // många tecken
  bio.addEventListener('blur', function () {
    if (Number(bioCounter.textContent) >= 0) {
      bioCounter.classList.add('hide');
    }
  });


  function updateCounter(e) {
    var count = 140 - bio.value.length;
    var status = '';
    if (count < 0) {
      status = 'error';
    } else if (count <= 15) {
      status = 'warn';
    } else {
      status = 'good';
    }

    // ta bort tidigare klasser
    bioCounter.classList.remove('error', 'warn', 'good', 'hide');
    // lägg till ny klass
    bioCounter.classList.add(status);
    bioCounter.textContent = count;
  }

}());