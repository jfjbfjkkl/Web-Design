# 🎨 Guide de Personnalisation - Design Premium

## 🎯 Changer les couleurs

Toutes les couleurs sont définies dans les variables CSS au début de `/css/style.css` :

```css
:root {
    /* Couleurs de fond */
    --color-bg: #0A0A0A;           /* Modifier pour changer le fond principal */
    --color-bg-elevated: #111111;   /* Fond des sections élevées */
    --color-bg-subtle: #1A1A1A;     /* Fond des cartes */
    
    /* Couleurs de texte */
    --color-text: #FFFFFF;          /* Texte principal */
    --color-text-secondary: #A0A0A0;/* Texte secondaire */
    --color-text-tertiary: #666666; /* Texte tertiaire */
    
    /* Couleurs d'accent */
    --color-primary: #6366F1;       /* Couleur principale (boutons, liens) */
    --color-primary-hover: #4F46E5; /* Hover de la couleur principale */
    --color-accent: #8B5CF6;        /* Couleur d'accent (gradients) */
}
```

### Thèmes suggérés :

#### Thème Bleu Électrique (actuel)
```css
--color-primary: #6366F1;
--color-accent: #8B5CF6;
```

#### Thème Cyan Moderne
```css
--color-primary: #06B6D4;
--color-primary-hover: #0891B2;
--color-accent: #14B8A6;
```

#### Thème Rose Premium
```css
--color-primary: #EC4899;
--color-primary-hover: #DB2777;
--color-accent: #F472B6;
```

#### Thème Vert Émeraude
```css
--color-primary: #10B981;
--color-primary-hover: #059669;
--color-accent: #34D399;
```

---

## ✏️ Modifier les textes

### Hero Section (`/index.html` lignes 46-88)

```html
<!-- Badge -->
<span>Excellence digitale</span>  <!-- Modifier ici -->

<!-- Titre principal -->
<h1 class="hero-title">
    Sites web qui<br/>
    <span class="gradient-text">transforment</span>  <!-- Modifier ici -->
</h1>

<!-- Description -->
<p class="hero-description">
    Nous concevons des expériences digitales premium<br/>
    qui convertissent vos visiteurs en clients  <!-- Modifier ici -->
</p>
```

### Statistiques (`/index.html` lignes 74-86)

```html
<div class="stat-value">150+</div>  <!-- Changer le nombre -->
<div class="stat-label">Projets livrés</div>  <!-- Changer le texte -->
```

---

## 🎬 Ajuster les animations

### Vitesse des animations

Dans `/js/gsap-animation.js` :

```javascript
// Animation plus rapide
duration: 0.5  // Au lieu de 0.8

// Animation plus lente
duration: 1.2  // Au lieu de 0.8
```

### Délais entre animations

```javascript
delay: 0.2  // Augmenter pour plus d'espacement
```

### Désactiver certaines animations

Commentez les lignes dans `/js/gsap-animation.js` :

```javascript
// Désactiver l'animation des orbes
/*
gsap.to('.orb-1', {
    x: 50,
    y: -50,
    duration: 8,
    ease: 'sine.inOut',
    yoyo: true,
    repeat: -1
});
*/
```

---

## 🖼️ Ajouter des images réelles au Portfolio

Actuellement, le portfolio utilise des gradients. Pour ajouter des images :

1. **Placez vos images** dans un dossier `/images/portfolio/`

2. **Modifiez** `/index.html` (section Portfolio) :

```html
<!-- AVANT (gradient) -->
<div class="portfolio-gradient" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);"></div>

<!-- APRÈS (image) -->
<img src="images/portfolio/projet1.jpg" alt="Projet 1" style="width: 100%; height: 100%; object-fit: cover;">
```

3. **Optimisez vos images** :
   - Format : WebP ou JPG
   - Dimensions : 800x600px minimum
   - Poids : < 200KB par image

---

## 📱 Ajuster le responsive

### Changer les breakpoints

Dans `/css/style.css` (section Responsive) :

```css
/* Desktop large */
@media (max-width: 1440px) { }

/* Desktop */
@media (max-width: 1024px) { }

/* Tablet */
@media (max-width: 768px) { }

/* Mobile */
@media (max-width: 480px) { }
```

### Modifier les espacements mobiles

```css
@media (max-width: 768px) {
    :root {
        --section-padding: 60px;  /* Augmenter/diminuer l'espacement */
    }
}
```

