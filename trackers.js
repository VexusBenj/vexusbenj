// Liens tracker des joueurs : "pseudo": "adresse complète".
// Le pseudo doit être écrit comme dans data.js. Sans entrée ici, pas de lien.
const TRACKERS = {
  "VexusBenj": "https://rocketleague.tracker.network/rocket-league/profile/epic/VexusBenj/overview",
  "Neyoh": "https://rocketleague.tracker.network/rocket-league/profile/epic/neyoh/overview",
  "Warm_Kast": "https://rocketleague.tracker.network/rocket-league/profile/epic/Warm_Kast/overview",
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
  "Ouzdy": "https://rocketleague.tracker.network/rocket-league/profile/epic/Ouzdy/overview",
  "Fdanme": "https://rocketleague.tracker.network/rocket-league/profile/epic/FdAnme/overview",
  "Lord": "https://rocketleague.tracker.network/rocket-league/profile/epic/Roshidere_lover/overview",
  "fr_kempo": "https://rocketleague.tracker.network/rocket-league/profile/epic/fr_Kempo/overview",
  "Eatex": "https://rocketleague.tracker.network/rocket-league/profile/epic/Eatex_/overview",
  "hirovega00": "https://rocketleague.tracker.network/rocket-league/profile/epic/fusée%20ya%20mboka/overview",
  "corveeras__": "https://rocketleague.tracker.network/rocket-league/profile/epic/iCorveeRAS/overview",
  "KC_Euclase": "https://rocketleague.tracker.network/rocket-league/profile/epic/KC_Euclase/overview",
  "Gaétan": "https://rocketleague.tracker.network/rocket-league/profile/epic/BL%20Gaé/overview",
  "Rico": "https://rocketleague.tracker.network/rocket-league/profile/epic/Rico_cmoi/overview",
  "Trozer": "https://rocketleague.tracker.network/rocket-league/profile/epic/FlakyCheetah543/overview",
  "Neezko": "https://rocketleague.tracker.network/rocket-league/profile/epic/Neezko/overview",
  "Kylian": "https://rocketleague.tracker.network/rocket-league/profile/epic/kylian1013/overview",
  "flofgi": "https://rocketleague.tracker.network/rocket-league/profile/epic/flofgi/overview",
  "gabindeutroa": "https://rocketleague.tracker.network/rocket-league/profile/epic/Prout%20Sanglant/overview",
  "redaiz": "https://rocketleague.tracker.network/rocket-league/profile/epic/RedaiZ_-/overview",
  "Fightfears": "https://rocketleague.tracker.network/rocket-league/profile/epic/Fightfears/overview",
  "Hardaxis": "https://rocketleague.tracker.network/rocket-league/profile/epic/Hardaxis/overview",
  "Tempx_909": "https://rocketleague.tracker.network/rocket-league/profile/psn/Tempx_909/overview",
  "TheWoo": "https://rocketleague.tracker.network/rocket-league/profile/epic/TheWoo9/overview",
  "Trustts": "https://rocketleague.tracker.network/rocket-league/profile/epic/Trustts/overview",
  "Bader": "https://rocketleague.tracker.network/rocket-league/profile/epic/Bader_690/overview",
  "Neolio_": "https://rocketleague.tracker.network/rocket-league/profile/epic/Neolio_/overview",
  "4.z.o.r": "https://rocketleague.tracker.network/rocket-league/profile/epic/4.Z.O.R/overview",
  "S7KH.": "https://rocketleague.tracker.network/rocket-league/profile/epic/S7KH./overview",
  "Minatooo" : "https://rocketleague.tracker.network/rocket-league/profile/psn/neyckox_minato/overview",
  "Noldunnn": "https://rocketleague.tracker.network/rocket-league/profile/epic/Noldunnn/overview",
  "Kataa.": "https://rocketleague.tracker.network/rocket-league/profile/epic/VTH%20Kataa./overview",
  "SawnneyL" : "https://rocketleague.tracker.network/rocket-league/profile/epic/SawnnneyL/overview"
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
