//Faire apparaitre et disparaitre le login

const login = document.getElementById("btn");
const inscription = document.getElementById("inscription");

login.addEventListener("click", ()=>{
    inscription.classList.toggle("insp");
});

//visibilite du mot de passe;

const icons = document.querySelector('#icons');
const mot = document.querySelector('#password');


//Quand tu cliques sur l'icone;

icons.addEventListener("click",()=>{
    if(mot.type=='password'){
        mot.setAttribute('type','text');
        icons.innerHTML='<i class="fa-regular fa-eye-slash" style="color: #000;"></i>';
    }
    else{
        mot.setAttribute("type",'password');
        icons.innerHTML='<i class="fa-regular fa-eye" style="color: #000;"></i>';
    }
})

//faire apparaitre et disparaitre la fiche d'inscription

const fiche = document.getElementById("fiche");
const profilInscription = document.getElementById("artisan-fiche");

fiche.addEventListener("click", ()=>{
    profilInscription.classList.toggle("details-artisans");
});


//les donnees des artisans;
let artisans = [
    {   id : 1, image: "../img/WhatsApp Image 2026-02-10 at 18.53.17.jpeg", nom: "Martin Kouassi", metier: "Menuisier",localisation: "Abidjan, poste1"},
    {   id : 2, image: "../img/IMG-20260428-WA0003.jpg", nom: "Landry Fosso", metier: "Menuisier", localisation: "Yaounde, Poste2"},
    {   id : 3, image: "../img/IMG-20260428-WA0004(1).jpg", nom: "Awa judith", metier: "Couturiere", localisation: "Yaounde, Poste3"},
    {   id : 4, image: "../img/WhatsApp Image 2026-02-10 at 18.54.02.jpeg", nom: "Jean Pierre",  metier: "plombier", localisation: "Yaounde, Poste4"},
    {   id : 5, image: "../img/IMG-20260428-WA0003.jpg", nom: "jean N'Guessan", metier: "Peintre", localisation: "Yaounde, Poste5"},
    {   id : 6, image: "../img/IMG-20260428-WA0003.jpg", nom: "Marie Albert", metier: "Menuisier", localisation: "Yaounde, Poste6" },
    {   id : 7, image: "../img/WhatsApp Image 2026-02-10 at 18.58.52.jpeg", nom: "Owona steve", metier: "Cuisiniere", localisation: "Yaounde, Poste7"},
    {   id : 8, image: "../img/IMG-20260428-WA0003.jpg",nom: "Aline Rosette", metier: "Enseignante",localisation: "Yaounde, Poste8"},
    {   id : 9, image: "../img/IMG-20260428-WA0003.jpg", nom: "Etoundi Grace",  metier: "Cuisiniere",localisation: "Yaounde, Poste9"},
    {   id : 10, image: "../img/IMG-20260428-WA0003.jpg", nom: "Etoundi marie", metier: "styliste", localisation: "Yaounde, Poste10"},
    {   id : 11, image: "../img/IMG-20260428-WA0003.jpg", nom: "Zoe Franck", metier: "Enseignant",localisation: "Yaounde, Poste11"},
    {   id : 12, image: "../img/IMG-20260428-WA0003.jpg", nom: "Elanga george", metier: "Cuisiniere", localisation: "Yaounde, Poste12"},
    {   id : 13, image: "../img/IMG-20260428-WA0003.jpg", nom: "Tsiguia Arnold", metier: "Docteur", localisation: "Yaounde, Poste13"},
    {   id : 14,image: "../img/IMG-20260428-WA0003.jpg", nom: "Dominick Martial", metier: "Cuisiniere",localisation: "Yaounde, Poste14"},
    {   id : 15, image: "../img/IMG-20260428-WA0003.jpg", nom: "Essama Yolande", metier: "Infimiere",localisation: "Yaounde, Poste15" },
    {   id : 16,image: "../img/IMG-20260428-WA0003.jpg", nom: "Moudassi Doriane", metier: "Cuisiniere", localisation: "Yaounde, Poste16"},
    {   id : 17,image: "../img/IMG-20260428-WA0003.jpg",nom: "Abdel Azis",  metier: "Commercant", localisation: "Yaounde, Poste17"},
    {   id : 18,image: "../img/IMG-20260428-WA0003.jpg", nom: "Regine joyce",  metier: "Cuisiniere", localisation: "Yaounde, Poste18"},
    {   id : 19, image: "../img/IMG-20260428-WA0003.jpg",nom: "Mariamou Andrea", metier: "Journaliste", localisation: "Yaounde, Poste19"},
    {   id : 20, image: "../img/IMG-20260428-WA0003.jpg", nom: "Michelle Mengue", metier: "Coach sportive", localisation: "Yaounde, Poste20"}
];



let container = document.getElementById("item");

//fonction pour afficher les artisans;

