// 1. Ejercicio de push() y pop():
// Crea un array vacío y utiliza el método push para agregar tres elementos. Luego,
// utiliza pop para eliminar el último elemento y muestra el array resultante por consola.

let arreglo1 = [];

arreglo1.push("Elemento 1", 2, "Elemento 3");
console.log(arreglo1);
arreglo1.pop();

//Arreglo resultante
console.log(arreglo1);

// 2. Ejercicio de unshift() y shift():
// Crea un array con tres elementos y utiliza unshift para agregar dos elementos al
// principio. Luego, utiliza shift para eliminar el primer elemento y muestra el array
// resultante por consola.

let arreglo2 = [3, 23, 50];

arreglo2.unshift("A", "B");
console.log(arreglo2);

arreglo2.shift();

console.log(arreglo2);

// //3. Ejercicio de concat():
// Crea dos arrays con al menos tres elementos cada uno y utiliza el método concat para
// combinarlos en un nuevo array. Muestra el nuevo array por consola.

let arreglo3 = [1, 2, 3];
let arreglo4 = ["Gato", "Perro", "Pájaro"];

let arreglo5 = arreglo4.concat(arreglo3);
console.log(arreglo5);

// 4. Ejercicio de slice():
// Crea un array con al menos cinco elementos y utiliza slice para obtener un sub-array
// que contenga los elementos del índice 1 al índice 3. Muestra el sub-array por consola.

let arreglo6 = ["A", "B", "C", "D", "E"];

let subArreglo6 = arreglo6.slice(1, 4);
console.log(subArreglo6);

// 5. Ejercicio de splice():
// Crea un array con al menos cinco elementos y utiliza splice para reemplazar dos
// elementos a partir del índice 2 con los elementos 'a' y 'b'. Muestra el array resultante
// por consola.

let arreglo7 = [10, 20, 30, 40, 50];

arreglo7.splice(2, 2, "a", "b");
console.log(arreglo7);

// 6. Ejercicio de indexOf() y lastIndexOf():
// Crea un array con al menos cinco elementos, incluyendo algunos elementos repetidos.
// Utiliza indexOf para encontrar la primera aparición de un elemento específico y
// lastIndexOf para encontrar la última aparición. Muestra los índices por consola.

let arreglo8 = ["Rojo", "Azul", 32, "Azul", 32];

let firstIndex = arreglo8.indexOf("Azul");
let firstIndex2 = arreglo8.indexOf(32);
let lastIndex = arreglo8.lastIndexOf(32);
let lastIndex2 = arreglo8.lastIndexOf("Azul");

console.log(firstIndex);
console.log(lastIndex);
console.log(firstIndex2);
console.log(lastIndex2);
