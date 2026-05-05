//  CONDITIONALS 
// syntax for if statement
// if (condition) {
//     statement
// } else {
//     statement
// }


// example
const age = 19;

if (age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("ineligible to vote");
}


// else if

const grade = 75;
if (grade >= 90) {
    console.log("A");
} else if (grade >= 80) {
    console.log("B"); 
} else if (grade >= 70) {
    console.log("C");
} else if (gradd >= 60) {
    console.log("D");
} else if (gradd >= 50) {
    console.log("E");
} else {
    console.log("F");
}


const weekday = 3;

if (weekday === 1) {
    console.log("Monday");
} else if (weekday === 2) {
    console.log("Tuesday");
} else if (weekday === 3) {
    console.log("Wednesday");
} else if (weekday === 4) {
    console.log("Thursday");
} else if (weekday === 5) {
    console.log("Friday");
} else if (weekday === 6) {
    console.log("Saturday");
} else if (weekday === 7) {
    console.log("Sunday");
} else {
    console.log("error");
} 


// SWITCH STATEMENT

switch (true) {
    case age < 18: 
        console.log("Ineligible to vote");
        break;
    case age >= 18:
        console.log("Eligible to vote");
        break;
        default:
            console.log("Who knows!");
}

const day = 3;
switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Error");
}


// TERNARY OPERATORS

// Syntax: condition ? ifTrue : ifFalse 

let ableToVote = age < 18 ? "Ineligiblr to vote" : "ELIGIBLE"
console.log(ableToVote); 

//  
let studentGrade = grade >= 90 ? "A"
: grade >= 80 ? "B"
: grade >= 70 ? "C"
: grade >= 60 ? "D"
: grade >= 50 ? "E"
: "F"
console.log(studentGrade); 
  
// 
switch (true) {
    case grade >= 90:
        console.log("A");
        break;
    case grade >= 80:
        console.log("B");
        break;
    case grade >= 70:
        console.log("C");
        break;
    case grade >= 60:
        console.log("D");
        break;
    case grade >= 50:
        console.log("E");
        break;
    default:
        console.log("F");
}

// 
let answer = weekday === 1 ? "Monday"
: weekday === 2 ? "Tuesday"
: weekday === 3 ? "Wednesday"
: weekday === 4 ? "Thursday"
: weekday === 5 ? "Friday"
: weekday === 6 ? "Saturday"
: weekday === 7 ? "Sunday"
: "Error";
console.log(answer);

// 
const number = 10;

if (number < 20 && number > 5 && number === 18) {
    console.log("Number is between 5 and 20");
} else if (number > 50 || number > 15) {
    console.log("Number is betwwn 6 and 14");
} else {
    console.log("Who knows the number?");
}


// self exercise

let soup = "Chicken pepper soup";
let drink = "flavoured beer";
let desert = "cream kracker";
let customerIsBanned = true;

 if (customerIsBanned) {
    console.log("Outta my face you go, no order for you!");
 } else if (soup && drink && desert) {
    console.log(`Here is your order for ${soup}, ${drink} and ${desert}`);
} else if (soup && drink) {
    console.log(`Here is your ${soup}, and ${drink}`);
} else if (soup && desert) {
    console.log(`Here is your order for ${soup}, and ${desert}`);
} else if (drink && desert) {
    console.log(`Here is your order for ${drink}, and ${desert}`);
} else if (soup) {
    console.log(`Here is your ${soup}`);
} else if (drink) {
    console.log(`Here is your ${drink}`);
} else if (desert) {
    console.log(`Here is your ${desert}`);
}else {
    console.log("Soory, we are out of order");
}


let stew = true;
let soda = true;
let reply;

if (stew && soda) {
    reply = "Here is your bowl of stew and chilled soda";
} else if (soda) {
    reply = "Here is your chilled soda";
} else if (stew) {
    reply = "Here is your bowl of stew";
} else {
    reply = "Sorry, we are out of order";
}

console.log(reply);


let weekDay = 4

switch (weekDay) {
    case 1:
        console.log("Monday");
        break;
        case 2:
            console.log("Tuesday");
            break;
            case 3:
                console.log("Wednesday");
                break;
                case 4:
                    console.log("Thursday");
                    break;
                    case 5: 
                        console.log("Friday");
                        break;
                        case 6:
                            console.log("Saturday");
                            break;
                            case 7:
                                console.log("Sunday");
                                default:
                                    console.log("Invalid");

}


weekDay === 1 ? console.log("Monday") 
: weekDay === 2 ? console.log("Tuesday")
: weekDay === 3 ? console.log("Wednesday")
: weekDay === 4 ? console.log("Thursday")
: weekDay === 5 ? console.log("Friday")
: weekDay === 6 ? console.log("Saturday")
: weekDay === 7 ? console.log("Friday")
: console.log("invalid")

let num = 10

switch (true) {
    case num % 2 === 0:
        console.log("Even number");
        break;
        case num % 2 === 1:
            console.log("Odd number");
            break;
            default:
                console.log("Null"); 
}


const student = {
    name: "Sarah",
    carBrand: "Toyota",
    speed: 0,
    batteryTemp: 30,
    fuel: 70,

    accelerate: function(speedValue, batteryValue, fuelValue) {
        this.speed = this.speed + speedValue;
        this.batteryTemp = this.batteryTemp + batteryValue;
        this.fuel = this.fuel - fuelValue;


        console.log(`Sarah accelerated her car from 0km/h to ${this.speed}km/h in 2mins, the battery tempearture also increased from 30deg celsius to ${this.batteryTemp}, and the fuel reduced from 70%  to ${this.fuel}% in the tank.`);
    }
}

student.accelerate(100, 20, 10)

const toProperCase = (namez) => {
    return namez.charAt(0).toUpperCase() + namez.slice(1).toLowerCase();
};
console.log(toProperCase("fAwAz"));

// 
function greet(named) {
    return "Hello " + named;
}
console.log(greet("Mary"));

// 
function adds(c, d) {
    return c*d;
}
console.log(adds(3, 5));

// 
function add(a, b) {
    console.log(a * b);
}
add(3, 6)

console.log(greet("Sarah"));

