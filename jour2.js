// Jour 2, Étape 1 : variables et types

// const : une valeur qui ne changera pas
const prenom = "David";

// let : une valeur qui peut changer
let niveau = 1;
niveau = 2;

// Les types de base
const age = 30;              // number
const estEtudiant = true;    // boolean
const texte = "Bonjour";     // string
const vide = null;           // null (volontairement vide)
let nonDefini;               // undefined (pas de valeur)

console.log(prenom, niveau);
console.log(typeof age);
console.log(typeof estEtudiant);
console.log(typeof texte);
console.log(typeof nonDefini);

// Template string : insérer des variables dans du texte
console.log(`${prenom} est au niveau ${niveau}.`);

const ville = "Antananarivo"
let jourRestants = 149

jourRestants = 148
console.log(`David habite à ${ville} , il resrte ${jourRestants} jours`);

// Jour 2, Étape 2 : conditions

const heuresEtudiees = 2;

if (heuresEtudiees >= 4) {
  console.log("Excellente journée de travail !");
} else if (heuresEtudiees >= 2) {
  console.log("Bonne séance, continue comme ça.");
} else {
  console.log("Pas grave, l'important est de revenir demain.");
}

// Combiner deux conditions
const aCommit = true;
if (heuresEtudiees >= 2 && aCommit) {
  console.log("Objectif du jour atteint : tu as étudié ET commité.");
}

// Opérateur ternaire : un if/else sur une ligne
const message = aCommit ? "Carré vert assuré" : "N'oublie pas de commit";
console.log(message);

const note = 17
if(note >= 16){
    console.log("Excellent");
}else if (note >= 12){
    console.log("Bien");
}else if (note >= 10){
    console.log("Moyen");
}else {
    console.log("A travailler");
}

// Jour 2, Étape 3 : boucles

// 1. for classique : compter de 1 à 5
for (let i = 1; i <= 5; i++) {
  console.log(`Tour numéro ${i}`);
}

// 2. for...of : parcourir un tableau
const outils = ["VS Code", "Node.js", "Git", "GitHub"];
for (const outil of outils) {
  console.log(`Outil maîtrisé : ${outil}`);
}

// 3. while : répéter tant qu'une condition est vraie
let joursRestants = 3;
while (joursRestants > 0) {
  console.log(`Il reste ${joursRestants} jours`);
  joursRestants--;
}

// 4. Boucle + condition : afficher seulement les nombres pairs
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) {
    console.log(`${i} est pair`);
  }
}

const jours = ["Lundi" , "Mardi" , "Mercredi"]
for (const jour of jours){
    console.log(`=> ${jour}`);
}

for (let i = 0; i >0 ;  i++){
    console.log(`i = ${i}`)
}

let somme = 0
for (let i = 1 ; i < 101 ; i++){
    somme += i
}
console.log(somme);

// Jour 2, Étape 4 : fonctions

// 1. Fonction simple avec return
function additionner(a, b) {
  return a + b;
}
console.log(additionner(5, 3)); // 8

// 2. Fonction qui utilise une condition
function mention(note) {
  if (note >= 16) return "Excellent";
  if (note >= 12) return "Bien";
  if (note >= 10) return "Moyen";
  return "À retravailler";
}
console.log(mention(17));
console.log(mention(8));

// 3. Fonction qui utilise une boucle
function sommeJusqua(n) {
  let somme = 0;
  for (let i = 1; i <= n; i++) {
    somme += i;
  }
  return somme;
}
console.log(sommeJusqua(100)); // 5050

// 4. Fonction fléchée (syntaxe moderne, très utilisée)
const doubler = (x) => x * 2;
console.log(doubler(21)); // 42

// 5. Valeur par défaut d'un paramètre
function saluer(prenom = "ami") {
  return `Bonjour ${prenom} !`;
}
console.log(saluer("David"));
console.log(saluer());

function estPair(n){
    if(n%2 == 0)  return true
    else return false
}

estPair(3)

function celsiusEnFahrenheit(c){
    return c*9 / 5+32
}

console.log(celsiusEnFahrenheit(100));

function moyenne(a ,b ,c){
    return (a + b + c)/ 3
}

console.log(mention(moyenne(12 , 15 , 9)));
