function compterPairs(n){
    let pairs = 0
    for (let i = 1 ; i <= n ; i++ ){
        if(i%2 == 0){
            pairs += 1
        }
    }
    return pairs
}

console.log(compterPairs(10));   // doit afficher 5
console.log(compterPairs(7));    // doit afficher 3
console.log(compterPairs(100));  // doit afficher 50

// Jour 3, Étape 2 : méthodes de tableaux

const notes = [12, 8, 15, 17, 9, 14];

// 1. push et length
notes.push(11);
console.log(notes);          // [12, 8, 15, 17, 9, 14, 11]
console.log(notes.length);   // 7

// 2. map : transformer chaque élément
const notesSur100 = notes.map((n) => n * 5);
console.log(notesSur100);    // [60, 40, 75, 85, 45, 70, 55]

// 3. filter : garder ceux qui passent un test
const reussites = notes.filter((n) => n >= 10);
console.log(reussites);      // [12, 15, 17, 14, 11]

// 4. find : le premier qui passe le test
const premiereExcellente = notes.find((n) => n >= 16);
console.log(premiereExcellente);  // 17

// 5. includes : présence d'une valeur
console.log(notes.includes(8));   // true
console.log(notes.includes(20));  // false

// 6. reduce : tout réduire à une valeur (ici la somme)
const totale = notes.reduce((somme, n) => somme + n, 0);
console.log(totale);                       // 86
console.log((totale / notes.length).toFixed(1));  // moyenne : 12.3

// 7. Chaîner les méthodes
const moyenneDesReussites =
  notes.filter((n) => n >= 10).reduce((s, n) => s + n, 0) /
  notes.filter((n) => n >= 10).length;
console.log(moyenneDesReussites.toFixed(1));  // 13.8

const prix = [5, 12, 8, 20, 3, 15]

let prixAvecTaxe = prix.map((n) => n*1.2)
let prixSuperieur = prix.filter((n) => n > 10 )
let trouverPrix = prix.find((n) => n<5)
let totalPrix = prix.reduce((somme , n) => somme + n , 0)
let totalPrixSuperieur = prixSuperieur.reduce((somme , n)=> somme + n , 0)
console.log(totalPrixSuperieur);

// Jour 3, Étape 3 : objets

// 1. Créer et lire
const formation = {
  titre: "Full Stack 5 mois",
  jourActuel: 3,
  totalJours: 150,
  outils: ["VS Code", "Node.js", "Git", "GitHub"],
};

console.log(formation.titre);        // notation point
console.log(formation["jourActuel"]); // notation crochets
console.log(formation.outils[0]);    // VS Code

// 2. Modifier, ajouter, supprimer
formation.jourActuel = 4;
formation.langage = "JavaScript";
delete formation.totalJours;
console.log(formation);

// 3. Objet imbriqué (un objet dans un objet)
const eleve = {
  prenom: "David",
  adresse: {
    ville: "Antananarivo",
    pays: "Madagascar",
  },
};
console.log(eleve.adresse.ville);

// 4. Une méthode : une fonction dans un objet
const compteur = {
  valeur: 0,
  incrementer() {
    this.valeur++;
  },
};
compteur.incrementer();
compteur.incrementer();
console.log(compteur.valeur);  // 2

// 5. Parcourir un objet
const scores = { maths: 15, francais: 12, info: 18 };

console.log(Object.keys(scores));    // ["maths", "francais", "info"]
console.log(Object.values(scores));  // [15, 12, 18]

for (const [matiere, note] of Object.entries(scores)) {
  console.log(`${matiere} : ${note}`);
}

// 6. Déstructuration : sortir des valeurs en une ligne
const { prenom, adresse } = eleve;
console.log(prenom, adresse.ville);

// 7. Copier et modifier avec le spread (...)
const eleveMisAJour = { ...eleve, prenom: "David R." };
console.log(eleveMisAJour);
console.log(eleve.prenom);  // inchangé : "David"

const livre = {
    titre : `l"amouuuuur`,
    auteur : "Victor  Vincent",
    page : 300,
    lu : false
}

formation.lu = true
formation.note = 4 

const voiture = {
    moteur : "v8",
    puissance : 10_000
}

for(const [cle , valeur] of Object.entries(livre)){
    console.log(`${cle} = ${valeur}`);
}

const livre2 = {...livre , titre : 'La haine'}
console.log(livre.titre , livre2.titre);

// Jour 3, Étape 4 : tableaux d'objets

const taches = [
  { id: 1, titre: "Installer les outils", faite: true, duree: 60 },
  { id: 2, titre: "Apprendre les boucles", faite: true, duree: 45 },
  { id: 3, titre: "Apprendre les objets", faite: false, duree: 50 },
  { id: 4, titre: "Mini-projet", faite: false, duree: 60 },
];

// 1. map : extraire une seule propriété
const titres = taches.map((t) => t.titre);
console.log(titres);

// 2. filter : garder les tâches selon une propriété
const tachesFaites = taches.filter((t) => t.faite);
console.log(tachesFaites.length);   // 2

const tachesAFaire = taches.filter((t) => !t.faite);
console.log(tachesAFaire.length);   // 2

// 3. find : retrouver UN objet par son id
const tache3 = taches.find((t) => t.id === 3);
console.log(tache3);

// 4. reduce : calculer à partir d'une propriété
const dureeTotale = taches.reduce((somme, t) => somme + t.duree, 0);
console.log(dureeTotale);           // 215

const dureeRestante = tachesAFaire.reduce((somme, t) => somme + t.duree, 0);
console.log(dureeRestante);         // 110

// 5. some et every : répondre par vrai/faux
console.log(taches.some((t) => t.faite));    // true  (au moins une)
console.log(taches.every((t) => t.faite));   // false (toutes ?)

// 6. Ajouter un objet
taches.push({ id: 5, titre: "Réviser", faite: false, duree: 30 });
console.log(taches.length);         // 5

// 7. Modifier un objet trouvé avec find
const aModifier = taches.find((t) => t.id === 3);
aModifier.faite = true;
console.log(taches[2].faite);       // true

// 8. Modifier SANS toucher à l'original (style React)
const tachesMAJ = taches.map((t) =>
  t.id === 4 ? { ...t, faite: true } : t
);
console.log(taches[3].faite);       // false (original inchangé)
console.log(tachesMAJ[3].faite);    // true

// 9. Trier : sort modifie le tableau, donc on copie d'abord
const parDuree = [...taches].sort((a, b) => a.duree - b.duree);
console.log(parDuree.map((t) => `${t.titre} (${t.duree} min)`));


const eleves = [
  { nom: "Aina", note: 14 },
  { nom: "Hery", note: 9 },
  { nom: "Lala", note: 17 },
  { nom: "Tojo", note: 11 },
];

let nomEleve = eleves.map((eleve) => eleve.nom)
console.log(nomEleve);
let noteSuperieurELeve = eleves.filter((eleve) => eleve.note >= 10 )
console.log(noteSuperieurELeve);
const objetChercher = eleves.find((eleve) => eleve.nom === "Lala");
console.log(objetChercher);
const total = eleves.reduce((somme, eleve) => somme + eleve.note, 0);
const moyenneClasse = total / eleves.length;
console.log(moyenneClasse);
const nouveauProprieteEleve = eleves.map((eleve)=> ({...eleve , reussi : eleve.note >= 10}))
console.log(nouveauProprieteEleve);

const classements = [...eleves.sort((b, a) => b.note - a.note)]
console.log(classements);

for ( const eleve of classements){
  console.log(`${eleve.nom } : ${eleve.note}`);
  
}


