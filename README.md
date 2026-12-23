# Streetboard Shit Show

Jeu de combat arcade façon années 80, en 1 contre 1 ou en mode histoire coop. Solo, duo sur le même écran ou duo en ligne.

Le jeu tient dans un seul fichier `index.html`, hébergé avec GitHub Pages.

`archive/` : l'archive du premier event (Lille, avril 2026), avec les shits, la carte, le classement et les riders. Les données sont dans `archive/data.js`.

`admin/` : le backoffice, réservé aux admins. Le repo est public, donc le contenu est chiffré dans `admin/contenu.json` et s'ouvre avec un mot de passe. Pour le modifier : `MDP='...' node admin/chiffrer.mjs contenu.mjs`, avec le contenu en clair gardé hors du repo.
