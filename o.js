
if (!localStorage.getItem("utilisateursTesline")) {
    const utilisateurs = [
        { identifiant: "admin", motdepasse: "admin123" }
    ];
    localStorage.setItem("utilisateursTesline", JSON.stringify(utilisateurs));
}


function reinitialiser() {
    document.getElementById("identifiant").value = "";
    document.getElementById("motdepasse").value = "";
    document.getElementById("message").innerText = "";
}


function validerConnexion() {
    const identifiant = document.getElementById("identifiant").value;
    const motdepasse = document.getElementById("motdepasse").value;

    const utilisateurs = JSON.parse(localStorage.getItem("utilisateursTesline"));

    const utilisateurTrouve = utilisateurs.find(
        u => u.identifiant === identifiant && u.motdepasse === motdepasse
    );

    if (utilisateurTrouve) {
        document.getElementById("message").innerText = "Vous êtes connecté";
        document.getElementById("message").style.color = "green";
    } else {
        document.getElementById("message").innerText = "Erreur. Recommencez";
        document.getElementById("message").style.color = "red";
    }
}


function ajouterCompte() {
    const nouvelIdentifiant = prompt("Entrez le nouvel identifiant :");
    const nouveauMotdepasse = prompt("Entrez le mot de passe :");

    if (!nouvelIdentifiant || !nouveauMotdepasse) {
        alert("Tous les champs sont obligatoires !");
        return;
    }

    const utilisateurs = JSON.parse(localStorage.getItem("utilisateursTesline"));

    const existe = utilisateurs.find(u => u.identifiant === nouvelIdentifiant);
    if (existe) {
        alert("Cet identifiant existe déjà !");
        return;
    }

    utilisateurs.push({
        identifiant: nouvelIdentifiant,
        motdepasse: nouveauMotdepasse
    });

    localStorage.setItem("utilisateursTesline", JSON.stringify(utilisateurs));
    alert("Compte ajouté avec succès !");
}