function afficher(liste){
    let html = liste.map(p=>{
        return`<li class ="card-item"> 
            <div class="card-link">
                <img src="${p.image}" class="card-image">
                <h4 class="card-title">${p.nom}</h4>
                <p class="badge">${p.metier}</p>
                <p class="badge">${p.localisation}</P>
                <p class="delete" onclick="supprimer(${p.id})">Suppr...</p>
            </div>
        </li>         
        `;
    }).join("");

    container.innerHTML = html;

}

//fonction pour afficher;

document.addEventListener("DOMContentLoaded", ()=>{
    afficher(artisans);
});


//On verifie si l'utilisateur existe;

const userstorage = localStorage.getItem("utilisateurs");

//si non on cree un espace de stockage des utilisateurs si les users n'existent pas;

const utilisateur = userstorage ? JSON.parse(userstorage) : [] ;

/*traduction
si userstorage existe et n'est pas null alors on transforme la chaine en objet dans le cas contraire on obtient
un tableau vide
*/

//bouton pour confirmer la creation du compte;

const valider = document.getElementById("valid");

if (valider) {
        valider.addEventListener("click",(e)=>{
        e.preventDefault();

        //les donnees de l'utilisateur;
        
        const user={
            id : Date.now(),
            email: document.getElementById("inscription-email").value,
            motDePasse : document.getElementById("password").value
        }

        //ajouter l'utilisateur a la liste des users

        utilisateur.push(user);

        //sauvegarde des donnees dans le localStorage;

        localStorage.setItem("utilisateurs", JSON.stringify(utilisateur));

        //verification si cela fonctionne 

        console.log(utilisateur);

        alert("compte cree");

    })
}


//pour se deconnecter du compte

const deconnecter = document.getElementById("deconnexion");

deconnecter.addEventListener("click", ()=>{
    alert("vous avez supprime votre compte ! connectez-vous");
    localStorage.removeItem("utilisateurs");
})

//fonction pour supprimer un artisan

function supprimer(id) {
    console.log("je supprime l'id:", id);
    console.log("Avant:", artisans.length);
    let ok = confirm("voulez-vous supprimer cet artisant");

    if (ok && utilisateur.length>0) {
        artisans = artisans.filter(artisan => artisan.id !=id);
        console.log("taille apres:", artisans.length);

        afficher(artisans);
    }
    else{
        alert("creer d'abord votre compte");
        inscription.classList.toggle("insp");
    }
}

 
/*Fonction pour afficher le profil de l'utilisateur*/

const profilSend = document.getElementById("profil-send");
const profilStorage = localStorage.getItem("info-Users");
const profilUsers = profilStorage ? JSON.parse(profilStorage) : [];

profilSend.addEventListener("click", (e)=>{
    e.preventDefault();

    const fichier = document.getElementById("profil-photo").files[0];

    const reader = new FileReader();

    reader.onload = function (e) {

        const profil = {

            id : Date.now(),
            nom : document.getElementById("profil-name").value,
            prenom : document.getElementById("profil-firstname").value,
            contact : document.getElementById("profil-tel").value,
            metier : document.getElementById("profil-metier").value,
            details : document.getElementById("profil-details").value,
            image : e.target.result

        };

        profilUsers.push(profil);
        artisans.push(profil);

        localStorage.setItem("info-Users", JSON.stringify(profilUsers));

        console.log(profilUsers);

        afficherInfo(profilUsers);
    }

    reader.readAsDataURL(fichier);

});


//injection des informations dans la page mon profil

function afficherInfo(data) {

    const sectionInfo = document.getElementById("section-info");
    sectionInfo.innerHTML="";

    const htmlCards = data.map(item => {
        return`<div class="users-details">
                    <div class="details-image">
                        <img src="${item.image}" class="users-image">
                        <span class="photo-icons"><i class="fa-solid fa-camera" style="color: rgb(24, 23, 23); "></i></span>
                        <button id="image-change" onclick="modifierPhoto(${item.image})">Modifier la photo de profil</button>
                    </div>
                    <div id="details-info">
                        <h3 class="info-name">${item.nom} ${item.prenom}</h3>
                        <h4 class="info-metier">${item.metier}</h4>
                        <p class="info-description">${item.details}</P>
                        <ul>
                            <li><i class="fa-solid fa-phone" style="color: gray;"></i>${item.contact}</li>
                            <li><i class="fa-solid fa-envelope" style="color: gray;"></i>landryfosso97@gmail.com</li>
                            <li><i class="fa-solid fa-location-dot" style="color: gray;"></i>Douala, Cameroun</li>
                        </ul>
                    </div>
                </div>
                <div>

                </div>
         `;
    }).join("");

    sectionInfo.innerHTML = htmlCards;
};

afficherInfo(profilUsers);

//pour faire une recherche dans la barre

const recherche = document.getElementById("artisans-search");

if (recherche) {

    recherche.addEventListener("input", ()=>{
    let valeur = recherche.value.toLowerCase();
    const filtre = artisans.filter(item => item.metier.toLowerCase().includes(valeur));
    afficher(filtre);
    });
};


