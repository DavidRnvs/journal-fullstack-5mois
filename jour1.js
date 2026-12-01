// Jour 1 : remise en route en JavaScript

const prenom = "David";
const jour = 1;
const totalJours = 150; // environ 5 mois

function pourcentage(actuel, total) {
  return ((actuel / total) * 100).toFixed(1);
}

console.log(`Bonjour ${prenom} !`);
console.log(`Jour ${jour} sur ${totalJours} : ${pourcentage(jour, totalJours)}% du parcours.`);

const outils = ["VS Code", "Node.js", "Git", "GitHub"];
outils.forEach((outil, index) => {
  console.log(`${index + 1}. ${outil} : OK`);
});