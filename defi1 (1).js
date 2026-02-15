const ulLignes = document.querySelector("#listeligne"); // Je sélectionne la liste des lignes pour pouvoir y ajouter les éléments de la liste des lignes
const but = document.querySelector("#but") // Je sélectionne le bouton pour pouvoir lui ajouter un événement qui va déclencher la fonction qui va afficher les lignes et les arrets
let activated = false; // Je crée une variable pour savoir si la fonction a déjà été activée ou pas, comme ça je n'affiche les lignes et les arrets qu'une seule fois

//pour les api, j'utilise le lien d'export json pour ne pas avoir de limites dans les données des api.

function Lignes(){
  if (!activated) {
    fetch("https://data.toulouse-metropole.fr/api/explore/v2.1/catalog/datasets/ligne/exports/json?lang=fr&timezone=Europe%2FBerlin") // Je fais une requete fetch pour récupérer les données de la liste des lignes, la requête fetch est une promesse qui va me permettre de récupérer les données de la liste des lignes, je vais ensuite utiliser ces données pour créer les éléments de la liste des lignes et les ajouter à la page
    .then((response)=>{ // Je récupère la réponse de la requête fetch, qui est un objet de type Response, je vais ensuite utiliser la méthode json() pour récupérer les données de la liste des lignes au format JSON, cette méthode est aussi une promesse qui va me permettre de récupérer les données de la liste des lignes au format JSON, si ça se passe bien je vais récupérer les données de la liste des lignes au format JSON, sinon je vais récupérer une erreur
      return response.json();
    })
    .then((data) => { // Je récupère les données de la liste des lignes au format JSON, je vais ensuite utiliser ces données pour créer les éléments de la liste des lignes et les ajouter à la page, je vais aussi ajouter un événement à chaque élément de la liste des lignes pour pouvoir afficher les arrets de chaque ligne quand on clique sur une ligne
      const listeLignes = data // Je stocke les données de la liste des lignes dans une variable pour pouvoir les utiliser plus facilement, je vais ensuite utiliser cette variable pour créer les éléments de la liste des lignes et les ajouter à la page, je vais aussi ajouter un événement à chaque élément de la liste des lignes pour pouvoir afficher les arrets de chaque ligne quand on clique sur une ligne
      for (const ligne of listeLignes) {
        const li = document.createElement("li");
        li.id = ligne.ligne; // Je donne un id à chaque élément de la liste des lignes pour pouvoir les identifier plus facilement, je l'utiliserai sûrement plus tard dans le défi.
        li.innerText = ligne.ligne + ' - ' + ligne.nom_ligne
        li.addEventListener("click", () => { // Au lieu de créer une fonction pour les arrets j'écris directement l'évenement de la liste des arrets dans l'évenement de la ligne, comme ça je n'ai pas besoin de faire une fonction pour les arrets  
           fetch("https://data.toulouse-metropole.fr/api/explore/v2.1/catalog/datasets/arret_physique/exports/json?lang=fr&timezone=Europe%2FBerlin")
           .then((response) => {
             return response.json();
           })
           .then((data) => {
              const listeArrets = data // Je stocke les données de la liste des arrets dans une variable pour pouvoir les utiliser plus facilement, je vais ensuite utiliser cette variable pour créer les éléments de la liste des arrets et les ajouter à la page, je vais aussi ajouter un événement à chaque élément de la liste des arrets pour pouvoir afficher les informations de chaque arret quand on clique sur un arret
              const ulArrets = document.createElement("ul"); // Je crée une liste pour les arrets, comme ça je peux ajouter les éléments de la liste des arrets à cette liste et l'ajouter à la page, je vais aussi ajouter un événement à chaque élément de la liste des arrets pour pouvoir afficher les informations de chaque arret quand on clique sur un arret
              for (const arret of listeArrets) {
                if (arret.conc_ligne.split(" ").includes(ligne.id_ligne)) { // Je vérifie si la ligne de l'arret correspond à la ligne que j'ai cliqué, pour ça je split la chaîne de caractères de la ligne de l'arret en un tableau de chaînes de caractères, et je vérifie si le tableau de chaînes de caractères contient l'id de la ligne que j'ai cliqué, si c'est le cas je crée un élément de la liste des arrets et je l'ajoute à la liste des arrets, sinon je ne fais rien
                  const existeDeja = ulArrets.querySelector(`[id="${arret.nom_arret}"]`); // Je vérifie si l'arret existe déjà dans la liste des arrets, pour ça je utilise la méthode querySelector() pour vérifier si un élément de la liste des arrets a le même id que l'arret que je veux ajouter, si c'est le cas je ne fais rien, sinon je crée un élément de la liste des arrets et je l'ajoute à la liste des arrets
                  if (!existeDeja) {
                    const liArret = document.createElement("li");
                    liArret.id = arret.nom_arret;
                    liArret.innerText = arret.nom_arret;
                    ulArrets.appendChild(liArret); 
                  }
                     
                }
              }
              li.appendChild(ulArrets);
            })
        })

        ulLignes.appendChild(li)
      }
    })
    activated = true;
  }
}




but.addEventListener("click", ()=>{
  Lignes()
});

//J'ai remarqué après avoir terminé le code, que lorsque l'on clique sur une ligne, les arrêts s'affichent lentement car j'ai mit le fetch dans l'événement de la ligne, du coup à chaque fois que l'on clique sur une ligne, le fetch se refait pour récupérer les données de la liste des arrêts, ce qui prend du temps, pour éviter ça je pourrais faire le fetch de la liste des arrêts une seule fois au début du code, et stocker les données de la liste des arrêts dans une variable pour pouvoir les utiliser plus facilement, comme ça je n'aurais pas besoin de faire le fetch à chaque fois que l'on clique sur une ligne, je pourrais simplement utiliser les données de la liste des arrêts que j'ai déjà récupérées pour afficher les arrêts de chaque ligne. Mais il faudrait que je refasse mon code, et ici la lenteur n'est pas un problème, c'est ce n'est pas grave.