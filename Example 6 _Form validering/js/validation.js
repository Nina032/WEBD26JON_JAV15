//JavaScript validering av formulär för prenumeration
// A. Anonym funktion som utlöses av submit-händelsen /// IIFE - Immediately invoked function expression
// B. Funktioner som anropas för att utföra generiska kontroller
// C. Funktioner för annpassad validering
// D. Funktioner för hämta/sätta/visa/ta bort felmedelande
// E. Objekt för att kontrollera datatyp med hjälp av REGEX


//Beroende: c13.css birthday.js

// A. Anonym funktion som utlöses av submit-händelsen 
// IIFE - Immediately invoked function expression
(function(){
    document.forms.register.noValidate = true; //Inaktiverar HTML5 validering - vi använder egen JS validering

    document.querySelector('form').addEventListener('submit', function(e){
        let elements = this.elements;   //Samling av form kontroll
        let valid = {};                 // Anpassat "valid" objekt
        let isValid;                    //isValid: kontrollera formulärkontroller
        let isFormValid;                //isFormValid: kontrollerar hela form

        //Utföra generiska kontroller
        for(let i=0, l = elements.length; i<l; i++) {
            isValid = validateReqiured(elements[i]) && validateTypes(elements[i]);
            if(!isValid) {
                showErrorMessage(elements[i]);
            }else
            {
                removeErrorMessage(elements[i]);
            }
            valid[elements[i].id] = isValid;
        }

        //Anpassad validering
        //bio
        if(!validateBio()) {
            showErrorMessage(document.querySelector('#bio'));
            valid.bio = false;
        }else
        {
            removeErrorMessage(document.querySelector('#bio'));
        }
        
        //lösenord
        if(!validatePassword()) {
            showErrorMessage(document.querySelector('#password'));
            valid.password = false;
        }else
        {
            removeErrorMessage(document.querySelector('#password'));
        }

        //parents consent
         if(!validateParentsConsent()) {
            showErrorMessage(document.querySelector('#parents-consent'));
            valid.parentsConsent = false;
        }else
        {
            removeErrorMessage(document.querySelector('#parents-consent'));
        }


        //Kontrollera kan form skickas
        for(let field in valid){
            if(!valid[field]) {
                isFormValid  = false;
                break;
            }
            isFormValid = true;
        }


        //Om form inte valideras, hindra att det skickas
        if(!isFormValid) {
            e.preventDefault();
        }
    }); ///Slut på anonym funktion som utlöses av submit knappen


// B. Funktioner som anropas för att utföra generiska kontroller
//Kontrollera om fältet är obligatorisk och om så är det har det ett värde - isRequired och isEmpty
function validateReqiured(el) {
    if(isRequired(el)) {
        let valid = !isEmpty(el);
        if(!valid) {
            setErrorMessage(el, 'Field is required');
        }
        return valid;
    }
    return true;
}

function isRequired(el) {
    return ((typeof el.required === 'boolean') && el.required) || (typeof el.required === 'string');
}
function isEmpty(el) {
    return !el.value || el.value === el.placeholder;
}
//Kontrollera om värdet passar till type-attributet
//Förlitar sig på validateType objektet (längst ner i filen - E.)
function validateTypes(el) {
    if(!el.value) return true;

    let type = el.dataset.type || el.getAttribute('type');
    if(typeof validateType[type] == 'function') {
        return validateType[type](el);
    }else
    {
        return true;
    }
}
// C. Funktioner för annpassad validering
function validateBio() {
    let bio = document.querySelector('#bio');
    let valid = bio.value.lenght <= 140;
    if(!valid) {
        setErrorMessage(bio,'Please make sure your bio does not exceed 140 characters.');
    }

    return valid;
}
function validatePassword() {
    let password = document.querySelector('#password');
    let valid = password.value.lenght <= 8;
    if(!valid) {
        setErrorMessage(password,'Please make sure your password has at least 8 characters.');
    }
    return valid;
}
function validateParentsConsent() {
    let parentsConsent = document.querySelector('#parents-consent');
    let consentContainer = document.querySelector('#consent-container');

    let valid = true;
    if(consentContainer.className.indexOf('hide') === -1) {  //Om kryssrutan visas
        valid = parentsConsent.checked;
        if(!valid) {
            setErrorMessage(parentsConsent, 'You need your parents consent');
        }
    }
    return valid;
}



// D. Funktioner för hämta/sätta/visa/ta bort felmedelande
function setErrorMessage(el, message) {
    el.dataset.errorMessage = message;      //Lagra felmeddelande med elementet
}
function getErrorMessage(el) {
    return el.dataset.errorMessage || el.title;
}
function showErrorMessage(el) {
    let errorContainer = el.nextElementSibling;         //Hämta nästa syskon som är felmeddelande

    if(!errorContainer || !errorContainer.matches('.error.message')) {      //Om inget fel existerar
        errorContainer = document.createElement('span');                      //Skapa en span för felet
        errorContainer.className = 'error message';
        el.insertAdjacentElement('afterend', errorContainer);               //Sätt den efter fältet
        
    }
    errorContainer.textContent = getErrorMessage(el);                       //Lägg till felmeddelandetext
}
function removeErrorMessage(el) {
    let errorContainer = el.nextElementSibling;
    if(errorContainer && errorContainer.matches('.error.message')) {
        errorContainer.remove();                                            //Ta bort felmeddelandet
    }
}


// E. Objekt för att kontrollera datatyp med hjälp av REGEX
let validateType = {
    email: function(el) {
        let valid = /[^@]+@[^@]+/.test(el.value);
        if(!valid) {
            setErrorMessage(el, 'Please enter a valid email');
        }
        return valid;
    },
    number: function(el) {
        let valid = /^\d+$/.test(el.value);
        if(!valid) {
            setErrorMessage(el, 'Please enter a valid number');
        }
        return valid;
    },
    date: function(el) {
        let valid = /^(\d{2}\/\d{2}\/\d{4})|(\d{4}-\d{2}-\d{2})$/.test(el.value);
        if(!valid) {
            setErrorMessage(el, 'Please enter a valid number');
        }
        return valid;
    }
};

}());/// Slut av IIFE


