let signalements = JSON.parse(localStorage.getItem('signalements_db')) || [
    {
        id: 1,
        titre: "Nid-de-poule sur la chaussée",
        quartier: "Maârif",
        statut: "NOUVEAU",
        serviceCompetent: "NON_AFFECTE",
        motifRejet: "",
        commentaireResolution: "",
        photoResolution: ""
    },
    {
        id: 2,
        titre: "Lampadaire public en panne",
        quartier: "Anfa",
        statut: "NOUVEAU",
        serviceCompetent: "NON_AFFECTE",
        motifRejet: "",
        commentaireResolution: "",
        photoResolution: ""
    },
    {
        id: 3,
        titre: "Dépôt sauvage de déchets",
        quartier: "Bourgogne",
        statut: "NOUVEAU",
        serviceCompetent: "NON_AFFECTE",
        motifRejet: "",
        commentaireResolution: "",
        photoResolution: ""
    }
];

function sauvegarder() {
    localStorage.setItem('signalements_db', JSON.stringify(signalements));
}

function afficherSignalements() {
    const filtre = document.getElementById('filtreService').value;
    const div = document.getElementById('liste');

    const listeFiltree = filtre
        ? signalements.filter(s => s.serviceCompetent === filtre)
        : signalements;

    div.innerHTML = listeFiltree.map(s => `
        <div class="card">
            <h3>
                <span>#${s.id} — ${s.titre}</span>
                <small>Quartier : ${s.quartier}</small>
            </h3>
            <p>
                Statut : <span class="badge">${s.statut}</span>
                Service compétent : <span class="badge">${s.serviceCompetent}</span>
            </p>
            ${s.motifRejet ? `<div class="alert-rejet"><strong>Motif de rejet :</strong> ${s.motifRejet}</div>` : ''}
            ${s.commentaireResolution ? `<div class="alert-resolu"><strong>Résolution :</strong> ${s.commentaireResolution} (${s.photoResolution})</div>` : ''}

            <div class="actions">
                <select id="srv-${s.id}">
                    <option value="VOIRIE">Service Voirie</option>
                    <option value="ECLAIRAGE">Service Éclairage</option>
                    <option value="PROPRETE">Service Propreté</option>
                    <option value="ESPACES_VERTS">Espaces Verts</option>
                </select>
                <button onclick="affecter(${s.id})">Affecter</button>

                <button class="progress" onclick="enCours(${s.id})">En cours</button>

                <input type="text" id="motif-${s.id}" placeholder="Motif obligatoire si rejet...">
                <button class="reject" onclick="rejeter(${s.id})">Rejeter</button>

                <input type="text" id="comm-${s.id}" placeholder="Commentaire de résolution...">
                <input type="file" id="photo-${s.id}" accept="image/*">
                <button class="resolve" onclick="resoudre(${s.id})">Résoudre</button>
            </div>
        </div>
    `).join('');
}

function affecter(id) {
    const service = document.getElementById(`srv-${id}`).value;
    const s = signalements.find(item => item.id === id);
    if (s) {
        s.serviceCompetent = service;
        s.statut = "AFFECTE";
        sauvegarder();
        afficherSignalements();
    }
}

function enCours(id) {
    const s = signalements.find(item => item.id === id);
    if (s) {
        s.statut = "EN_COURS";
        sauvegarder();
        afficherSignalements();
    }
}

function rejeter(id) {
    const motif = document.getElementById(`motif-${id}`).value.trim();
    if (!motif) {
        alert("Erreur : Un motif est obligatoire en cas de rejet !");
        return;
    }
    const s = signalements.find(item => item.id === id);
    if (s) {
        s.statut = "REJETE";
        s.motifRejet = motif;
        sauvegarder();
        afficherSignalements();
    }
}

function resoudre(id) {
    const commentaire = document.getElementById(`comm-${id}`).value.trim();
    const photoInput = document.getElementById(`photo-${id}`);
    const nomPhoto = photoInput.files.length > 0 ? photoInput.files[0].name : "Aucune photo jointe";

    if (!commentaire) {
        alert("Veuillez ajouter un commentaire de résolution.");
        return;
    }

    const s = signalements.find(item => item.id === id);
    if (s) {
        s.statut = "RESOLU";
        s.commentaireResolution = commentaire;
        s.photoResolution = "Photo : " + nomPhoto;
        sauvegarder();
        afficherSignalements();
    }
}

afficherSignalements();