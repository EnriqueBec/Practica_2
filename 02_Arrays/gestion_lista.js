const tareas = ["Estudiar JS", "Hacer ejercicio"];

tareas.push("Comprar comida");

console.log("Lista actual: " + tareas);

const ultimo = tareas.slice(0, -1);

console.log("Eliminado " + ultimo);

console.log("Primer elemento " + tareas[0]);

//4TO EJERCICIO
const numeros = [];

for (let i = 0; i < 10; i++) {
    numeros.push(Math.floor(Math.random() * 100));
}

console.log("Lista de números:", numeros);

function sumar(lista){
    let suma=0;
    for(num of numeros){
        suma += num;
    }
    return suma;
}

console.log("La suma total es:" ,sumar(numeros));


// for (let i = 0; i < numeros.length; i++) {
//     suma += numeros[i];
// }


