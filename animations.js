const firstMinute = 25; //nombre de minutes du timer
let time = firstMinute*60; //convertir 25min en secondes

//on récupère des éléments HTML avec leur id
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn')
const resetBtn = document.getElementById('resetBtn')
const timer = document.getElementById('timer');

const tomate = document.getElementById('tomate'); //récypère l'image
const pauseImages = [ //pauseImges = tableau (liste) avc des images pour créer une animation de tomate
    "tomate v1.png",
    "tomate v2.png",
    "tomate v3.png",
    "tomate v4.png"
];

const sautImages = [
    "saut1.png",
    "saut2.png",
    "saut3.png",
    "saut4.png"
];

//let = créer une variable pour la réassigner plus tard
//ici = varibales d'animation
let pauseAnimation; 
let resumeAnimation;
let avancer;
let reculer;

let chrono; //va stocker intervalle du compte à rebours

//les états
let isRunning = false; //booléen qui dit si le timer tourne ou pas, donc au départ=false
let hasStarted = false; //si la fonction start a été lancée au moins une fois
let isAnimating = false //si l'animation de fin est en cours


startBtn.addEventListener('click', () => { //fonction se lance ) l'évennement cliquer sur le btn Start
    if (!isRunning && isAnimating == false) { //vérifie si le timer est pas déjà en marche et si l'animation ets pas en cours  &&=AND
        updateCountdown(); //fonction pour mettre à jour l'affichage instant
        chrono = setInterval(updateCountdown, 1000); //lance la boucle toutes les secondes qui met à jour l'affichage
        isRunning = true;
        hasStarted = true;
    }
});


pauseBtn.addEventListener('click', () => {
    if (!hasStarted || isAnimating == true) return; //après un reset, si le timer n'as pas commencé ou que animation de fin en cours, le btn pause ne fait rien

    if (isRunning) { //mets pause SI le timer tourne 
    clearInterval(chrono); //arrête compte à rebours
    pauseBtn.innerHTML = "Resume"; //change le texte du bouton à "Resume"
    isRunning = false;
    
    //on crée une animation de tomate pendant la pause
    let i = 0; //commence par la première image du tableau
    pauseAnimation = setInterval(() => { //change image toutes les 200ms 
        tomate.src = pauseImages[i]; //change source image
        i++; //passe à l'image suivante
        if (i >= pauseImages.length) { //si on est arrivé à la dernière
            clearInterval(pauseAnimation) //on arrête l'animation
            tomate.src = pauseImages[pauseImages.length - 1]; //et on garde la dernière image
        }
    }, 200);

    } else { //sinon, donc si le timer est en pause
        chrono = setInterval(updateCountdown, 1000); //on relance le chrono
        pauseBtn.innerHTML = "Pause"; //on remet le bouton à "Pause"
        isRunning = true

        //animation de reprise, même chose mais en sens inverse et plus rapide (toutes les 50ms)
        let i = pauseImages.length - 1; //commence par dernière image
        resumeAnimation = setInterval(() => {
        tomate.src = pauseImages[i];
        i--; //reculte dans le tableau
        if (i < 0) { //revenu à la première
            clearInterval(resumeAnimation);
            tomate.src = pauseImages[0];
        }
    }, 50);

    }
});


resetBtn.addEventListener('click', function() { //quand on clique sur reset
    clearInterval(chrono); //on arrête le chrono
    time = firstMinute * 60; //on remet le temps à 25min (en s)
    updateCountdown(); //met à jour affichage timer
    pauseBtn.innerHTML = "Pause"; //redevient "Pause" au cas ou on avait pas Resume
    tomate.src = "tomate v1.png" //remet première image si on était en pause
    isRunning = false;
    hasStarted = false;
    isAnimating = false
})


function animationFin() {
    isAnimating = true; //bloque les autres btn pendant l'animation
    let i=0; //servira de compteur pour le tableau sautImages
    avancer = setInterval(() => { //execute en boucle toutes les 80ms
        tomate.src = sautImages[i];
        i++;

        if (i >= sautImages.length) {
            clearInterval(avancer);

            setTimeout(() => { //attend un peu (800ms) avant l'animation qui revient en arrière

                let j = sautImages.length - 1; //nouveau compteur j pour l'animation inverse (dernière img du tableau)
                reculer = setInterval(() => { //toute les 100ms
                    tomate.src = sautImages[j];
                    j--;

                    if (j < 0) {
                        clearInterval(reculer);
                        tomate.src = "tomate v1.png"; //remet img original 
                    }
                }, 100);
                
            }, 800);
        }
    }, 80)
}


//fonction principale qui fait descendre le temps et l'affiche
function updateCountdown() {
    const minutes = Math.floor(time/60); //convertit secondes en minutes entières
    let seconds = time % 60; //le reste = les secondes

    timer.innerHTML = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2,'0')}`; //on affiche le temps avec les secondes toujours sur 2 chiffres (padStart)
    if (time==0) { //si fin timer on arrête le chrono
        clearInterval(chrono);
        isRunning = false;
        animationFin();
    } else { //sinon on diminue le temps d'une seconde
        time--;
    }
    //dans les autres fonctions, on met à jour ce Countdown toutes les secondes
}

//sans le hasStarted, après un reset, le bouton pause peut lancer le chrono car (!isRunning) est vérifié
//avec le hasStarted, il faut avoir lancé avec start avant
