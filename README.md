# Test Technique - Format Publicitaire Interstitiel

## 📋 Présentation

Projet réalisé dans le cadre d'un test technique pour **AdContent**. Il s'agit d'un format publicitaire interstitiel plein écran, responsive et animé, développé en HTML5, CSS3 et JavaScript avec la librairie GSAP pour les animations.

### Installation

Aucune installation requise ! Le projet fonctionne directement dans un navigateur.
Démarrez l'experiance en lancant index.html.

```bash
Clic droit sur index.html → "Open with Live Server"
```

## 🎯 Objectifs du projet

- Créer un format publicitaire interstitiel responsive
- Implémenter des animations fluides et professionnelles
- Permettre une configuration dynamique (background, nom de ville)
- Assurer une compatibilité multi-devices (mobile, tablette, desktop)

## 🚀 Fonctionnalités

### ✨ Animations GSAP
- **Animation séquentielle** des personnages avec effet de rebond
- **Animation des textes** avec rotation et échelle
- **Boucle automatique** entre différents éléments textuels
- **Interactions CTA** : effets hover et click
- **Apparition progressive** de tous les éléments (mention légale, dégradé)

### ⚙️ Configuration dynamique
- **Background personnalisable** via paramètres URL :
  - `?custom_bg=image` : utilise une image de fond
  - `?custom_bg=hexa` : utilise une couleur unie hexadécimale

- **Nom de ville dynamique** : `?store_name=Paris`
- Configuration par défaut définie dans `custom.json`

### 📱 Responsive Design
- **Mobile** (320px - 480px) : layout vertical optimisé
- **Tablette** (481px - 1024px) : adaptation des tailles
- **Desktop** (1025px+) : layout horizontal
- **Mode paysage mobile** : gestion spécifique

## 📁 Structure du projet

```
Test_Technique_AdContent_Dev/
│
├── interstitiel/
│   ├── assets/
│   │   └── offer/              # Assets graphiques de la campagne
│   │       ├── bg.jpg           # Image de fond
│   │       ├── cta.png          # Bouton call-to-action
│   │       ├── perso_1-3.png    # Personnages
│   │       ├── t1-5.png         # Textes promotionnels
│   │       └── ...
│   │
│   ├── css/
│   │   └── app.css              # Styles principaux + responsive
│   │
│   ├── js/
│   │   ├── anim.js              # Animations GSAP
│   │   └── gsap/
│   │       └── gsap.min.js      # Librairie GSAP
│   │
│   ├── config.js                # Configuration dynamique
│   ├── custom.json              # Données de configuration
│   ├── index.html               # Page de démonstration
│   └── Interstitiel.html        # Page de menu / séléction du format
│
├── maquettes/                   # Maquettes de référence
├── Test_technique.pdf           # Énoncé du test
└── README.md
```

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Styles, animations CSS natives et responsive design
- **JavaScript (ES6+)** : Logique applicative orientée objet
- **GSAP 3.x** : Animations avancées et timeline
- **URLSearchParams API** : Gestion des paramètres dynamiques


### Accès

- **Format principal** : `dex.html`
- **Page de démo** : `http://localhost:8000/demo.html`http://localhost:8000/in

### Paramètres URL

```
# Background avec image
index.html?custom_bg=image

# Background avec couleur
index.html?custom_bg=hexa

# Nom de ville personnalisé
index.html?store_name=Paris

# Combinaison de paramètres
index.html?custom_bg=image&store_name=Lyon
```

## 🎨 Détails techniques

### Architecture JavaScript

**`config.js`** - Gestion de la configuration
- Chargement asynchrone de `custom.json`
- Application des paramètres URL
- Configuration du background et du nom de ville

**`anim.js`** - Gestion des animations
- Timeline GSAP principale avec séquencement
- Boucle infinie pour l'alternance de textes
- Interactions utilisateur sur le CTA

### Animations GSAP

```javascript
// Timeline séquentielle
timeline
  .fromTo('.character-1', {...}, 0.2)  // Personnage 1
  .fromTo('.text-1', {...}, 0.8)       // Texte 1
  .fromTo('.cta-button', {...}, 2.0)   // CTA

// Boucle infinie
gsap.timeline({ repeat: -1 })
  .to(text3, { opacity: 0 })
  .to(text4_5_container, { opacity: 1 })
```

### Points d'attention

- **Délai d'initialisation** : 100ms pour assurer l'application de la config
- **Fallback** : Valeurs par défaut si `custom.json` échoue
- **Performance** : Utilisation de `transform` et `opacity` pour animations GPU
- **Accessibilité** : Structure HTML sémantique

## 📱 Tests de compatibilité

Le format a été testé sur :
- ✅ Chrome / Edge (dernières versions)
- ✅ Firefox (dernières versions)
- ✅ Safari Desktop & Mobile
- ✅ Appareils mobiles iOS & Android

## 🎯 Livrables

- ✅ Format publicitaire interstitiel responsive
- ✅ Animations GSAP fluides et professionnelles
- ✅ Configuration dynamique fonctionnelle
- ✅ Code propre, commenté et structuré
- ✅ Page de démonstration interactive
- ✅ Documentation complète

