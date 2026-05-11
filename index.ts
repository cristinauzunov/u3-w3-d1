// 1) Quali sono i tipi primitivi principali in TypeScript?
/*-string
   -number
   -boolean
   -undefined
   -null
   -any */

// 2) Crea tre variabili tipizzate: una stringa con il tuo nome, un numero con la tua età, e un booleano che indica se stai studiando TypeScript.

let firstName: string = "cristina";

let age: number = 26;

let typeScript: boolean = true;

/* 3) Tipizza il parametro della seguente funzione:
   const greet = (name) => {  return "Ciao " + name } */

const greet = (name: string) => {
  return "Ciao" + name;
};

/* 4) Specifica il tipo di ritorno della seguente funzione:
    const sum = (a: number, b: number) => {  return a + b } */

const sum = (a: number, b: number): number => {
  return a + b;
};

// 5) Crea una funzione che accetti un prezzo e restituisca il prezzo con IVA (22%). Usa i tipi appropriati.

const calculatePrice = (price: number): number => {
  return price * 1.22;
};

// 6) Crea una funzione che concateni due stringhe e restituisca la lunghezza totale.

const concatAndGetLenght = (a: string, b: string): number => {
  return (a + b).length;
};

// 7) Cos'è un Type Union e come si sc
// rive?
/* e una variabile che permette di avere più type possibile usando | */
let id: string | number;

id = 100;
id = "ciao";

// 8) Crea una variabile che possa contenere un numero, null o undefined.

let valore: number | null | undefined;

valore = 10;
valore = null;
valore = undefined;

// 9) Crea un tipo per rappresentare i giorni della settimana usando union di stringhe letterali.

type DayOfWeek =
  | "Lunedì"
  | "Martedì"
  | "Mercoledì"
  | "Giovedì"
  | "Venerdì"
  | "Sabato"
  | "Domenica";

let oggi: DayOfWeek = "Lunedì";
let domani: DayOfWeek = "Martedì";

console.log(oggi);
console.log(domani); 

/* 10) Tipizza il seguente array di numeri nei due modi possibili:
   const numbers = [1, 2, 3] */

const numbers1: number[] = [1, 2, 3];
const numbers2: Array<number> = [1, 2, 3];

// 11) Crea una tupla per definire un array di 5 elementi, i primi 3 devono essere stringhe e gli ultimi due numeri.

const dati: [string, string, string, number, number] = [
  "cristina",
  "ciao",
  "ciao",
  26,
  99,
];

// 12) Qual è la differenza tra type e interface?

/* penso di essermi persa questa parte e non so come rispondere */

// 13) Definisci un'interfaccia in TypeScript per un oggetto dotato di proprietà "firstname", "lastname", e "age".

interface Person {
  firstname: string;
  lastname: string;
  age: number;
}

const cristina: Person = { firstname: "Cristina", lastname: "Rossi", age: 26 };

console.log(cristina);

// 14) Crea un'interfaccia per un utente con email obbligatoria e telefono opzionale.

interface Utente {
  email: string;
  telefono?: string;
}

const u1: Utente = { email: "cristina@mail.com" };
const u2: Utente = { email: "cristina@mail.com", telefono: "3333333333" };

console.log(u1);
console.log(u2);

// 15) Crea un array tipizzato di oggetti "Studente" con nome e voto.

interface Studente {
  nome: string;
  voto: number;
}

const studenti: Studente[] = [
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
