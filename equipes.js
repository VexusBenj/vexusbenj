// Page Équipes : toutes les équipes de data.js, triées par nom, avec logo.

function el(tag, classe, ...enfants) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  e.append(...enfants.filter(x => x !== null && x !== undefined));
  return e;
}

// Initiales affichées si l'équipe n'a pas de logo (ou si l'image est introuvable)
function pastille(nom) {
  const initiales = nom.split(/\s+/).map(m => m[0]).join("").slice(0, 3).toUpperCase();
  return el("div", "logo-vide", initiales);
}

function carteEquipe(equipe, nomPoule) {
  let visuel;
  if (equipe.logo) {
    visuel = el("img", "logo-equipe");
    visuel.src = equipe.logo;
    visuel.alt = "Logo " + equipe.nom;
    visuel.loading = "lazy";
    visuel.addEventListener("error", () => visuel.replaceWith(pastille(equipe.nom)));
  } else {
    visuel = pastille(equipe.nom);
  }

  const joueurs = Array.isArray(equipe.joueurs) ? equipe.joueurs : [];
  const itemsJoueurs = joueurs.length
    ? joueurs.map(joueur => {
        const estCap = joueur === equipe.capitaine;
        return el("li", null,
          nomJoueur(joueur),
          estCap ? el("span", "cap", " CAP") : null
        );
      })
    : [el("li", "vide", "Joueurs non renseignés")];

  const titre = el("a", "lien-poule", equipe.nom);
  titre.href = "poules.html#" + nomPoule;

  // La carte n'est plus un <a> : on ne peut pas imbriquer les liens tracker dedans.
  return el("div", "carte-equipe", visuel,
    el("h3", null, titre),
    el("p", "poule-tag", "Poule " + nomPoule),
    el("ul", "joueurs-equipe", ...itemsJoueurs)
  );
}

const toutes = [];
LIGUE.poules.forEach(p => p.equipes.forEach(e => toutes.push({ equipe: e, poule: p.nom })));
toutes.sort((a, b) => a.equipe.nom.localeCompare(b.equipe.nom));

const liste = document.getElementById("liste");
toutes.forEach(t => liste.append(carteEquipe(t.equipe, t.poule)));
document.getElementById("compteur").textContent =
  toutes.length + " équipes inscrites, toutes poules confondues.";
