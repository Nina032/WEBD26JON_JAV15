(function(){
    let birth = document.querySelector('#birthday');
    let parentsConsent = document.querySelector('#parents-consent');
    let consentContainer = document.querySelector('#consent-container');

    function checkDate() {
        let dob = this.value.split('-');
        toggleParentConsent(new Date(dob[0], dob[1], dob[2]));
    }

    function toggleParentConsent(date) {
        if(isNaN(date)) return;

        let now = new Date();
        if((now - date) < (1000 * 60 * 60 * 24 * 365 * 13)) {
            consentContainer.classList.remove('hide');
            parentsConsent.focus();
        } else {
            consentContainer.classList.add('hide');
            parentsConsent.checked = false;
        }
    }

}());