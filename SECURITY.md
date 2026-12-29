# Sécurité

Application personnelle, non officielle. Dernière revue : version 35, 27 décembre 2026.

## Ce que contient ce dépôt

Le code de l'application, ses icônes et ses bibliothèques. Il ne contient ni donnée passager, ni trigramme d'équipage, ni immatriculation, ni plan de cabine, ni document de la compagnie, ni mot de passe.

## Où sont les données

| Donnée | Emplacement | Durée |
|---|---|---|
| Noms des passagers | Appareil de l'utilisateur | 12 h maximum, ou jusqu'au « Nouveau vol » |
| Configuration avions | Appareil de l'utilisateur, chargée depuis un fichier privé | Jusqu'à son retrait |
| Briefing, trigrammes, ventes, documents | Appareil de l'utilisateur | Jusqu'à leur effacement |

L'application n'a ni serveur ni base de données. Elle n'envoie rien d'elle-même. Un partage (QR code, texte, sauvegarde) se fait uniquement à la demande de l'utilisateur.

## Mesures en place

- **Politique de sécurité du contenu (CSP)** : la page ne se connecte à aucun autre site et ne charge du code que depuis le sien.
- **Bibliothèques hébergées avec l'application**, en versions fixes. Lecteur PDF : pdf.js 6.5.438.
- **Contrôle des fichiers importés** : une configuration ou une sauvegarde invalide est refusée et rien n'est modifié.
- **Code d'accès** facultatif, avec blocage progressif après 5 erreurs.
- **HTTPS** pour le site et les mises à jour.
- **Exclusions du dépôt** (`.gitignore`) pour les fichiers de configuration, sauvegardes et PDF.

## Limites connues

- Les données gardées sur l'appareil ne sont pas chiffrées par l'application. Leur protection repose sur le code et le chiffrement de l'iPad.
- Le code d'accès à 4 chiffres évite un accès de passage. Il ne remplace pas le code de l'iPad.
- Le fichier de configuration et les sauvegardes ne sont pas chiffrés : ils doivent être transmis et conservés avec soin.
- Une personne qui prendrait le contrôle du compte GitHub du propriétaire pourrait diffuser une version modifiée. Ce compte doit être protégé par la double authentification.
- L'application est une aide. Le manifeste et la documentation de la compagnie font toujours foi.

## Signaler un problème

Contacter directement le propriétaire du dépôt, sans publier de détail avant la correction.
