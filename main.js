// Vorrei creare la logica che mi permetta di creare una password efficace
// 1. La password deve essere di almeno 8 caratteri
// 2. La password deve contenere almeno un carattere maiuscolo
// 3. la password deve contenere almeno un numero
// 4. la password deve contenere almeno un carattere speciale

// Refactoring
// QUando cambio il corpo del codice senza cambiare le funzionalità
let password;

let checkLengthpassword = false;
let checkuppercasePassword = false;
let checknumberPassword = false;
let checkspecialPassword = false;
let specialChars = ["!", "@", "#", "$", "%", "&"];
let checkpassword = false;
let count = 0;

// Primo passo

do {
    password = prompt("Inserisci la password");
    if(password.length >= 8) {
    checkLengthpassword = true;
}

if(!checkLengthpassword){

    console.log("La password deve essere di almeno 8 caratteri");
}


// Secondo passo
// è un ciclo che ci permette di eseguire un pezzo di codice per un numero di iterazioni controllate
for(let i=0; i< password.length; i++){
    if(password[i] === password[i].toUpperCase()){
        checkuppercasePassword = true;
        break;
    }
}
if(!checkuppercasePassword){
    console.log("La password non contiene un carattere maiuscolo");
}
// Terzo passo

for(let i=0; i< password.length; i++){

    if(!isNaN(password[i])){

        checknumberPassword = true;
        break;
    }
}

if(!checknumberPassword){
    console.log("La password non contiene un numero");
}
// Quarto passo



for(let i = 0; i< password.length; i++){
    if(specialChars.includes(password[i])){
        checkspecialPassword = true;
        break;
    }
}

if(!checkspecialPassword){
    console.log("La password non contiene un carattere speciale");
}

if(checkLengthpassword && checkuppercasePassword && checknumberPassword && checkspecialPassword){
    console.log("La password è sicura");
    checkpassword = true;
} 
count++;
} while (!checkpassword && count < 3);









