const fNameSpan = document.querySelector('#fName');
const lNameSpan = document.querySelector('#lName');
const ageSpan = document.querySelector('#age');
const Skillslist = document.querySelector('#skills');
const kontaktSpan = document.querySelector('#kontakt');


window.onload = () => {

    fetch('person.json')
    .then(response => response.json())
    .then(data => {
        console.log(data)

         fNameSpan.textContent = data.fName;
         lNameSpan.textContent = data.lName;
            ageSpan.textContent = data.age;
          kontaktSpan.textContent = data.kontakt;

           for(let i = 0; i < data.skills.length; i++ ) {

                let li = document.createElement('li');
                li.innerHTML = data.skills[i];

                Skillslist.appendChild(li);

        }

    })


}