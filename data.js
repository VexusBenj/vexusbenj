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
  pointsVictoire: 1,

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
        { nom: "Venaath", capitaine: "Noldunnn", joueurs: ["Noldunnn", "Kataa.", "SawnneyL"] },
        { nom: "Saint Vergeron", capitaine: "Fightfears", joueurs: ["Fightfears", "Hardaxis", "Tempx_909"] }
      ],
      matchs: [
        // SEMAINE 1
        { journee: 1, date: "04-10/01", equipe1: "Team MRL", equipe2: "Saint Vergeron", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Seleciao", equipe2: "Venaath", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Space Corp", equipe2: "Team Ascend", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "K-team", equipe2: "TEAM BNB", score1: null, score2: null },

        // SEMAINE 2
        { journee: 2, date: "../01", equipe1: "Saint Vergeron", equipe2: "GOD1N 1", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Team Ascend", equipe2: "Team MRL", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "TEAM BNB", equipe2: "Seleciao", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "K-team", equipe2: "Space Corp", score1: null, score2: null },

        // SEMAINE 3
        { journee: 3, date: "../01", equipe1: "GOD1N 1", equipe2: "Venaath", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Saint Vergeron", equipe2: "Team Ascend", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Team MRL", equipe2: "K-team", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Seleciao", equipe2: "Space Corp", score1: null, score2: null },

        // SEMAINE 4
        { journee: 4, date: "../01", equipe1: "Team Ascend", equipe2: "GOD1N 1", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "TEAM BNB", equipe2: "Venaath", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "K-team", equipe2: "Saint Vergeron", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Seleciao", equipe2: "Team MRL", score1: null, score2: null },

        // SEMAINE 5
        { journee: 5, date: "../01", equipe1: "GOD1N 1", equipe2: "TEAM BNB", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Team Ascend", equipe2: "K-team", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Venaath", equipe2: "Space Corp", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Saint Vergeron", equipe2: "Seleciao", score1: null, score2: null },

        // SEMAINE 6
        { journee: 6, date: "../01", equipe1: "K-team", equipe2: "GOD1N 1", score1: null, score2: null },
        { journee: 6, date: "../01", equipe1: "Space Corp", equipe2: "TEAM BNB", score1: null, score2: null },
        { journee: 6, date: "../01", equipe1: "Seleciao", equipe2: "Team Ascend", score1: null, score2: null },
        { journee: 6, date: "../01", equipe1: "Team MRL", equipe2: "Venaath", score1: null, score2: null },

        // SEMAINE 7
        { journee: 7, date: "../01", equipe1: "GOD1N 1", equipe2: "Space Corp", score1: null, score2: null },
        { journee: 7, date: "../01", equipe1: "K-team", equipe2: "Seleciao", score1: null, score2: null },
        { journee: 7, date: "../01", equipe1: "TEAM BNB", equipe2: "Team MRL", score1: null, score2: null },
        { journee: 7, date: "../01", equipe1: "Venaath", equipe2: "Saint Vergeron", score1: null, score2: null },

        // SEMAINE 8
        { journee: 8, date: "../01", equipe1: "Seleciao", equipe2: "GOD1N 1", score1: null, score2: null },
        { journee: 8, date: "../01", equipe1: "Team MRL", equipe2: "Space Corp", score1: null, score2: null },
        { journee: 8, date: "../01", equipe1: "Saint Vergeron", equipe2: "TEAM BNB", score1: null, score2: null },
        { journee: 8, date: "../01", equipe1: "Venaath", equipe2: "Team Ascend", score1: null, score2: null },

        // SEMAINE 9
        { journee: 9, date: "../01", equipe1: "GOD1N 1", equipe2: "Team MRL", score1: null, score2: null },
        { journee: 9, date: "../01", equipe1: "Space Corp", equipe2: "Saint Vergeron", score1: null, score2: null },
        { journee: 9, date: "../01", equipe1: "K-team", equipe2: "Venaath", score1: null, score2: null },
        { journee: 9, date: "../01", equipe1: "TEAM BNB", equipe2: "Team Ascend", score1: null, score2: null }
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
        { nom: "LES COPAINGS", logo: "logo/logoLesCopaings.png", capitaine: "Gaétan", joueurs: ["Gaétan", "Rico", "Trozer", "Neezko", "Kylian"] },
        { nom: "RLC VESOUL", logo: "logo/logoVesoul.png", capitaine: "Psychose34", joueurs: ["Psychose34", "s0lari0s", "D0XYRL"] }
      ],
      matchs: [
        // SEMAINE 1
        { journee: 1, date: "../01", equipe1: "Nitro team", equipe2: "RLC VESOUL", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Austral", equipe2: "LES COPAINGS", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Team BSK G", equipe2: "GOD1N 2", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "EXALTIA GTR", equipe2: "La Convergence", score1: null, score2: null },

        // SEMAINE 2
        { journee: 2, date: "../01", equipe1: "LES COPAINGS", equipe2: "Nitro team", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "GOD1N 2", equipe2: "RLC VESOUL", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "La Convergence", equipe2: "Austral", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "EXALTIA GTR", equipe2: "Team BSK G", score1: null, score2: null },

        // SEMAINE 3
        { journee: 3, date: "../01", equipe1: "Nitro team", equipe2: "GOD1N 2", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "LES COPAINGS", equipe2: "La Convergence", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "RLC VESOUL", equipe2: "EXALTIA GTR", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Austral", equipe2: "Team BSK G", score1: null, score2: null },

        // SEMAINE 4
        { journee: 4, date: "../01", equipe1: "La Convergence", equipe2: "Nitro team", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "EXALTIA GTR", equipe2: "GOD1N 2", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Team BSK G", equipe2: "LES COPAINGS", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Austral", equipe2: "RLC VESOUL", score1: null, score2: null },

        // SEMAINE 5
        { journee: 5, date: "../01", equipe1: "Nitro team", equipe2: "EXALTIA GTR", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "La Convergence", equipe2: "Team BSK G", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "GOD1N 2", equipe2: "Austral", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "LES COPAINGS", equipe2: "RLC VESOUL", score1: null, score2: null },

        // SEMAINE 6
        { journee: 6, date: "../01", equipe1: "Team BSK G", equipe2: "Nitro team", score1: null, score2: null },
        { journee: 6, date: "../01", equipe1: "Austral", equipe2: "EXALTIA GTR", score1: null, score2: null },
        { journee: 6, date: "../01", equipe1: "RLC VESOUL", equipe2: "La Convergence", score1: null, score2: null },
        { journee: 6, date: "../01", equipe1: "LES COPAINGS", equipe2: "GOD1N 2", score1: null, score2: null },

        // SEMAINE 7
        { journee: 7, date: "../01", equipe1: "Nitro team", equipe2: "Austral", score1: null, score2: null },
        { journee: 7, date: "../01", equipe1: "Team BSK G", equipe2: "RLC VESOUL", score1: null, score2: null },
        { journee: 7, date: "../01", equipe1: "EXALTIA GTR", equipe2: "LES COPAINGS", score1: null, score2: null },
        { journee: 7, date: "../01", equipe1: "La Convergence", equipe2: "GOD1N 2", score1: null, score2: null }
      ]
    }
  ]
};
