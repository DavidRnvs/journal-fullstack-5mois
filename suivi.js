const taches = [
  { id: 1, titre: "Installer les outils", faite: true, duree: 60 },
  { id: 2, titre: "Variables et conditions", faite: true, duree: 45 },
  { id: 3, titre: "Boucles et fonctions", faite: true, duree: 50 },
  { id: 4, titre: "Tableaux et objets", faite: false, duree: 90 },
  { id: 5, titre: "Mini-projet", faite: false, duree: 60 },
];
function ajouterTache(liste , titre , duree){
    const copieListe = [...liste]
    copieListe.push({id : liste[liste.length-1].id + 1 , titre : titre , faite : false , duree : duree})
    return copieListe
}
function terminerTache(liste , id){
    return liste.map((l) => ((l.id === id) ? {...l , faite : true} : l))
}
function tachesAFaire(liste){
    const tacheAFaire = liste.filter((l) => l.faite === false)
    return tacheAFaire

}
function dureeTotale(liste){
    const dureeT = liste.reduce((somme , l) => somme + l.duree , 0 )
    return dureeT
}
function pourcentageFait(liste){
    let faites = 0
    let nonFaites = 0
    for(const element of liste){
        (element.faite) ? faites += 1 : nonFaites += 1
    }
    const pourcentage = ((faites / (liste.length)) * 100).toFixed(1)
    return pourcentage
}

function afficherBilan(liste){
    for(let i = 0; i < liste.length ; i++){
        console.log((liste[i].faite) ? `✅ ${liste[i].titre} (${liste[i].duree} min)` : `⬜ ${liste[i].titre} (${liste[i].duree} min)`);
    }
    console.log(`Pourcentage = ${pourcentageFait(liste)}`);
    

}






let maListe = taches;
afficherBilan(maListe);
maListe = terminerTache(maListe, 4);
maListe = ajouterTache(maListe, "Réviser les objets", 30);
afficherBilan(maListe);

console.log(taches.length); // doit rester 5 : l'original n'est pas modifié
console.log(dureeTotale(taches));         // 305
console.log(pourcentageFait(taches));     // "60.0"

