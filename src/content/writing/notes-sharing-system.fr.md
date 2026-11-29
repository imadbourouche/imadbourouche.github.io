---
title: "Créer un système de partage de notes gratuitement"
date: 2026-01-21
description: "Pourquoi j'ai construit mon propre système de partage de notes avec Obsidian, GitHub et Cloudflare Workers."
---

## Contexte

J'ai utilisé Notion pendant des années, mais mes notes vivaient sur la plateforme de quelqu'un d'autre. Je suis passé à [Obsidian](https://obsidian.md/), qui stocke les notes en simples fichiers Markdown, et je les synchronise entre mes appareils avec GitHub.

Il manquait encore une chose : le partage. Au travail, les documents partagés finissaient souvent avec des liens cassés ou des permissions confuses. Je voulais que mes notes restent privées par défaut, avec la possibilité d'en publier n'importe laquelle sur mon propre domaine, alors j'ai construit ce système. *Un exemple : [une note publique sur notes.imadbourouche.site](https://notes.imadbourouche.site/public/Public_note.md)*

---

## Pourquoi j'ai construit ça

- **Maîtriser mes données :** mes notes sont de simples fichiers `.md` sur mon disque, versionnés avec Git. Si une plateforme tombe en panne ou change ses tarifs, je ne perds rien.
- **Des liens stables :** les notes partagées vivent sur mon propre sous-domaine, donc un lien envoyé à un collègue pointe vers un endroit que je contrôle.
- **Le plaisir de l'ingénierie :** le rendu Markdown, l'API GitHub et Cloudflare Workers à l'edge en ont fait un défi technique amusant.

---

## Implémentation Technique

Je voulais que ce système de partage de notes soit aussi simple que possible. Le système est conçu pour être « serverless » et léger. Je voulais pouvoir éditer une note sur mon téléphone ou mon ordinateur portable, que mon site web se mette à jour automatiquement, et partager facilement des notes publiquement.

### Architecture Globale

![architecture](/architecture.webp)

1. **La Source (Obsidian) :** J'écris et j'organise tout dans Obsidian. Il fournit une belle interface locale et supporte le Markdown standard. Son approche local-first garantit que mes données sont toujours accessibles, même hors ligne.

2. **L'Hébergement (GitHub) :** Quand je sauvegarde une note, je la pousse vers un dépôt GitHub privé (en utilisant le plugin Obsidian Git). Cela sert de base de données et de système de contrôle de version. GitHub offre une meilleure fiabilité et un historique granulaire des modifications par rapport à une base de données traditionnelle, et le meilleur de tout, c'est gratuit.

3. **Le Proxy (Cloudflare Workers) :** J'ai choisi Cloudflare Workers comme proxy entre GitHub et mon site web pour la performance et la simplicité. Il gère :
	- L'authentification et les permissions.
	- La récupération du fichier Markdown brut depuis l'API GitHub.
	- Le parsing du Markdown et son rendu en HTML propre à la volée.
	- La publication/dépublication des notes.
	- La sécurité (stockage des clés privées) et la limitation de débit.
	- L'exécution à la périphérie garantit une latence minimale pour quiconque accède aux notes.

### Partage des Notes

![sharing-notes](/sharing-notes.webp)

J'utilise le **stockage Key-Value (KV) de Cloudflare** pour gérer le statut « Publier/Dépublier » des notes.

*   **Pourquoi KV ?** Il découple le contenu (GitHub) de l'état d'accès (KV). Cela permet un basculement instantané de la visibilité et supporte nativement le Time-to-Live (TTL), ce qui est parfait pour les partages temporaires ou permanents.

1.  **Publier :** Quand je clique sur le bouton publier, je choisis un TTL (Time To Live). Le worker met à jour le statut de la note dans le store KV (ex : `blog-path: { public: true, expiresIn: 24h }`).

2.  **Dépublier :** Quand je clique sur dépublier, le worker supprime la note du store KV, révoquant instantanément l'accès public.

---

## Analyse de la Conception

Toute architecture implique des compromis. Voici un aperçu des avantages et inconvénients de ce système :

### Les Avantages

*   **Ultra Rapide :** Les Cloudflare Workers fonctionnent à la « périphérie » (proche de l'utilisateur), ce qui signifie une latence minimale. De plus, le niveau gratuit gère jusqu'à 100 000 requêtes par jour.

*   **Zéro Infrastructure :** Aucun serveur à patcher, aucune base de données à gérer, et un coût quasi nul.

*   **Contrôle des Données & Sécurité :** Puisque la source est un dépôt GitHub privé, la seule « porte » vers mes données est le code du Worker que j'ai écrit.

*   **Personnalisation Totale :** Je contrôle le système donc je peux faire en sorte que mes notes ressemblent exactement à ce que je veux.

*   **Offline First :** Puisqu'Obsidian est local, je peux écrire sans connexion internet et synchroniser plus tard.

*   **Historique des Versions :** Git fournit un changelog complet de chaque note, quelque chose de difficile à réaliser avec des bases de données standard.

### Les Inconvénients

*   **Limites de l'API :** Dépendre de l'API GitHub signifie que je dois être attentif aux limites de requêtes (bien que le cache aide).

*   **Recherche :** Implémenter une recherche full-text sur toutes les notes est plus difficile dans un environnement serverless que dans une base de données traditionnelle.

*   **Point de Défaillance Unique :** Si l'API GitHub tombe en panne, le site web ne peut pas récupérer le contenu.

*   **Pas de Collaboration en Temps Réel :** Contrairement à Google Docs, plusieurs personnes ne peuvent pas modifier la même note simultanément en temps réel.

*   **Observabilité Limitée :** Actuellement, il n'y a pas de logging ou d'alerting pour notifier si le Worker échoue.

*   **Complexité :** Contrairement à Notion, si quelque chose casse, c'est moi qui dois corriger le code.

*   **URLs Prévisibles :** Pour l'instant, l'URL de la note publique est prévisible en utilisant le chemin de la note.

---

## Réflexions Finales

Construire ce système a été un projet amusant. Plus important encore, je possède maintenant mes données et j'en suis responsable (malgré l'utilisation de GitHub comme base de données 🙂).

Si vous en avez assez de « louer » vos données aux grandes plateformes, je vous encourage vivement à essayer de construire votre propre petit coin du web. Ce n'est qu'une première étape, mais je continuerai à améliorer ce système et à explorer des moyens de posséder mon empreinte numérique.
