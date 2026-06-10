# Meal Explorer

Application React qui consomme l'API TheMealDB.

## APIs utilisées

- **List all meal categories** : `GET /categories.php`
- **Filter by Category** : `GET /filter.php?c={category}`
- **Search meal by name** : `GET /search.php?s={name}`
- **Lookup meal by ID** : `GET /lookup.php?i={id}`

## Lancer le projet

```bash
npm install
npm start
```

## Structure du projet

```
src/
├── api/
│   └── mealdb.js          # Constantes API + fonctions utilitaires
├── components/
│   ├── CategoryItem.js/.css   # Chip de catégorie
│   ├── MealCard.js/.css       # Carte de plat
│   └── Spinner.js/.css        # Indicateur de chargement
├── hooks/
│   └── useFetch.js        # Hook personnalisé pour les appels API
├── screens/
│   ├── HomeScreen.js/.css     # Ecran principal (catégories + grille)
│   └── DetailScreen.js/.css   # Ecran détail d'un plat
├── App.js                 # Navigation entre écrans
├── index.js               # Point d'entrée
└── index.css              # Styles globaux
```

## Fonctionnalités

- Affichage de toutes les catégories en scroll horizontal
- Filtrage des plats par catégorie au clic
- Recherche de plat par nom (à partir de 2 caractères)
- Détail d'un plat : image, ingrédients avec mesures, instructions numérotées
- Gestion des états de chargement et d'erreur
