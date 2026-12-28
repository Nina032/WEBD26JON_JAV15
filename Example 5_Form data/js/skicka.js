document.addEventListener('DOMContentLoaded', function(){

    const form = document.querySelector("#myform");

    //eventlistener + beteende
    form.addEventListener('submit', function(event)
    {
        event.preventDefault();

        const formData = new FormData(form);

        const jsonObject = {};

        formData.forEach(function(value, name){
            const key = name.endsWith('[]') ? name.slice(0,-2) : name;
            if(Object.prototype.hasOwnProperty.call(jsonObject, key)) {
                if(!Array.isArray(jsonObject[key])) {
                    jsonObject[key] = [jsonObject[key]];
                }
                jsonObject[key].push(value);
            } else {
                jsonObject[key] = value;
            }
        });

        const jsonData = JSON.stringify(jsonObject,null,2);

        const blob = new Blob ([jsonData],{type:'application/json;charset=utf-8'});

    });

});