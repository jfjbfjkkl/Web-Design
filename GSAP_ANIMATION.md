# 🎬 Animation GSAP ScrollTrigger

## 📋 Vue d'ensemble

Animation scroll avancée avec **GSAP 3.12.5** et **ScrollTrigger** sur la section hero de la page d'accueil.

## ✨ Fonctionnalités

### Animation Implémentée

- **Section épinglée** : La section hero reste fixe pendant 300% de scroll
- **Zoom progressif** : L'arrière-plan zoom avec un effet de profondeur (scale: 4)
- **Parallax** : Le contenu hero zoom légèrement (scale: 1.3)
- **Scrub fluide** : L'animation suit exactement la position du scroll
- **Transform origin dynamique** : Point focal personnalisable
- **Réinitialisable** : Peut être recréée sans doublon

## 🗂️ Fichiers Modifiés

### 1. `/index.html`
```html
<!-- GSAP + ScrollTrigger ajoutés -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="js/gsap-animation.js"></script>
```

**Structure hero modifiée** :
- Ajout de la classe `main-container` sur `.hero`
- Enveloppement du contenu dans `.hero-area`
- Classe `.front-image` sur `.hero-background-shapes`

### 2. `/js/gsap-animation.js` (NOUVEAU)
Fichier d'animation GSAP avec :
- Fonction `createScrollAnimation(focalPointX, focalPointY)`
- Gestion du ScrollTrigger
- Auto-initialisation au chargement
- Protection contre les doublons

### 3. `/css/style.css`
Ajout des styles nécessaires :
```css
.main-container { /* Conteneur principal */ }
.hero-area { /* Zone de contenu animée */ }
.front-image { /* Image de fond animée */ }
```

Propriétés clés :
- `will-change: transform` pour optimisation
- `transform-style: preserve-3d` pour effet 3D
- `perspective: 1000px` pour profondeur

## 🎯 Configuration

### Points Focaux Personnalisés

Par défaut : `focalPointX = 50%`, `focalPointY = 50%` (centre)

Pour modifier :
```javascript
createScrollAnimation(60, 40); // Focus vers le haut-droite
```

### Paramètres ScrollTrigger

Dans `/js/gsap-animation.js` :
```javascript
scrollTrigger: {
    trigger: '.main-container',
    start: 'top top',           // Début de l'animation
    end: '+=300%',              // Durée du scroll (300% de viewport)
    pin: true,                  // Épingler la section
    scrub: true,                // Animation liée au scroll
    markers: false,             // Désactiver les markers de debug
    anticipatePin: 1,           // Prédiction pour fluidité
    invalidateOnRefresh: true   // Recalcul au resize
}
```

## 🔧 Personnalisation

### Modifier la durée du scroll
```javascript
end: '+=400%',  // Plus long
end: '+=200%',  // Plus court
```

### Modifier l'intensité du zoom
```javascript
// Image de fond
scale: 5,  // Zoom plus fort
scale: 3,  // Zoom plus doux

// Contenu hero
scale: 1.5,  // Plus de zoom
scale: 1.1,  // Moins de zoom
```

### Ajouter des animations supplémentaires
```javascript
timeline.to('.hero-title-main', {
    opacity: 0,
    y: -100,
    ease: 'power1.inOut'
}, '<');
```

## 🐛 Debug

### Activer les markers
Dans `gsap-animation.js`, ligne 38 :
```javascript
markers: true  // Affiche les points de déclenchement
```

### Console logs
L'animation affiche :
```
✨ GSAP Scroll Animation initialized
```

Si les éléments sont manquants :
```
GSAP Animation: Elements not found
```

## 📱 Responsive

L'animation est **automatiquement adaptée** :
- Rafraîchissement au resize de la fenêtre
- Recalcul des positions avec `invalidateOnRefresh`
- Debounce de 250ms pour optimisation

## ⚡ Performance

### Optimisations Implémentées

1. **will-change: transform** - Prépare le GPU
2. **transform-style: preserve-3d** - Hardware acceleration
3. **gsap.utils.debounce** - Limite les recalculs
4. **anticipatePin: 1** - Prédiction de scroll fluide

### Désactiver l'animation sur mobile

Ajouter dans `gsap-animation.js` :
```javascript
function initGSAPAnimation() {
    // Désactiver sur mobile
    if (window.innerWidth < 768) {
        console.log('GSAP Animation désactivée sur mobile');
        return;
    }
    
    createScrollAnimation();
}
```

## 🔄 Réinitialisation

L'animation peut être recréée sans recharger la page :
```javascript
createScrollAnimation(30, 70); // Nouveau point focal
```

La fonction `kill()` nettoie automatiquement l'ancienne instance.

## 🚀 Améliorations Futures

### Idées d'extensions

1. **Fade content** : Faire disparaître le texte pendant le zoom
2. **Rotation** : Ajouter une légère rotation 3D
3. **Particles** : Animer des particules en parallaxe
4. **Couleur** : Changer la couleur de fond progressivement
5. **Split text** : Animer les lettres du titre individuellement

### Exemple avec fade du texte
```javascript
timeline.to('.hero-title-main, .hero-subtitle-main, .hero-cta-main', {
    opacity: 0,
    y: -50,
    stagger: 0.1,
    ease: 'power1.inOut'
}, '<');
```

## 📚 Ressources

- [GSAP Documentation](https://greensock.com/docs/)
- [ScrollTrigger Docs](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [GSAP CodePen Examples](https://codepen.io/collection/AEbkkJ)

## ✅ Checklist de Vérification

- [x] GSAP 3.12.5 chargé via CDN
- [x] ScrollTrigger enregistré
- [x] Classes `.main-container`, `.hero-area`, `.front-image` présentes
- [x] CSS avec `will-change` et `transform-style`
- [x] Animation auto-initialisée
- [x] Pas de doublons sur réinitialisation
- [x] Responsive avec refresh au resize
- [x] Performance optimisée
- [x] Pas de markers en production
- [x] Site existant non cassé

---

**🎉 L'animation est maintenant active sur la page d'accueil !**

Scroll pour voir l'effet de zoom progressif et l'effet de profondeur.
