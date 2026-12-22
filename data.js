// ============================================================
//  TOUTES LES DONNÉES DE LA LIGUE SONT ICI. Modifie ce fichier, c'est tout.
//
//  - Équipe : nom, capitaine (doit être dans joueurs), joueurs (3 à 5),
//             logo (optionnel) = chemin de l'image, ex. "img/logos/mon-equipe.png"
//  - Match  : equipe1 / equipe2 (noms EXACTEMENT comme dans equipes),
//             score1 / score2 = nombre de games gagnées (ex. 3 et 1),
//             journee = numéro de la semaine, date = texte libre (optionnel)
//  - Match pas encore joué : score1: null, score2: null
//  - Le classement se calcule tout seul à partir des matchs.
// ============================================================

const LIGUE = {
  pointsVictoire: 1, // points gagnés pour une victoire (défaite = 0)

  poules: [
    {
      nom: "A",
      equipes: [
        { nom: "GOD1N 1", logo: "logo/logoGOD1.png", capitaine: "VexusBenj", joueurs: ["VexusBenj", " Neyoh", "Warm_Kast"] },
        { nom: "Team MRL", logo: "logo/logoMRL.png", capitaine: "SlowzyVx", joueurs: ["SlowzyVx", "Imperial", "Charlou"] },
        { nom: "Seleciao", capitaine: "Eatex", joueurs: ["Eatex", "hirovega00", "corveeras__","KC_Euclase"] },
        { nom: "Space Corp", logo: "logo/logoSpaceCorp.png", capitaine: "Neolio_", joueurs: ["Neolio_", "4.z.o.r", "S7KH."] },
        { nom: "K-team", logo: "logo/logoKteam.png", capitaine: "NeKom", joueurs: ["NeKom", "Sogaxi", "Let_me_do_it47","Minatooo"] },
        { nom: "TEAM BNB", logo: "logo/logoBNB.png", capitaine: "TheWoo", joueurs: ["TheWoo", "Trustts", "Bader"] },
        { nom: "Team Ascend", logo: "logo/logoAscend.png", capitaine: "Matimat", joueurs: ["Matimat", "Yama", "Joxalss"] },
        { nom: "Saint Vergeron", capitaine: "Fightfears", joueurs: ["Fightfears", "Hardaxis", "Tempx_909"] }
      ],
      matchs: [
        // Exemples : à remplacer par les vrais matchs
        { journee: 1, date: "../01", equipe1: "Équipe A1", equipe2: "Équipe A2", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe A3", equipe2: "Équipe A4", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe A5", equipe2: "Équipe A6", score1: null, score2: null },
        
        { journee: 2, date: "../01", equipe1: "Équipe A1", equipe2: "Équipe A4", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe A2", equipe2: "Équipe A6", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe A3", equipe2: "Équipe A5", score1: null, score2: null },
        
        { journee: 3, date: "../01", equipe1: "Équipe A1", equipe2: "Équipe A6", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe A2", equipe2: "Équipe A3", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe A4", equipe2: "Équipe A5", score1: null, score2: null },
        
        { journee: 4, date: "../01", equipe1: "Équipe A1", equipe2: "Équipe A5", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe A2", equipe2: "Équipe A4", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe A3", equipe2: "Équipe A6", score1: null, score2: null },
        
        { journee: 5, date: "../01", equipe1: "Équipe A1", equipe2: "Équipe A3", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe A2", equipe2: "Équipe A5", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe A4", equipe2: "Équipe A6", score1: null, score2: null }
      ]
    },
    {
      nom: "B",
      equipes: [
        { nom: "Nitro team", logo: "logo/logoNitroTeam.png", capitaine: "Neyt", joueurs: ["Neyt", "Fly", "Steloos", "LoHic_Geff"] },
        { nom: "Austral", logo: "logo/logoAustral.png", capitaine: "Kana", joueurs: ["Kana", "wtfaddicted", "razec", "FlyrzZz", "STI_Yannou"] },
        { nom: "Team BSK G", logo: "logo/logoBSK.png", capitaine: "flofgi", joueurs: ["flofgi", "gabindeutroa", "redaiz"] },
        { nom: "EXALTIA GTR", logo : "logo/logoExaltia.png", capitaine: "trkz", joueurs: ["trkz", "Gropic", "Raiiko"] },
        { nom: "La Convergence", logo: "logo/logoConvergence.png", capitaine: "Snoko", joueurs: ["Snoko", "Elyxoyt", "axiemm", "Ouzdy"] },
        { nom: "GOD1N 2", logo: "logo/logoGOD1.png", capitaine: "Fdanme", joueurs: ["Fdanme", "Lord", "fr_kempo"] },
        { nom: "LES COPAINGS", logo: "logo/logoLesCopaings.png", capitaine: "Gaétan", joueurs: ["Gaétan", "Rico", "Trozer", "Neezko", "Kylian"] }
      ],
      matchs: [
        // Exemples : à remplacer par les vrais matchs
        { journee: 1, date: "../01", equipe1: "Équipe B1", equipe2: "Équipe B2", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe B3", equipe2: "Équipe B4", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe B5", equipe2: "Équipe B6", score1: null, score2: null },
        
        { journee: 2, date: "../01", equipe1: "Équipe B1", equipe2: "Équipe B4", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe B2", equipe2: "Équipe B6", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe B3", equipe2: "Équipe B5", score1: null, score2: null },
        
        { journee: 3, date: "../01", equipe1: "Équipe B1", equipe2: "Équipe B6", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe B2", equipe2: "Équipe B3", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe B4", equipe2: "Équipe B5", score1: null, score2: null },
        
        { journee: 4, date: "../01", equipe1: "Équipe B1", equipe2: "Équipe B5", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe B2", equipe2: "Équipe B4", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe B3", equipe2: "Équipe B6", score1: null, score2: null },
        
        { journee: 5, date: "../01", equipe1: "Équipe B1", equipe2: "Équipe B3", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe B2", equipe2: "Équipe B5", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe B4", equipe2: "Équipe B6", score1: null, score2: null }
      ]
    }
  ]
};
