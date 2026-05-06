// PAPIER CAILLOUX CISEAUX

// role : Écrire un script JavaScript qui permet à l'utilisateur de jouer au jeu de cailloux-Papier-Ciseaux contre l'ordinateur
// parametre : - L'utilisateur doit pouvoir choisir entre "cailloux", "papier" ou "ciseaux" en cliquant sur un bouton
//             - L'ordinateur doit faire un choix aléatoire entre "cailloux", "papier" ou "ciseaux"
//             - Le script doit déterminer le gagnant en fonction des règles du jeu :
// return : Affiche le résultat du jeu (victoire, défaite ou égalité)
// Règles du jeu :
// - Le cailloux bat les ciseaux
// - Les ciseaux battent le papier
// - Le papier bat le cailloux



// role fonction 1 : choix de l'utilisateur via prompt ou page html
// parametre  : Rien 
// return : Enregistre le choix de l'utilisateurs
function ChoixUtilisateur() {
    let utilisateur = prompt("cailloux, papier ou ciseaux ?");
    if (utilisateur === "cailloux" || utilisateur === "papier" || utilisateur === "ciseaux") {
        return utilisateur;
    } else {
        alert("Veuillez choisir entre cailloux, papier ou ciseaux.");
        return ChoixUtilisateur();
    }
}


// role fonction 2 : choix de l'ordinateur
// parametre  : rien
// return : Enregistre le choix de l'ordinateur dans une variable entre 0 2 états (0 = cailloux, 1 = papier, 2 = ciseaux)
function ChoixOrdinateur() {
    let ordinateur = Math.floor(Math.random() * 3);
    return ordinateur;
}
/*
function nbrAleatoire() {
    let nbrPioche = Math.floor(Math.random() * 3);
    return nbrPioche;
}
*/


// role fonction 3 : comparer les resultats
// parametre  : - Le choix de l'utilisateur et le choix de l'ordinateur
// return : Le résultat de l'utilisateur (victoire, défaite ou égalité)
function ComparerResultats(utilisateur, ordinateur) {
    if (utilisateur === "cailloux") {
        if (ordinateur === 0) {
            return "égalité";
        } else if (ordinateur === 1) {
            return "défaite";
        } else {
            return "victoire";
        }
    } else if (utilisateur === "papier") {
        if (ordinateur === 0) {
            return "victoire";
        } else if (ordinateur === 1) {
            return "égalité";
        } else {
            return "défaite";
        }
    } else if (utilisateur === "ciseaux") {
        if (ordinateur === 0) {
            return "défaite";
        } else if (ordinateur === 1) {
            return "victoire";
        } else {
            return "égalité";
        }

    }
}
/*
function conversion(nbrPioche) {
    if (nbrPioche === 0) {
        return "ciseaux";
    } else if (nbrPioche === 1) {
        return "pierre";
    }
    else {
        return "papier";
    }  
}      
*/

// role fonction 4 : Affichage du résultat
// parametre  : Affiche le résultat du jeu (victoire, défaite ou égalité) une alerte
// return : console.log du résultat du jeu (victoire, défaite ou égalité)
function AfficherResultat(resultat) {
    alert("Résultat : " + resultat);
}

// role fonction 6 : Affichage du score
// parametre  : - Affiche le score de l'utilisateur et de l'ordinateur après chaque partie
// return : console.log du score de l'utilisateur et de l'ordinateur
let scoreUtilisateur = 0;
let scoreOrdinateur = 0;
function AfficherScore(resultat) {
    if (resultat === "victoire") {
        scoreUtilisateur++;
    } else if (resultat === "défaite") {
        scoreOrdinateur++;
    }
    console.log("Score : Utilisateur " + scoreUtilisateur + " - Ordinateur " + scoreOrdinateur);
}

// role fonction 7 : Limite de parties
// parametre  : - Limite le nombre de parties à 5
// return : Affiche un message de fin lorsque le nombre de parties est atteint
let nombreParties = 0;
function LimiteParties() {
    nombreParties++;
    if (nombreParties >= 5) {
        alert("Nombre de parties atteint. Merci d'avoir joué !");
        return true;
    }
    return false;
}

//role fonction 8 : Afficher les scores en temps reel dans la page HTML et la console
// parametre  : - Affiche le résultat du jeu (victoire, défaite ou égalité) dans la page HTML et la console
// return : Affiche le score de l'utilisateur et de l'ordinateur dans la page HTML et la console
function AfficherScoreHTML() {
    let scoreElement = document.getElementById("score");
    scoreElement.textContent = "Score : Utilisateur " + scoreUtilisateur + " - Ordinateur " + scoreOrdinateur;
}






//scenario

console.log("Bienvenue dans le jeu de cailloux-papier-ciseaux !");
let utilisateur = ChoixUtilisateur();
let ordinateur = ChoixOrdinateur();
let resultat = ComparerResultats(utilisateur, ordinateur);
AfficherResultat(resultat);
AfficherScore(resultat);



// role fonction 9 : tout afficher LE JEU dans la page HTML et console
// parametre  : Afficher le jeu dans la page html  
// return : Affiche le résultat du jeu (victoire, défaite ou égalité) dans la page HTML et la console, Affiche le score de l'utilisateur et de l'ordinateur dans la page HTML et la console
function AfficherJeu() {
    let resultat = ComparerResultats(utilisateur, ordinateur);
    AfficherResultat(resultat);
    AfficherScore(resultat);
    AfficherScoreHTML();
    if (LimiteParties()) {
        return;
    }
    let utilisateur = ChoixUtilisateur();
    let ordinateur = ChoixOrdinateur();
    AfficherJeu();
}
AfficherJeu();



