# Square : checklist de mise en production

> **Mise à jour du 2026-12-16 :** le site ne remet plus les réservations à Square. La prise de rendez-vous se fait sur **Booksy** ; Square reste utilisé pour le paiement des produits et des cartes cadeaux. Ce document est conservé comme archive de la configuration Square Appointments ; ne pas suivre ses étapes de test de réservation Square. Voir `docs/booksy-catalog-import.md` et `docs/booksy-assessment.md`.

## Ce qui fonctionne déjà

- Le site n'intègre plus l'iframe Square (écran de chargement bloqué). `/book` et chaque fiche de soin ouvrent le site de réservation Square dans un nouvel onglet.
- Le compte Square de Patricia est réglé en **prépaiement obligatoire pour tous les clients**. Le client choisit son soin, son créneau, paie 100 % du prix, et le rendez-vous comme le paiement apparaissent dans Square.
- Les 10 soins présents des deux côtés utilisent maintenant exactement le prix et la durée de Square.
- Un plan d'import pour les 28 soins prêts a été généré. Un script permet de les créer dans Square dès qu'un token de production est disponible.
- En attendant, les 43 soins qui ne sont pas encore dans Square affichent un bouton d'appel sur leur fiche. Le client n'est pas envoyé vers un catalogue Square où le soin est absent.

## 1. Accès développeur

Un accès au tableau de bord Square ne suffit pas pour créer les services par API. Il faut une application dans le Square Developer Dashboard du compte de Patricia.

1. Patricia ouvre `https://developer.squareup.com/` avec son compte Square.
2. Elle crée une application, par exemple **The Arc Beauty Website**.
3. Dans l'application, onglet **Credentials**, elle copie :
   - **Application ID**
   - **Access Token** de production (pas le token sandbox)
4. Dans **Locations**, elle copie l'**ID de la location** utilisée par Square. Ce n'est pas le token de l'URL publique `LDWWEDG3VRVH3`.
5. Elle ne transmet jamais son mot de passe de tableau de bord. Le token se place dans `.env.local` ou dans les variables d'environnement Vercel.

Variables attendues :

```dotenv
SQUARE_ACCESS_TOKEN=...
SQUARE_LOCATION_ID=...
SQUARE_ENVIRONMENT=production
NEXT_PUBLIC_SQUARE_BOOKING_URL=https://book.squareup.com/appointments/ezfrmsggmr9a1z/location/LDWWEDG3VRVH3/services
```

Le script `node scripts/square-import-services.mjs` vérifie le nom du compte avant d'écrire. Sans `--apply`, il ne fait rien.

## 2. Décisions commerciales à obtenir de Patricia, texte exact

- Confirmer le prépaiement à **100 %** du soin, déjà actif dans Square.
- Texte exact de la politique d'annulation à coller dans Square. Le champ est vide aujourd'hui.
- Faut-il activer les **emails de confirmation** ? Ils sont désactivés, les SMS sont actifs.
- Les prix affichés sur le site sont-ils **taxes incluses** ? Square applique actuellement 7 % de taxe sur les services.
- Y a-t-il des frais d'annulation tardive ou de no-show ? Square n'en applique aucun aujourd'hui.
- Pour les 15 soins bloqués : prix, durée et mode de vente des forfaits multi-séances.

## 3. Catalogue

- **28 soins prêts** : `docs/square-catalog-reconciliation.md`, section « Ready to create ».
- **15 soins bloqués** : même document, section « Needs Patricia's confirmation ». Aucun prix ni durée ne sera inventé.
- **16 services Square sans page site** : listés dans le document. Ils ne sont ni modifiés ni supprimés.

Après validation de Patricia :

```bash
node scripts/build-square-import.mjs
node scripts/square-import-services.mjs            # dry-run
node scripts/square-import-services.mjs --apply    # écriture réelle
```

## 4. Test de bout en bout

1. Le site de production utilise par défaut le lien public codé dans `lib/square-catalog.ts`. `NEXT_PUBLIC_SQUARE_BOOKING_URL` peut le remplacer sans redéploiement de code si Patricia change son lien Square.
2. Depuis le site, cliquer sur un soin, puis sur **Continue to Square**.
3. Choisir un créneau, payer avec une carte réelle approuvée par Patricia.
4. Vérifier dans Square :
   - le rendez-vous apparaît au nom du client ;
   - le paiement est rattaché au rendez-vous ;
   - le montant, la taxe et le soin sont corrects.
5. Annuler le rendez-vous de test et rembourser le paiement.
6. Vérifier que le client reçoit bien la confirmation attendue.

Square ne fournit pas de carte de test en production. Le test réel doit donc être approuvé et remboursé. Le sandbox ne suffit pas : le compte sandbox actuel n'est pas onboardé à Appointments.

## 5. Mise en production

- Ajouter les variables Square dans Vercel (Production et Preview si nécessaire).
- Redéployer.
- Vérifier que le bouton ouvre bien l'URL Square et non l'ancien iframe.
- Coller la politique d'annulation dans Square.
- Activer les emails si Patricia le souhaite.
- Confirmer le traitement de la taxe.

## Constat sur le site Vercel

Le 2026-12-09, `https://the-arc-beauty.vercel.app/en` sert bien la dernière version du code : la fiche `platinum-facial` affiche le fallback téléphone. `NEXT_PUBLIC_SQUARE_BOOKING_URL` n'était pas définie dans l'environnement de production, donc `/book` et les fiches mappées affichaient « Online booking is being prepared ». Le lien public de réservation est maintenant codé par défaut dans `lib/square-catalog.ts`, avec la variable en override : le bouton Square doit apparaître dès le prochain déploiement, sans réglage Vercel.
