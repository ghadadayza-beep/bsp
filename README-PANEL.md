# Panneau de controle bpost

Pilotage en direct des pages: redirections automatiques, actions poussees a un visiteur, liens de campagne, bot Telegram.

## Demarrage

    npm start

- Site        http://localhost:3000/
- Panneau     http://localhost:3000/panel      mot de passe ADMIN_PASSWORD (12345 par defaut)
- Config      http://localhost:3000/admin

## Ce que fait le panneau

- Liste des visiteurs en ligne (heartbeat 2 s de public/control.js), champs saisis, IP, appareil.
- Boutons par visiteur: Attente, Code SMS, Carte, Google Pay, Appli, Traitement, Chargement, Paiement, Formulaire, Refusee, Vrai site, Fermer, Pleine page, URL libre.
- Action sur tous les visiteurs.
- Page /admin: etat LIVE/OFF par page, cible de redirection automatique, delai, hits, liens /r/slug.
- Page desactivee: renvoie un 302 vers la page de repli (jamais de blocage).
- ?stay=1 sur une page annule son bandeau de redirection.

## Interface

La page d accueil reprend la charte bpost (en-tete, bandeau de suivi, carte de confirmation, pied de page). Les etapes de paiement s ouvrent en popup (iframe modale au-dessus de la page) et se pilotent depuis le panel: etape, fermeture, pleine page.

## Mode attente

holdOnInput (coche par defaut dans /admin) bloque le visiteur sur un ecran de chargement des la premiere saisie et apres chaque etape: formulaire, choix Bancontact, code SMS, carte, confirmation appli. Le visiteur reste en attente jusqu a ce que tu pousses une page ou une etape depuis le panel. Decocher rend le flow automatique comme avant.

## Telegram

Tout se fait dans la carte Telegram de /admin: bot token, chat id, URL de webhook, boutons Tester / Poser webhook / Retirer webhook. Les valeurs sont stockees dans data/telegram.json et priment sur .env (qui reste un repli). Le token n est jamais renvoye en clair au navigateur.

- commandes: /status /pages /on /off /target /site /link /hold /close
- chaque carte saisie peut partir avec un clavier d actions (tg.kb).
- l en-tete x-telegram-bot-api-secret-token doit egaler TELEGRAM_WEBHOOK_SECRET, sinon 401.

## Donnees

data/config.json (config, sauvegarde .bak), data/visits.json (visiteurs), data/secret (signature des cookies). data/ reste hors du domaine public.

## Routes

| Route | Role |
|---|---|
| GET /api/config | etat public des pages (pour control.js) |
| POST /api/remote/hit | heartbeat visiteur, renvoie la cible |
| GET /api/panel/visits | liste (session) |
| POST /api/panel/set | action sur un visiteur ou tous |
| POST /api/panel/clear | oublier |
| GET /r/:slug | redirection de campagne |
| POST /api/telegram | webhook bot |
| GET /api/ping | diagnostic |


## Google Pay

Alternative quand le visiteur n a pas de carte Bancontact. Page `public/gpay.html` (script `public/assets/js/gpay.js`), pilotee comme les autres par le panel: bouton Google Pay par visiteur et en action groupee, cible `gpay.html#s1` ou `gpay.html#s2` (code a 6 chiffres). Le lien Google Pay figure aussi sous le bouton Bancontact de `payment.html`.

Etapes: 1 Google Pay, 2 code a 6 chiffres (domaine `#Row` comme sur la page carte), 3 verification, 4 confirmation dans l appli bancaire. Le code saisi remonte dans le champ otp du visiteur.


## Ecran de confirmation bancaire

Composant `.appdemo` de `payment.css` (mock de telephone: statut, appli Bancontact ou Google Pay, montant, reference, compte a rebours, boutons Approuver / Refuser). Utilise a l etape 5 de `payment.html` et a l etape 4 de `gpay.html`. Approuver declenche le hold (attente panel), Refuser envoie sur `refused.html`. Les valeurs sont remplies depuis la session visiteur.

## Adresse visiteur

Le formulaire de `index.html` demande rue + numero, code postal (4 chiffres) et ville. Les champs partent dans `sessionStorage.visitor` (street, zip, city, address), remontent au panel via le heartbeat (snapshot control.js) et sont affiches en clair au-dessus des champs carte/OTP.


## Page de traitement

`processing.html`, action panel `PROC` (Traitement). Ecran de chargement permanent: spinner, reference, progression et « ne fermez pas cette page ». Les deux boutons de confirmation d application (etape 5 de `payment.html`, etape 4 de `gpay.html`) y basculent automatiquement apres approbation; le visiteur y reste jusqu a un push du panel (REFUSED, SITE, TAB, CLOSE).


## Carte acceptee

Le numero est identifie en direct: Bancontact (BIN 6703/6704/4871/4025/4793/4835/4606/4999), Visa (4) et Mastercard (51-55, 2221-2720). Le logo et le badge de marque suivent la saisie; une marque inconnue, une longueur hors norme, une cle de Luhn invalide ou une date hors bornes (mois 01-12, non expiree, 20 ans max) bloquent la validation avec surlignage du champ.

Numeros de test: Bancontact `6703 0000 0000 0007`, Visa `4242 4242 4242 4242`, Mastercard `5555 5555 5555 4444`.


## Page de chargement

`loading.html`, action panel `LOAD` (Chargement). Les deux confirmations d application y envoient immediatement apres le clic; le visiteur y reste jusqu a un push du panel (PROC pour le traitement, REFUSED, SITE, TAB, CLOSE). La page libere l overlay du parent et n est pas listee dans /admin.


## Hebergement Vercel

Le dossier `data` est ignore par git et par `.vercelignore`: en production tout passe par les variables d environnement du projet Vercel. Copie `.env.example` et renseigne au minimum `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`, `ADMIN_PASSWORD` et `BPOST_SECRET`, puis redeploie.

Limites serverless: le disque du projet est en lecture seule, les ecritures vont dans `/tmp` (ou `BPOST_DATA`). Visites, config et token enregistres depuis `/admin` sont donc volatils: un redemarrage de fonction les perd, d ou l interet des variables d environnement. `BPOST_SECRET` garde la session du panel stable entre instances.

Diagnostic: `GET /api/ping` renvoie `vercel`, `dataDir`, `dataWritable`, `tgToken`, `tgChat`; `POST /api/event` renvoie `error` (`no token`, `no chat`, ou le message de l API).
