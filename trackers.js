// Liens tracker des joueurs : "pseudo": "adresse complète".
// Le pseudo doit être écrit comme dans data.js. Sans entrée ici, pas de lien.
const TRACKERS = {
  "VexusBenj": "https://rocketleague.tracker.network/rocket-league/profile/epic/VexusBenj/overview",
};

// Renvoie le pseudo, sous forme de lien si le joueur a un tracker.
function nomJoueur(pseudo) {
  const url = TRACKERS[pseudo.trim()];
  if (!url) return pseudo;
  const a = document.createElement("a");
  a.className = "tracker";
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.title = "Voir le tracker de " + pseudo.trim() + " (nouvel onglet)";
  a.textContent = pseudo + " ↗";
  return a;
}
