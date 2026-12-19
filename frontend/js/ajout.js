const formAjout = document.getElementById('form-ajout');

formAjout.addEventListener('submit', async (e) => {
    e.preventDefault();

    const data = {
        titre: document.getElementById('ajout-titre').value,
        auteur: document.getElementById('ajout-auteur').value,
        prix: document.getElementById('ajout-prix').value,
        quantite: document.getElementById('ajout-quantite').value,
    };

    try {
        const res = await fetch(API_URL, {
            method: 'POST',
            headers: HEADERS,
            body: JSON.stringify(data),
        });
        const json = await res.json();

        if (res.ok) {
            afficherMessage('Livre ajouté avec succès.');
            formAjout.reset();
            chargerLivres();
        } else if (res.status === 422) {
            afficherMessage(Object.values(json.errors).flat().join('<br>'), 'danger');
        } else {
            afficherMessage(json.message || 'Erreur inattendue.', 'danger');
        }
    } catch (e) {
        console.error(e);
        afficherMessage("Impossible de contacter l'API (serveur lancé ? CORS ?).", 'danger');
    }
});