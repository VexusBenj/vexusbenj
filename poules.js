// Affichage de la page Poules. Les données viennent de data.js.

function el(tag, classe, ...enfants) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  e.append(...enfants.filter(x => x !== null && x !== undefined));
  return e;
}

function calculerClassement(poule) {
  const lignes = {};
  poule.equipes.forEach(e => {
    lignes[e.nom] = { nom: e.nom, j: 0, v: 0, d: 0, pour: 0, contre: 0, pts: 0 };
  });

  poule.matchs.forEach(m => {
    if (m.score1 == null || m.score2 == null) return; // pas encore joué
    const a = lignes[m.equipe1];
    const b = lignes[m.equipe2];
    if (!a || !b) {
      console.warn("Match ignoré, équipe inconnue :", m.equipe1, "/", m.equipe2);
      return;
    }
    a.j++; b.j++;
    a.pour += m.score1; a.contre += m.score2;
    b.pour += m.score2; b.contre += m.score1;
    if (m.score1 > m.score2) { a.v++; b.d++; a.pts += LIGUE.pointsVictoire; }
    else if (m.score2 > m.score1) { b.v++; a.d++; b.pts += LIGUE.pointsVictoire; }
  });

  return Object.values(lignes).sort((x, y) =>
    y.pts - x.pts ||
    (y.pour - y.contre) - (x.pour - x.contre) ||
    y.pour - x.pour ||
    x.nom.localeCompare(y.nom)
  );
}

function afficherClassement(poule) {
  const entetes = ["#", "Équipe", "J", "V", "D", "Games +", "Games −", "Diff", "Pts"];
  const thead = el("thead", null, el("tr", null, ...entetes.map(t => el("th", null, t))));
  const tbody = el("tbody");

  calculerClassement(poule).forEach((l, i) => {
    const diff = l.pour - l.contre;
    const tr = el("tr", null,
      el("td", null, String(i + 1)),
      el("td", null, l.nom),
      el("td", null, String(l.j)),
      el("td", null, String(l.v)),
      el("td", null, String(l.d)),
      el("td", null, String(l.pour)),
      el("td", null, String(l.contre)),
      el("td", null, (diff > 0 ? "+" : "") + diff),
      el("td", "pts", String(l.pts))
    );
    tbody.append(tr);
  });

  return el("div", null,
    el("div", "tableau-wrap", el("table", null, thead, tbody)),
    el("p", "legende", "Les 4 premières équipes sont repérées en orange (barre à gauche). Départage : points, puis différence de games, puis games gagnées.")
  );
}

function afficherMatchs(poule) {
  if (poule.matchs.length === 0) {
    return el("p", "vide", "Aucun match programmé pour le moment.");
  }
  const parJournee = {};
  poule.matchs.forEach(m => (parJournee[m.journee] = parJournee[m.journee] || []).push(m));

  const conteneur = el("div");
  Object.keys(parJournee).sort((a, b) => a - b).forEach(j => {
    const bloc = el("div", "journee", el("h3", null, "Journée " + j));
    parJournee[j].forEach(m => {
      const joue = m.score1 != null && m.score2 != null;
      const g1 = joue && m.score1 > m.score2;
      const g2 = joue && m.score2 > m.score1;
      const centre = joue
        ? el("div", "score", m.score1 + " – " + m.score2)
        : el("div", "score aVenir", "À jouer");
      if (m.date) centre.append(el("small", null, m.date));
      bloc.append(el("div", "match",
        el("div", "eq1" + (g1 ? " gagnant" : ""), m.equipe1),
        centre,
        el("div", "eq2" + (g2 ? " gagnant" : ""), m.equipe2)
      ));
    });
    conteneur.append(bloc);
  });
  return conteneur;
}

function afficherEquipes(poule) {
  const grille = el("div", "equipes");
  poule.equipes.forEach(e => {
    const liste = el("ul");
    e.joueurs.forEach(nom => {
      const li = el("li", null, nomJoueur(nom));
      if (nom === e.capitaine) li.append(el("span", "cap", "capitaine"));
      liste.append(li);
    });
    grille.append(el("div", "equipe", el("h3", null, e.nom), liste));
  });
  return grille;
}

function afficherPoule(nom) {
  const poule = LIGUE.poules.find(p => p.nom === nom) || LIGUE.poules[0];

  document.querySelectorAll("#onglets button").forEach(b => {
    b.setAttribute("aria-selected", String(b.dataset.poule === poule.nom));
  });

  const zone = document.getElementById("poule");
  zone.replaceChildren(
    el("h2", null, "Classement – Poule " + poule.nom),
    afficherClassement(poule),
    el("h2", null, "Matchs"),
    afficherMatchs(poule),
    el("h2", null, "Équipes et joueurs"),
    afficherEquipes(poule)
  );
}

// Onglets A / B / C / D
const onglets = document.getElementById("onglets");
LIGUE.poules.forEach(p => {
  const bouton = el("button", null, "Poule " + p.nom);
  bouton.type = "button";
  bouton.setAttribute("role", "tab");
  bouton.dataset.poule = p.nom;
  bouton.addEventListener("click", () => {
    location.hash = p.nom; // permet de partager le lien d'une poule précise
  });
  onglets.append(bouton);
});

function depuisLeHash() {
  afficherPoule(location.hash.replace("#", ""));
}
window.addEventListener("hashchange", depuisLeHash);
depuisLeHash();
