
// l'ordinateur pioche nbr aleatoire
// role : choisir un nbr entre 1 et 20 
// parametre : rien
// return : nbr pioché
function nbrAleatoire() {
    let nbrPioche = Math.floor(Math.random() * 20)+1;
    return nbrPioche;
}


// demander au joueur de deviner
// role : demander a l'utilisateur de deviner le nbr pioche par l'ordinateur
// parametre : rien
// return : Reponse du joueur 
function reponseUtili() {
    //posser la question 
    let reponseUtili = prompt("Devinez le nombre entre 1 et 20 :");
    // RETOURNER LA REPONSE DE L'UTILISATEUR
    return reponseUtili;
}

// indique a l'utillisateur plus haut ou plus bas en fonccion de sa réponse
// role : indiquer a l'utilisateur si le nombre a deviner est plus haut ou plus bas que sa réponse
// parametre : - La réponse de l'utilisateur et le nombre pioche par l'ordinateur
// return : rien car elle affiche 
   

function indiquePlusOuMoins(nbrPioche, reponseUtili) {
    // Si le choix utilisiateur est superieur a 20 "erreur"
if (reponseUtili > 20 || reponseUtili < 1) {
    alert("Veuillez choisir un nombre entre 1 et 20.");
}   
// si le nbr choisi est inferieur a la reponse de utili -> "cest moins"
else if (nbrPioche < reponseUtili && reponseUtili >= 1 && reponseUtili <= 20) {
    alert("C'est moins !");
} 
    // si le nbr choisi est superieur a la reponse de utili -> "cest plus"
else if (nbrPioche > reponseUtili && reponseUtili >= 1 && reponseUtili <= 20) {
    alert("C'est plus !");
}
    // si le nbr choisi est egale a la reponse de utili -> "gagné"
else if (nbrPioche == reponseUtili && reponseUtili >= 1 && reponseUtili <= 20) {
    alert("Gagné !");
}
}

// role : lancer le senario du jeu
// parametre : rien
// return : rien 
function seanrio() {
    let nbrPioche = nbrAleatoire();
    let reponseUtili = reponseUtili();
    indiquePlusOuMoins(nbrPioche, reponseUtili);
}

senario();
