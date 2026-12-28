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

        //Utföra generiska kontroller
        //Anpassad validering

        //Kontrollera kan form skickar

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


// D. Funktioner för hämta/sätta/visa/ta bort felmedelande
function setErrorMessage(el, message) {
    el.dataset.errorMessage = message;      //Lagra felmeddelande med elementet
}

function getErrorMessage(el) {
    return el.dataset.errorMessage || el.title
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


