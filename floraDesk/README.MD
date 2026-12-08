# 🌿 FloraDesk – Gestion de pépinière et météo agricole

FloraDesk est une application web développée en JavaScript Vanilla permettant de gérer l'inventaire d'une pépinière et de consulter les conditions météorologiques d'une ville.

## ✨ Fonctionnalités

### 🌱 Gestion des plantes
- Afficher les plantes depuis un fichier JSON.
- Ajouter une nouvelle plante.
- Modifier les informations d'une plante.
- Supprimer une plante avec confirmation.
- Signaler les plantes dont le stock est inférieur ou égal à 5 unités.

### 📊 Tableau de bord
- Nombre total de références.
- Quantité totale des plantes en stock.
- Valeur totale de l'inventaire en DH.

### 🔎 Recherche, filtrage et tri
- Rechercher une plante par son nom commun ou scientifique.
- Filtrer les plantes par catégorie.
- Trier les plantes selon différents critères.

### 🌤️ Météo agricole
- Rechercher une ville.
- Consulter la température.
- Afficher l'humidité et la vitesse du vent.
- Consulter les précipitations.
- Recevoir des conseils d'arrosage selon les conditions météorologiques.

### ✅ Validation
- Vérification des champs avec des expressions régulières (Regex).
- Validation des données avant leur enregistrement.

## 🛠️ Technologies utilisées

- HTML5
- Tailwind CSS
- JavaScript Vanilla (ES6+)
- JSON
- Open-Meteo API
- Git & GitHub

## 📁 Structure du projet

```text
floraDesk/
│
├── index.html
├── plants.json
├── package.json
├── package-lock.json
│
├── css/
│   ├── input.css
│   └── style.css
│
└── js/
    ├── main.js
    ├── plants.js
    ├── dashboard.js
    ├── filters.js
    ├── ui.js
    ├── validation.js
    └── weather.js-