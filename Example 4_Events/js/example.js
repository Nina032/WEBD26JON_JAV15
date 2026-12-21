let target, textEntered, noteName, noteInput;

//Select
noteName = document.querySelector('#noteName');
noteInput = document.querySelector('#noteInput');

function writeLabel(e) {
    target = e.target;

    //Fånga värde från elementet
    textEntered = target.value;

    //Updatera note text
    noteName.textContent = textEntered;
}


function recordControls(e) {
    //Vilket element är target
    target  = e.target;

    //Avbryta default action om en finns
    if(e.preventDefault) {
        e.preventDefault();
    } else {
        // e.returnValue = false;
    }

    //Kontrollera vilket metod ska anropas record  / stop
    switch(target.getAttribute('data-state')) {
        case 'record':
            record(target);
            break;
        case 'stop':
            stop(target);
            break;
        // Flera knappval kan komma här
    }
}

function record(target) {
    target.setAttribute('data-state','stop');
    target.textContent = 'stop';
}

function stop(target) {
    target.setAttribute('data-state','record');
    target.textContent = 'record';
}


document.addEventListener('click', function(e) {
    recordControls(e);
});

noteInput.addEventListener('input', writeLabel);
