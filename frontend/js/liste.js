const API_URL = 'http://127.0.0.1:8000/api/livres';
const HEADERS = { 'Content-Type': 'application/json', 'Accept': 'application/json' };

const tbody = document.getElementById('livres-body');
const messages = document.getElementById('messages');
let livres = [];
const boutons = [];   // chaque fonctionnalité y ajoute ses boutons d'action

function afficherMessage(texte, type = 'success') {
    messages.innerHTML = `<div class="alert alert-${type}" role="alert">${texte}</div>`;
    setTimeout(() => (messages.innerHTML = ''), 5000);
}

function echapper(texte) {
    const div = document.createElement('div');
    div.textContent = texte;
    return div.innerHTML;
}

async function chargerLivres() {
    try {
        const res = await fetch(API_URL, { headers: HEADERS });
        const json = await res.json();
        livres = json.data;
        afficherLivres();
    } catch (e) {
        afficherMessage("Impossible de contacter l'API (serveur lancé ? CORS ?).", 'danger');
    }
}

function afficherLivres() {
    if (livres.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="text-center">Aucun livre</td></tr>';
        return;
    }
    tbody.innerHTML = livres.map(l => `
    <tr>
      <td>${l.id}</td>
      <td>${echapper(l.titre)}</td>
      <td>${echapper(l.auteur)}</td>
      <td>${Number(l.prix).toFixed(2)}</td>
      <td>${l.quantite}</td>
      <td>${boutons.map(b => b(l)).join(' ')}</td>
    </tr>`).join('');
}

chargerLivres();