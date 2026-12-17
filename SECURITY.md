# Sécurité

## Ce que contient ce dépôt

Uniquement le code de l'application (pages, icônes, bibliothèque de lecture PDF). Aucune donnée passager, aucune donnée d'équipage, aucun mot de passe.

## Mesures en place

- **Pas de serveur** : l'application est une page fixe. Les données restent sur l'appareil de chaque utilisateur et ne sont envoyées nulle part.
- **Politique de sécurité du contenu (CSP)** : la page ne peut charger du code que depuis son propre site et ne peut se connecter à aucun autre site.
- **Bibliothèques hébergées localement** (pdf.js, jsQR, qrcode-generator), en versions fixes, sans chargement depuis un service extérieur.
- **Code d'accès** dans l'application, avec blocage progressif après 5 erreurs.
- **Noms des passagers** effacés automatiquement après 12 h.
- **HTTPS** obligatoire (GitHub Pages).

## Limites connues

- Toute personne qui contrôlerait le compte GitHub propriétaire pourrait modifier l'application. Le compte doit être protégé par la double authentification.
- Le code de l'application est public (ce dépôt), mais il ne contient aucune donnée.

## Signaler un problème

Contacter directement le propriétaire du dépôt. Merci de ne pas publier de détail sur un problème de sécurité avant qu'il soit corrigé.
