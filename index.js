"use strict";
// 1) Quali sono i tipi primitivi principali in TypeScript?
/*-string
   -number
   -boolean
   -undefined
   -null
   -any */
// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.
let firstName = "cristina";
let age = 26;
let typeScript = true;
/* 3) Tipizza il parametro della seguente funzione:
   const greet = (name) => {  return "Ciao " + name } */
const greet = (name) => {
    return "Ciao" + name;
};
/* 4) Specifica il tipo di ritorno della seguente funzione:
    const sum = (a: number, b: number) => {  return a + b } */
const sum = (a, b) => {
    return a + b;
};
// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.
const calculatePrice = (price) => {
    return price * 1.22;
};
// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.
const concatAndGetLenght = (a, b) => {
    return (a + b).length;
};
// 7) Cos'è un Type Union e come si sc
// rive?
/* e una variabile che permette di avere più type possibile usando | */
let id;
id = 100;
id = "ciao";
// 8) Crea una variabile che possa contenere un numero, null o undefined.
let valore;
valore = 10;
valore = null;
valore = undefined;
let oggi = "Lunedì";
let domani = "Martedì";
console.log(oggi);
console.log(domani);
/* 10) Tipizza il seguente array di numeri nei due modi possibili:
   const numbers = [1, 2, 3] */
const numbers1 = [1, 2, 3];
const numbers2 = [1, 2, 3];
// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.
const dati = [
    "cristina",
    "ciao",
    "ciao",
    26,
    99,
];
const cristina = { firstname: "Cristina", lastname: "Rossi", age: 26 };
console.log(cristina);
const u1 = { email: "cristina@mail.com" };
const u2 = { email: "cristina@mail.com", telefono: "3333333333" };
console.log(u1);
console.log(u2);
const studenti = [
    { nome: "Cristina", voto: 9 },
    { nome: "amir", voto: 10 },
    { nome: "kevin", voto: 8 },
];
console.log(studenti);
// 16) Crea un'interfaccia base "Veicolo" e estendila per creare "Auto".
// 17) Crea un oggetto che implementi l'interfaccia Auto.
// 18) Cosa sono i Generics in TypeScript?
/* i generics permettono di scrivere codice riutilizzabile che funziona con qualsiasi tipo*/
// 19) È possibile avere più tipi generici in un'interfaccia?
/* si si possono avere quanti generici si vuole basta che siano separati dalle virgole all'inerno di <>*/
// 20) Crea un'interfaccia generica per una risposta API.
