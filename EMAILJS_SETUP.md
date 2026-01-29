# Configuration EmailJS pour le Formulaire de Contact

## 📧 Guide de Configuration

### Étape 1 : Créer un compte EmailJS

1. Allez sur [https://www.emailjs.com](https://www.emailjs.com)
2. Créez un compte gratuit (permet 200 emails/mois)
3. Confirmez votre email

### Étape 2 : Créer un Service Email

1. Dans le dashboard EmailJS, allez dans **Email Services**
2. Cliquez sur **Add New Service**
3. Choisissez votre fournisseur d'email (Gmail recommandé)
4. Connectez votre compte **webdisagn28@gmail.com**
5. Notez le **Service ID** (ex: `service_abc123`)

### Étape 3 : Créer un Template d'Email

1. Allez dans **Email Templates**
2. Cliquez sur **Create New Template**
3. Utilisez ce template :

**Objet de l'email :**
```
Nouvelle demande de devis - {{from_name}}
```

**Contenu de l'email :**
```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #1E90FF 0%, #667eea 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }
        .field { margin-bottom: 20px; padding: 15px; background: white; border-radius: 8px; border-left: 4px solid #1E90FF; }
        .field-label { font-weight: bold; color: #1E90FF; margin-bottom: 5px; }
        .field-value { color: #333; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 12px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>✨ Nouvelle Demande de Devis</h1>
        </div>
        <div class="content">
            <div class="field">
                <div class="field-label">👤 Nom complet</div>
                <div class="field-value">{{from_name}}</div>
            </div>
            
            <div class="field">
                <div class="field-label">📧 Email</div>
                <div class="field-value">{{from_email}}</div>
            </div>
            
            <div class="field">
                <div class="field-label">📞 Téléphone</div>
                <div class="field-value">{{phone}}</div>
            </div>
            
            <div class="field">
                <div class="field-label">🏢 Entreprise</div>
                <div class="field-value">{{company}}</div>
            </div>
            
            <div class="field">
                <div class="field-label">🎯 Type de projet</div>
                <div class="field-value">{{service_type}}</div>
            </div>
            
            <div class="field">
                <div class="field-label">💰 Budget estimé</div>
                <div class="field-value">{{budget}}</div>
            </div>
            
            <div class="field">
                <div class="field-label">💬 Message</div>
                <div class="field-value">{{message}}</div>
            </div>
        </div>
        <div class="footer">
            <p>Email reçu via le formulaire de contact de Web Design</p>
            <p>Pour répondre, utilisez : {{reply_to}}</p>
        </div>
    </div>
</body>
</html>
```

4. Notez le **Template ID** (ex: `template_xyz789`)

### Étape 4 : Obtenir la Clé Publique

1. Allez dans **Account** > **General**
2. Copiez votre **Public Key** (ex: `abcXYZ123-456def`)

### Étape 5 : Configurer le Site Web

Ouvrez ces 2 fichiers et remplacez les valeurs :

#### 1. `/contact.html` (ligne 13-17)
```javascript
emailjs.init({
    publicKey: "VOTRE_CLE_PUBLIQUE_ICI",
});
```

#### 2. `/js/contact.js` (lignes 6-8)
```javascript
const EMAILJS_SERVICE_ID = 'VOTRE_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'VOTRE_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = 'VOTRE_CLE_PUBLIQUE';
```

### Étape 6 : Tester

1. Ouvrez `contact.html` dans votre navigateur
2. Remplissez le formulaire
3. Cliquez sur "Envoyer ma demande"
4. Vérifiez votre boîte mail **webdisagn28@gmail.com**

## ✨ Fonctionnalités Implémentées

✅ Validation des champs obligatoires
✅ Animation de chargement pendant l'envoi
✅ Désactivation du bouton pendant le traitement
✅ Animation de succès élégante
✅ Notification en cas d'erreur
✅ Reset automatique du formulaire
✅ Design premium et responsive
✅ Messages d'erreur clairs

## 🎨 Personnalisation

### Modifier l'email destinataire

Dans `/js/contact.js`, ligne 70 :
```javascript
to_email: 'votre-email@exemple.com',
```

### Modifier les animations

Éditez `/css/contact.css` pour personnaliser :
- Couleurs des notifications
- Durée des animations
- Style du loader
- Effet de succès

## 🔧 Dépannage

**Problème : "EmailJS is not defined"**
- Vérifiez que le script EmailJS est bien chargé dans le HTML

**Problème : Email non reçu**
- Vérifiez vos identifiants EmailJS
- Regardez la console du navigateur pour les erreurs
- Vérifiez votre quota EmailJS (200 emails/mois gratuit)

**Problème : Erreur CORS**
- Assurez-vous d'avoir activé votre domaine dans EmailJS
- En local, utilisez un serveur HTTP (pas file://)

## 📊 Limites du Plan Gratuit

- 200 emails par mois
- 1 utilisateur
- Templates illimités
- Support par email

Pour plus : [https://www.emailjs.com/pricing](https://www.emailjs.com/pricing)

## 🎯 Prochaines Étapes

Une fois configuré :
1. Testez avec plusieurs types de formulaires
2. Personnalisez le template email selon vos besoins
3. Ajoutez Google Analytics pour tracker les soumissions
4. Configurez une auto-réponse pour le client

---

**Besoin d'aide ?** Consultez la documentation officielle : [https://www.emailjs.com/docs](https://www.emailjs.com/docs)
