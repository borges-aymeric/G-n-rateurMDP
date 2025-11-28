# 🔐 Générateur de Mots de Passe

Un générateur de mots de passe sécurisé et personnalisable, développé en HTML, CSS et JavaScript vanilla. Interface moderne et intuitive pour créer des mots de passe robustes en quelques clics.

## ✨ Fonctionnalités

- **Personnalisation complète** : Configurez la longueur de votre mot de passe (4 à 20 caractères)
- **Options de caractères** :
  - Majuscules (A-Z)
  - Minuscules (a-z)
  - Chiffres (0-9)
  - Symboles (!@#$%^&*(){}[]=<>/,.)
- **Indicateur de force** : Visualisation en temps réel de la robustesse de votre mot de passe (Faible/Moyen/Fort)
- **Copie rapide** : Bouton pour copier instantanément le mot de passe dans le presse-papier
- **Interface responsive** : Design moderne avec thème sombre, adapté à tous les écrans
- **Aucune dépendance externe** : Fonctionne uniquement avec du JavaScript vanilla

## 🚀 Installation

1. Clonez ce dépôt :
```bash
git clone https://github.com/votre-username/GénérateurMDP.git
```

2. Ouvrez le fichier `index.html` dans votre navigateur web

C'est tout ! Aucune installation de dépendances ou compilation nécessaire.

## 💻 Technologies Utilisées

- **HTML5** : Structure de la page
- **CSS3** : Styling moderne avec thème sombre
- **JavaScript (ES6+)** : Logique de génération de mots de passe
- **Font Awesome** : Icônes pour l'interface utilisateur
- **Google Fonts (Poppins)** : Police de caractères moderne

## 📁 Structure du Projet

```
GénérateurMDP/
│
├── index.html      # Structure HTML principale
├── style.css       # Styles CSS
├── script.js       # Logique JavaScript
└── README.md       # Documentation du projet
```

## 🎯 Utilisation

1. Ouvrez `index.html` dans votre navigateur
2. Configurez vos préférences :
   - Choisissez la longueur souhaitée (4-20 caractères)
   - Cochez les types de caractères à inclure
3. Cliquez sur "Générer le mot de passe"
4. Utilisez le bouton de copie (📋) pour copier le mot de passe dans votre presse-papier
5. Consultez l'indicateur de force pour évaluer la robustesse de votre mot de passe

## 🔒 Sécurité

L'algorithme de génération utilise la fonction `Math.random()` du navigateur pour créer des mots de passe aléatoires et sécurisés. Chaque caractère est sélectionné de manière indépendante selon les critères que vous avez définis.

## 🎨 Interface

- **Thème sombre** : Réduction de la fatigue visuelle
- **Animations fluides** : Transitions douces pour une expérience utilisateur agréable
- **Indicateur visuel** : Barre de progression colorée pour la force du mot de passe
  - 🔴 Rouge : Faible
  - 🟡 Jaune : Moyen
  - 🟢 Vert : Fort

## 📝 Notes

- Les mots de passe sont générés localement dans votre navigateur
- Aucune donnée n'est envoyée à des serveurs externes
- Compatible avec tous les navigateurs modernes

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à :
- Signaler des bugs
- Proposer de nouvelles fonctionnalités
- Soumettre des pull requests

## 👤 Auteur

**Aymeric Borges**

- GitHub: [@borges-aymeric](https://github.com/borges-aymeric)

## 📄 Licence

Ce projet est libre d'utilisation.

---


