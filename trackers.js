// Liens tracker des joueurs : "pseudo": "adresse complète".
// Le pseudo doit être écrit comme dans data.js. Sans entrée ici, pas de lien.
const TRACKERS = {
  "VexusBenj": "https://rocketleague.tracker.network/rocket-league/profile/epic/VexusBenj/overview",
  "trkz": "https://rocketleague.tracker.network/rocket-league/profile/epic/trkz./overview",
  "Gropic": "https://rocketleague.tracker.network/rocket-league/profile/epic/Gropic/overview",
  "Raiiko": "https://rocketleague.tracker.network/rocket-league/profile/epic/EXA_Raiiko/overview",
  "Kana": "https://rocketleague.tracker.network/rocket-league/profile/epic/Kana%E1%BA%A1/overview",
  "wtfaddicted": "https://rocketleague.tracker.network/rocket-league/profile/epic/wtfaddicted/overview",
  "razec": "https://rocketleague.tracker.network/rocket-league/profile/epic/Razec._/overview",
  "FlyrzZz": "https://rocketleague.tracker.network/rocket-league/profile/epic/FlyrzZz/overview",
  "STI_Yannou": "https://rocketleague.tracker.network/rocket-league/profile/epic/STI_Yannou/overview",
  "NeKom": "https://rocketleague.tracker.network/rocket-league/profile/epic/Nekom-/overview",
  "Sogaxi": "https://rocketleague.tracker.network/rocket-league/profile/epic/Sogaxi/overview",
  "Let_me_do_it47": "https://rocketleague.tracker.network/rocket-league/profile/psn/let_me_do_it_47/overview",
  "Neyt": "https://rocketleague.tracker.network/rocket-league/profile/epic/Neyt%20./overview",
  "Fly": "https://rocketleague.tracker.network/rocket-league/profile/epic/A2P_Fly/overview",
  "Steloos": "https://rocketleague.tracker.network/rocket-league/profile/epic/Steloos/overview",
  "LoHic_Geff": "https://rocketleague.tracker.network/rocket-league/profile/epic/LoHic_Geff/overview",
  "Matimat": "https://rocketleague.tracker.network/rocket-league/profile/epic/Matimatrl/overview",
  "Yama": "https://rocketleague.tracker.network/rocket-league/profile/epic/YamaJin./overview",
  "Joxalss": "https://rocketleague.tracker.network/rocket-league/profile/epic/Joxalss/overview",
  "SlowzyVx": "https://rocketleague.tracker.network/rocket-league/profile/epic/SlowzyVx/overview",
  "Imperial": "https://rocketleague.tracker.network/rocket-league/profile/epic/CrOniiKisBack/overview",
  "Charlou": "https://rocketleague.tracker.network/rocket-league/profile/epic/Charlou1506/overview",
  "Snoko": "https://rocketleague.tracker.network/rocket-league/profile/epic/Snoko_79/overview",
  "Elyxoyt": "https://rocketleague.tracker.network/rocket-league/profile/epic/Elyxo%20YT/overview",
  "axiemm": "https://rocketleague.tracker.network/rocket-league/profile/epic/axiemm08/overview",
  "Ouzdy": "https://rocketleague.tracker.network/rocket-league/profile/epic/Ouzdy/overview"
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
