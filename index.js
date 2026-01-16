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
    else alert('Name must be three characters or more')  
}
centinel = true
while (centinel) {
    try {
        age = prompt('Please write your age:')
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
            alert('Invalid data')
        } 
} 
centinel = true
let boolean = false
while (centinel) {
    rules = prompt('Laboratory rules acceptance (yes / no)').toLowerCase();
    if (rules == 'yes' || rules == 'no'){
        if (rules == 'yes') boolean =true
        if (rules == 'no') boolean = false
        centinel = false
    }
    else alert('Invalid data')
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

alert('The system is processing the check-in.')

let data = {
    name: names,
    age: age,
    role: role,
    time: clock
};
console.log(data);

let score = 0

if (clock < 2) score += 1;
if (role == 'visitor') score += 1;
if (age >= 18 || age <= 20) score += 1;
if (role == 'coder') score -= 1;
if (clock >= 4) score -= 1;

score = Math.max(0, score)
console.log(score)

if (age <18){
    alert("The user is not of legal age")
}

if (rules === false){
    alert('The user did not accept the rules')
}

const risk = 2;
if (score >= risk) decision = 'review'
else decision = 'allow'

console.log(`Risk score ${score}`);

console.log(`Generating decision ${decision}`);




