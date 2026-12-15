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
        { nom: "GOD1N 1", logo: "logo/logoGOD1.png", capitaine: "VexusBenj", joueurs: ["VexusBenj", " Neyoh", "Warm"] },
        { nom: "EXALTIA GTR", logo : "logo/logoExaltia.png", capitaine: "trkz", joueurs: ["trkz", "Gropic", "Raiiko"] },
        { nom: "Austral", logo: "logo/logoAustral.png", capitaine: "Kana", joueurs: ["Kana", "wtfaddicted", "razec", "FlyrzZz", "STI_Yannou"] },
        { nom: "K-team", logo: "logo/logoKteam.png", capitaine: "NeKom", joueurs: ["NeKom", "Sogaxi", "Let_me_do_it47"] },
        { nom: "Nitro team", logo: "logo/logoNitroTeam.png", capitaine: "Neyt", joueurs: ["Neyt", "Fly", "Steloos", "LoHic_Geff"] },
        { nom: "Team MRL", logo: "logo/logoMRL.png", capitaine: "SlowzyVx", joueurs: ["SlowzyVx", "Imperial"] }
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
        { nom: "GOD1N 2", logo: "logo/logoGOD1.png", capitaine: "Fdanme", joueurs: ["Fdanme", "Lord", "fr_kempo"] },
        { nom: "Seleciao", capitaine: "Eatex", joueurs: ["Eatex", "hirovega00", "corveeras__","KC_Euclase"] },
        { nom: "LES COPAINGS", logo: "logo/logoLesCopaings.png", capitaine: "Gaétan", joueurs: ["Gaétan", "Rico", "Trozer", "Neezko", "Kylian"] },
        { nom: "Team BSK", logo: "logo/logoBSK.png", capitaine: "flofgi", joueurs: ["flofgi", "gabindeutroa", "redaiz"] },
        { nom: "Nyxora Esport", capitaine: "Joueur 13", joueurs: ["Joueur 13", "Joueur 14", "Joueur 15"] },
        { nom: "Saint Vergeron", capitaine: "Fightfears", joueurs: ["Fightfears", "Hardaxis", "Tempx_909"] }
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
    },
    {
      nom: "C",
      equipes: [
        { nom: "Équipe C1", capitaine: "Joueur 1", joueurs: ["Joueur 1", "Joueur 2", "Joueur 3"] },
        { nom: "Équipe C2", capitaine: "Joueur 4", joueurs: ["Joueur 4", "Joueur 5", "Joueur 6"] },
        { nom: "Équipe C3", capitaine: "Joueur 7", joueurs: ["Joueur 7", "Joueur 8", "Joueur 9"] },
        { nom: "Équipe C4", capitaine: "Joueur 10", joueurs: ["Joueur 10", "Joueur 11", "Joueur 12"] },
        { nom: "Équipe C5", capitaine: "Joueur 13", joueurs: ["Joueur 13", "Joueur 14", "Joueur 15"] },
        { nom: "Équipe C6", capitaine: "Joueur 16", joueurs: ["Joueur 16", "Joueur 17", "Joueur 18"] }
      ],
      matchs: [
        // Exemples : à remplacer par les vrais matchs
        { journee: 1, date: "../01", equipe1: "Équipe C1", equipe2: "Équipe C2", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe C3", equipe2: "Équipe C4", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe C5", equipe2: "Équipe C6", score1: null, score2: null },
        
        { journee: 2, date: "../01", equipe1: "Équipe C1", equipe2: "Équipe C4", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe C2", equipe2: "Équipe C6", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe C3", equipe2: "Équipe C5", score1: null, score2: null },
        
        { journee: 3, date: "../01", equipe1: "Équipe C1", equipe2: "Équipe C6", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe C2", equipe2: "Équipe C3", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe C4", equipe2: "Équipe C5", score1: null, score2: null },
        
        { journee: 4, date: "../01", equipe1: "Équipe C1", equipe2: "Équipe C5", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe C2", equipe2: "Équipe C4", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe C3", equipe2: "Équipe C6", score1: null, score2: null },
        
        { journee: 5, date: "../01", equipe1: "Équipe C1", equipe2: "Équipe C3", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe C2", equipe2: "Équipe C5", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe C4", equipe2: "Équipe C6", score1: null, score2: null }
      ]
    },
    {
      nom: "D",
      equipes: [
        { nom: "Équipe D1", capitaine: "Joueur 1", joueurs: ["Joueur 1", "Joueur 2", "Joueur 3"] },
        { nom: "Équipe D2", capitaine: "Joueur 4", joueurs: ["Joueur 4", "Joueur 5", "Joueur 6"] },
        { nom: "Équipe D3", capitaine: "Joueur 7", joueurs: ["Joueur 7", "Joueur 8", "Joueur 9"] },
        { nom: "Équipe D4", capitaine: "Joueur 10", joueurs: ["Joueur 10", "Joueur 11", "Joueur 12"] },
        { nom: "Équipe D5", capitaine: "Joueur 13", joueurs: ["Joueur 13", "Joueur 14", "Joueur 15"] },
        { nom: "Équipe D6", capitaine: "Joueur 16", joueurs: ["Joueur 16", "Joueur 17", "Joueur 18"] }
      ],
      matchs: [
        // Exemples : à remplacer par les vrais matchs
        { journee: 1, date: "../01", equipe1: "Équipe D1", equipe2: "Équipe D2", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe D3", equipe2: "Équipe D4", score1: null, score2: null },
        { journee: 1, date: "../01", equipe1: "Équipe D5", equipe2: "Équipe D6", score1: null, score2: null },
        
        { journee: 2, date: "../01", equipe1: "Équipe D1", equipe2: "Équipe D4", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe D2", equipe2: "Équipe D6", score1: null, score2: null },
        { journee: 2, date: "../01", equipe1: "Équipe D3", equipe2: "Équipe D5", score1: null, score2: null },
        
        { journee: 3, date: "../01", equipe1: "Équipe D1", equipe2: "Équipe D6", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe D2", equipe2: "Équipe D3", score1: null, score2: null },
        { journee: 3, date: "../01", equipe1: "Équipe D4", equipe2: "Équipe D5", score1: null, score2: null },
      
        { journee: 4, date: "../01", equipe1: "Équipe D1", equipe2: "Équipe D5", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe D2", equipe2: "Équipe D4", score1: null, score2: null },
        { journee: 4, date: "../01", equipe1: "Équipe D3", equipe2: "Équipe D6", score1: null, score2: null },
  
        { journee: 5, date: "../01", equipe1: "Équipe D1", equipe2: "Équipe D3", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe D2", equipe2: "Équipe D5", score1: null, score2: null },
        { journee: 5, date: "../01", equipe1: "Équipe D4", equipe2: "Équipe D6", score1: null, score2: null }
      ]
    }
  ]
};
