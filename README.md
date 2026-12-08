# Ligue Rocket League

Site statique (HTML/CSS/JS) + scripts PHP en ligne de commande dans `outils/`.

## Première installation
1. Copie le contenu de ce dossier à la racine de ton dépôt GitHub (garde ton fichier `CNAME`).
2. `cp outils/config.example.php outils/config.php` puis mets ta clé API ballchasing dedans.
3. Modifie `outils/equipes.json` : les vraies équipes de chaque poule, avec les pseudos EXACTS (ceux de Rocket League) de leurs joueurs.
4. Remplace `img/playoff.png` par ton image, et le texte de `index.html`.

## Après chaque série (BO5/BO7)
1. Mets les replays dans `outils/replays/A_Equipe1_vs_Equipe2/` (nomme-les `1.replay`, `2.replay`, ... dans l'ordre).
2. Ajoute la série dans `outils/series.json` :
   `{"poule": "A", "equipe1": "Equipe A1", "equipe2": "Equipe A2", "dossier": "A_Equipe1_vs_Equipe2"}`
3. `php outils/upload.php` puis (quelques minutes plus tard, le temps que ballchasing traite les replays) `php outils/generer.php`
4. `git add . && git commit -m "Maj classement" && git push`

## Tester en local
`php -S localhost:8000` puis ouvre http://localhost:8000 (un double-clic sur le HTML ne marche pas : le navigateur bloque la lecture des JSON).
