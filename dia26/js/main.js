console.log("///-------------1.1------------------")
let a = 6;
let result = 'menor a 0';

if (a > 0) {
    result = 'mayor a 0';
}

console.log(result);

console.log("///--------------1.2-----------------")
const mayorEdad = 15;
if(mayorEdad >= 18) {
    console.log("es mayor de edad");
}
else {
    console.log("es menor de edad");
}


console.log("///--------------1.3-----------------")
let x = 8;

if (x > 50) {
    console.log("es mayor a 50");
} else if (x < 5) {
    console.log("es menor a 5");
} else {
    console.log("esta entre 5 y 50");
}

console.log("----------------1.4------------------")
const mascota = "gato";

switch (mascota) {
    case "gato":
        console.log("tengo un gatito");
        break;
    case "perro":
        console.log("tengo un perro")
        break;
    case "conejo":
        console.log("tengo un conejo");
        break;
    default:
        console.log("no tengo mascota");
        break; 
}

console.log("---------------1.5--------------")
let str = '';

for (let i = 0; i < 9; i++) {
    str = str + i;
}

console.log(str);

console.log("----------1.6---------------")
let n = 3;

while (n < 3) {
    n++;
}

console.log(n);