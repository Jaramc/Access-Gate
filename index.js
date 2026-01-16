alert('Welcome user')
let centinel = true
let names = "";    
let age = 0;      
let role = "";    
let clock = 0;     
let rules = false;

while (centinel) {
    names = prompt('Please write your name:')
    if (names.length >=3) centinel= false
    else alert('Nombre debe ser de tres caracteres o mas')  
}
centinel = true
while (centinel) {
    try {
        age = prompt('Please write yor age:')
        if (age >0){
            centinel = false
        }
        else {
            alert('The age must be a positive number')
        };    
    } catch (error) {
        alert('The age must be a positive number')
    }

}
centinel = true

while (centinel) {
    
        role = prompt('Please write your role (Coder / Tutor / Visitor):').toLowerCase();
        if (role == 'coder' || role == 'tutor' || role == 'visitor'){
            centinel= false
        } 
        else {
            alert('Datos invalidos')
        } 
} 
centinel = true
let boolean = false
while (centinel) {
    rules = prompt('Aceptación de reglas del laboratorio (yes / no)').toLowerCase();
    if (rules == 'yes' || rules == 'no'){
        if (rules == 'yes') boolean =true
        if (rules == 'no') boolean = false
        centinel = false
    }
    else alert('Dato invalido')
}
while (true) {
    try {
        clock = prompt('Available hours for today (number between 1 and 12)')
        if (clock >=1 || clock <=12)
            break
        else {
            alert('The time must be a positive number')
        };
    } catch (error) {
        alert('The time must be a positive number')
    }
}

alert('El sistema esta procesando el check-in.')

let datos = {
    nombre: names,
    edad: age,
    rol: role,
    hora: clock
};
console.log(datos);

let puntaje = 0

if (clock < 2) puntaje += 1;
if (role == 'visitor') puntaje += 1;
if (age >= 18 || age <= 20) puntaje += 1;
if (role == 'coder') puntaje -= 1;
if ( clock >= 4) puntaje -= 1;

puntaje = Math.max(0, puntaje)
console.log(puntaje)

if (age <18){
    alert("El usuario no es mayor de edad")
}

if (rules === false){
    alert('El usuario no aceptó las reglas')
}

const riesgo = 2;
if (puntaje >= riesgo) decisión = 'review'
else decisión = 'allow'

console.log(`Puntaje de riesgo ${puntaje}`);

console.log(`Generando decisión ${decisión}`);




