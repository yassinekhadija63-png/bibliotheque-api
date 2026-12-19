boutons.push(l => `<button class="btn btn-sm btn-danger" data-action="delete" data-id="${l.id}">Supprimer</button>`);

tbody.addEventListener('click', async (e) => {
    const bouton = e.target.closest('[data-action="delete"]');
    if (!bouton) return;

    if (!confirm('Voulez-vous vraiment supprimer ce livre ?')) return;

    try {
        const res = await fetch(`${API_URL}/${bouton.dataset.id}`, {
            method: 'DELETE',
            headers: HEADERS,
        });
        const json = await res.json();

        if (res.ok) {
            afficherMessage(json.message);
            chargerLivres();
        } else {
            afficherMessage(json.message || 'Suppression impossible.', 'danger');
        }
    } catch (e) {
        afficherMessage('Erreur réseau : impossible de contacter le serveur.', 'danger');
    }
});