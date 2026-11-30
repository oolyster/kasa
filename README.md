# Kasa

Application web de location d'appartements entre particuliers, réalisée dans le cadre de ma formation Intégrateur Web chez OpenClassrooms.

## Fonctionnalités

- Page d'accueil avec la liste des logements
- Page de détail d'un logement, avec carrousel de photos et menus déroulants
- Page « À propos »
- Page 404 pour les adresses et les logements inexistants
- Affichage responsive (mobile et ordinateur)

## Technologies

- React et TypeScript
- React Router
- Sass
- Vite

## Installation

Prérequis : Node.js 20.19 ou plus récent (version 20), ou 22.12 et plus.

```bash
git clone git@github.com:oolyster/kasa.git
cd frontend
npm install
npm start
```

L'application est disponible à l'adresse http://localhost:2201.

## Commandes

| Commande | Action |
|---|---|
| `npm start` | lance le serveur de développement |
| `npm run build` | génère la version de production |
| `npm run preview` | affiche la version de production |
| `npm run lint` | vérifie le code |

## Données

Les logements proviennent du fichier `src/data/logements.json`, en attendant le back-end.