---

## 🎨 Personnaliser les boutons

### Style des boutons (`/css/style.css`)

```css
.btn-primary {
    padding: 16px 32px;        /* Taille du bouton */
    font-size: 16px;           /* Taille du texte */
    border-radius: 12px;       /* Arrondi des coins */
    box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);  /* Ombre */
}
```

### Ajouter un nouveau style de bouton

```css
.btn-outline {
    background: transparent;
    border: 2px solid var(--color-primary);
    color: var(--color-primary);
}

.btn-outline:hover {
    background: var(--color-primary);
    color: var(--color-text);
}
```

---

## 🔤 Changer la police

### Utiliser une autre police Google Fonts

1. **Dans** `/index.html` (ligne 9) :

```html
<!-- AVANT -->
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">

<!-- APRÈS (exemple avec Poppins) -->
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
```

2. **Dans** `/css/style.css` :

```css
:root {
    --font-sans: 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

### Polices recommandées pour un design premium :
- **Inter** (actuel) - Moderne et lisible
- **Poppins** - Géométrique et friendly
- **Work Sans** - Clean et professionnel
- **DM Sans** - Élégant et moderne
- **Space Grotesk** - Unique et tech

---

## ⚡ Optimiser les performances

### 1. Réduire les animations sur mobile

```javascript
// Dans /js/gsap-animation.js
if (window.innerWidth > 768) {
    // Animations lourdes uniquement sur desktop
    animateComplexEffects();
}
```

### 2. Lazy loading des images

```html
<img src="image.jpg" loading="lazy" alt="Description">
```

### 3. Précharger les ressources critiques

```html
<link rel="preload" href="css/style.css" as="style">
<link rel="preload" href="js/main.js" as="script">
```

---

## 🎭 Ajouter des sections

### Template pour une nouvelle section

```html
<section class="ma-section">
    <div class="container">
        <div class="section-header">
            <span class="section-label">Label</span>
            <h2 class="section-title">Mon Titre</h2>
        </div>
        
        <div class="ma-grille">
            <!-- Contenu ici -->
        </div>
    </div>
</section>
```

### CSS correspondant

```css
.ma-section {
    padding: var(--section-padding) 0;
}

.ma-grille {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 32px;
}
```

---

## 🐛 Déboguer

### Activer les markers GSAP

```javascript
// Dans /js/gsap-animation.js
scrollTrigger: {
    trigger: '.element',
    markers: true,  // Active les marqueurs visuels
}
```

### Console logs utiles

```javascript
console.log('Animation initialisée');
console.log('Élément trouvé:', document.querySelector('.mon-element'));
```

---

## 📊 Tester les performances

### Lighthouse (Chrome DevTools)
1. Ouvrir Chrome DevTools (F12)
2. Aller dans l'onglet "Lighthouse"
3. Cocher "Performance", "Accessibility", "Best Practices", "SEO"
4. Cliquer "Generate report"

### Objectifs à atteindre :
- **Performance** : > 90
- **Accessibility** : > 95
- **Best Practices** : > 90
- **SEO** : > 90

---

## 🚀 Déploiement

### Options recommandées :
1. **Vercel** - Gratuit, très rapide, CDN global
2. **Netlify** - Gratuit, CI/CD intégré
3. **GitHub Pages** - Gratuit, simple
4. **Cloudflare Pages** - Gratuit, ultra rapide

### Commandes de base :

```bash
# Vercel
npm i -g vercel
vercel

# Netlify
npm i -g netlify-cli
netlify deploy

# GitHub Pages
git push origin main
```

---

## 💡 Astuces Pro

### 1. Toujours tester sur différents navigateurs
- Chrome
- Firefox
- Safari
- Edge

### 2. Utiliser les DevTools pour le responsive
- Cmd/Ctrl + Shift + M pour le mode responsive
- Tester sur iPhone, iPad, Android

### 3. Optimiser les images avant de les uploader
- Utiliser TinyPNG ou Squoosh
- Format WebP pour le web
- Dimensions adaptées

### 4. Garder le code propre
- Commenter les sections importantes
- Supprimer le code mort
- Utiliser des noms de variables clairs

---

## 📞 Support

Pour toute question ou problème :
1. Vérifier la console du navigateur (F12)
2. Consulter la documentation GSAP : https://greensock.com/docs/
3. Tester dans un navigateur différent

---

**Bon développement ! 🚀**
