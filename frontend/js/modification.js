const modal = new bootstrap.Modal(document.getElementById('modal-modification'));
const formModif = document.getElementById('form-modification');
const erreursModif = document.getElementById('erreurs-modif');

// bouton "Modifier" ajouté à chaque ligne du tableau
boutons.push(l => `<button class="btn btn-sm btn-warning" data-action="edit" data-id="${l.id}">Modifier</button>`);

// clic sur "Modifier" : remplir la fenêtre avec le livre choisi
tbody.addEventListener('click', (e) => {
    const bouton = e.target.closest('[data-action="edit"]');
    if (!bouton) return;

    const livre = livres.find(l => l.id == bouton.dataset.id);
    document.getElementById('modif-id').value = livre.id;
    document.getElementById('modif-titre').value = livre.titre;
    document.getElementById('modif-auteur').value = livre.auteur;
    document.getElementById('modif-prix').value = livre.prix;
    document.getElementById('modif-quantite').value = livre.quantite;
    erreursModif.innerHTML = '';
    modal.show();
});

// envoi de la modification complète (PUT)
formModif.addEventListener('submit', async (e) => {
    e.preventDefault();

    const id = document.getElementById('modif-id').value;
    const data = {
        titre: document.getElementById('modif-titre').value,
        auteur: document.getElementById('modif-auteur').value,
        prix: document.getElementById('modif-prix').value,
        quantite: document.getElementById('modif-quantite').value,
    };

    try {
        const res = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: HEADERS,
            body: JSON.stringify(data),
        });
        const json = await res.json();

        if (res.ok) {
            modal.hide();
            afficherMessage('Livre modifié avec succès.');
            chargerLivres();
        } else if (res.status === 422) {
            erreursModif.innerHTML = `<div class="alert alert-danger">${Object.values(json.errors).flat().join('<br>')}</div>`;
        } else {
            erreursModif.innerHTML = `<div class="alert alert-danger">${json.message || 'Erreur inattendue.'}</div>`;
        }
    } catch (e) {
        erreursModif.innerHTML = '<div class="alert alert-danger">Erreur réseau.</div>';
    }
});