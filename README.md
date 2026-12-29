# Cabine ATR

Outil personnel d'aide au PNC sur ATR 72-600 : remplissage cabine par zone, briefing PNC, ventes à bord et lecture du web manifeste.

**Outil non officiel.** Le web manifeste, le devis de masse et centrage et la documentation de la compagnie restent la référence.

## Fonctionnement

- Application web installable sur iPad ou iPhone (Safari → Partager → « Sur l'écran d'accueil »).
- Fonctionne hors connexion une fois installée.
- Aucun serveur, aucune base de données : toutes les données restent sur l'appareil de l'utilisateur.

## Données

- Ce dépôt contient seulement le code de l'application : aucune donnée passager, d'équipage ou d'avion.
- La configuration avions (immatriculations, plans de cabine, contrôles avant vol, liste des boissons) est un fichier privé, chargé par l'utilisateur et gardé sur son appareil.
- Les noms des passagers lus dans le manifeste sont effacés après 12 h ou au « Nouveau vol ». Ils ne sont jamais inclus dans les partages ni dans les sauvegardes.

## Sécurité

Voir [SECURITY.md](SECURITY.md).

## Droits

Le code de l'application n'est pas libre de droits : sa réutilisation demande l'accord de son propriétaire.

Le lecteur PDF est [pdf.js](https://github.com/mozilla/pdf.js) de Mozilla, sous licence Apache 2.0. Les licences des bibliothèques utilisées sont dans le dossier `pdf-6-img`, qui est nécessaire à l'application.
