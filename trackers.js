// Liens tracker des joueurs : "pseudo": "adresse complète".
// Le pseudo doit être écrit comme dans data.js. Sans entrée ici, pas de lien.
const TRACKERS = {
  "VexusBenj": "https://rocketleague.tracker.network/rocket-league/profile/epic/VexusBenj/overview",
  "trkz": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Gropic": "https://rocketleague.tracker.network/rocket-league/profile/epic/Gropic/overview",
  "Raiiko": "https://rocketleague.tracker.network/rocket-league/profile/epic/EXA_Raiiko/overview",
  "Kana": "https://rocketleague.tracker.network/rocket-league/profile/epic/Kana%E1%BA%A1/overview",
  "wtfaddicted": "https://rocketleague.tracker.network/rocket-league/profile/epic/wtfaddicted/overview",
  "FlyrzZz": "https://rocketleague.tracker.network/rocket-league/profile/epic/FlyrzZz/overview",
  "STI_Yannou": "https://rocketleague.tracker.network/rocket-league/profile/epic/STI_Yannou/overview",
  "NeKom": "https://rocketleague.tracker.network/rocket-league/profile/epic/Razec._/overview",
  "Sogaxi": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Let_me_do_it47": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Neyt": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Fly": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Steloos": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "LoHic_Geff": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Matimat": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Yama": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Joxalss": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "SlowzyVx": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Imperial": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Charlou": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Snoko": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Elyxoyt": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Ouzdy": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview"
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
