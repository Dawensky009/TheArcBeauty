# Intégration PATRICIA-2: contenu et vérification

## Source et périmètre

- Source autorisée : `C:/Users/Dawensky/AppData/Local/hermes/profiles/developer/attachments/PATRICIA-2.docx`.
- SHA-256 : `c88716cfe2ed1f9628f375d70d6dfd08795690aa8d84140111b72a52acfa62cc`.
- Lecture intégrale de l'extraction texte (433 lignes), puis inspection du ZIP DOCX : une image `word/media/image1.jpg`, aucun fichier de commentaires Word, aucun bloc texte `txbxContent`.
- L'image a été lue visuellement : elle contient **le headline demandé**, absent de l'extraction texte. Ce n'est donc pas un élément à redemander à Patricia.
- Travail local seulement : aucun commit, push, déploiement, abonnement, réservation ou appel Square. Les tests checkout remplacent le transport par un double local et vérifient zéro appel.
- Les modifications Patricia déjà présentes ont été conservées et vérifiées. Les soins préexistants sont comparés comme données au commit `076750f` : aucun supprimé ni modifié.
- Aucun changement de palette, CSS global, logo, navigation principale ou maquette. Les changements du hero portent uniquement sur le texte et la destination du CTA. La validation de mise en page reste une étape distincte.

## Source → catalogue

Les ajouts sont centralisés dans `lib/patricia-treatments.ts`, importés par `lib/data.ts`. Les tarifs sont des montants USD pour l'offre entière, pas des mensualités ni des acomptes. `null` signifie une donnée absente, jamais zéro/gratuit. Tous ces ajouts sont `bookingOnly: true`.

| Source (repère dans l'extraction) | Intégration / arbitrage |
| --- | --- |
| Body Sculpting, lignes 5–37 | Une zone : $160 / 60 min / 1 séance ; $620 / 4 séances ; $1,200 / 8 séances. Durée des deux séries une zone non inventée. Plusieurs zones : $250 / 1, $850 / 4, $1,500 / 8, durée indiquée 90 min par séance. Catégorie `body-sculpting`. Consultation recommandée, résultats variables. |
| Butts/Hips Lifting or Cupping, 40–42 | `butt-hip-lifting-cupping`, $160 / 60 min. Pas de technique choisie à la place de la cliente. |
| Waxing, 49–81 | Bras $40/30 min ; dos complet $65/30 ; torse $35/20 ; aisselles $30/20 ; menton $15/15 ; visage complet $60/30 ; sourcils $20/30 ; jambes complètes $75/30 ; lèvre supérieure $15/15. |
| Corrections waxing, 383–387 | Brazilian $65 et Bikini $60, durée non précisée. **Ne prouvent pas que Vaginal est remplacé** : voir les questions ouvertes. |
| Brows, 398–413 | Lamination + shape + tint $140/60 ; lamination + shape $100/45 ; tint $35/30. La répétition du combo $140 est dédupliquée. Tous sous `waxing` / « Waxing & Brows ». |
| Intimate Brightening, 87–125 | Aisselles $150/45 ; genoux $160/45 ; cou $150/45 ; intérieur cuisses $200/45 ; bikini $185/45 ; dos **à partir de $350**/60 ; fesses $320/45. Soins externes, plusieurs séances possibles. `brightening-back` conserve `priceFrom: true`, pas de prix final implicite. |
| Virtual Consultation, 129–131 | 30 min ; **prix sur demande**, non inventé. Catégorie `consultation`. |
| Ionic Foot Detox, 135–140 | $60/1 séance et $110/2 séances ; durée indiquée 45 min par séance ; `foot-detox`. Présenté comme détente, sans promesse de détoxification médicale. |
| Teeth Whitening, 142–143 | $150/45 min, catégorie `teeth-whitening`, résultats variables. |
| Body Wrapping, 145–150 | $250, durée à confirmer, catégorie `body-wrapping`. |
| Celebration Glow, 259–276 | $300 ; facial personnalisé, facial dos luxe, retrait professionnel de cérumen, consultation et recommandations domicile. Durée inconnue. Occasions et quatre bénéfices traduits ajoutés. Ne pas assimiler le retrait de cérumen à l'ear candling. |
| Clear Confidence, 278–313 | 10 séances / $2,500 ; parcours suggéré 10–16 semaines. Toutes les inclusions sous « May include / Puede incluir », dont un kit domicile ; six indications et six bénéfices traduits ajoutés. |
| Radiance Renewal, 315–347 | 10 séances / $2,500 ; traitement personnalisé, photoprotection quotidienne. Toutes les inclusions conditionnelles, dont NanoNeedling si adapté et kit domicile ; cinq indications et six bénéfices traduits ajoutés. |
| Collagen Renewal Elite, 349–379 | Deux offres : 4 séances / $1,200 ; 6 séances / $1,700. Fréquence suggérée toutes les 2–4 semaines. Huit inclusions conditionnelles ; six indications et six bénéfices partagés et traduits. |
| Luxury Back Facial, 425–433 | $185/45 min, catégorie faciaux `signature`, description et public concerné. Distinct du Back HydraFacial préexistant à $250/60 min, conservé. |

### Catégories et présentation

- Les pages `/en/treatments` et `/es/treatments` utilisent `treatmentCategoryLabels` pour toutes les catégories non vides.
- Les séries body sculpting restent dans leur famille de soin avec un marqueur package ; les programmes correctifs et Celebration sont dans `packages`.
- La catégorie « ear candling » est maintenant affichée avec le tarif et la durée de Square : $50 / 30 min. Le soin reste distinct du retrait professionnel de cérumen du Celebration Glow ; le protocole et l'admissibilité restent à confirmer.
- `lib/treatment-display.ts` affiche prix sur demande, prix « From / Desde », nombre de séances et durée à confirmer / par séance sans inventer.
- L'étiquette **Limited time only / Tiempo limitado** des fiches packages était une promesse promotionnelle non sourcée : remplacée par **Packages & Programs / Paquetes y programas**.
- Catalogue vérifié : **53 soins par langue**, dont les **12 soins préexistants**. Les deux ajouts tardifs sont Vaginal $150/45 et Ear Candling $50/30. Les nouveaux textes de soins sont EN/ES ; les anciens soins gardent leur contenu antérieur, dont des champs ES qui recopient encore l'anglais. Ne pas présenter cette livraison comme une traduction complète du catalogue historique.

## Politiques et memberships

`lib/client-policies.ts` et `components/commerce/booking-policy.tsx` restent utilisés par la réservation, les fiches et les conditions. `components/sections/memberships.tsx` est désormais sur la page dédiée `/[locale]/memberships`, avec un teaser sur l'accueil et des liens dans la navigation et le pied de page.

- Booking, lignes 159–187 : carte valide **ou** dépôt ; préavis d'au moins 24 h ; annulation tardive pouvant entraîner perte du dépôt ; absence pouvant être facturée **jusqu'à 100 %** ; prépaiement futur possible ; tolérance 10 min ; service raccourci/replanifié si retard ; prestations achevées non remboursables ; informations santé à communiquer au salon ; conditions propres aux packages/memberships/promotions ; environnement respectueux ; reconnaissance des politiques.
- Aucun montant/pourcentage d'acompte inventé ; les déclarations de santé restent à communiquer avant le soin, sans formulaire médical sur ce site.
- Essential Glow, lignes 196–221 : $99/mois, facial personnalisé 60 min mensuel, remises 10 % soins et produits, LED, consultation, crédit anniversaire $25, priorité/promotions et événements ; nettoyage/exfoliation/extraction/produits de finition.
- Prestige VIP, lignes 223–250 : $199/mois, Hydrofacial ou facial correctif avancé admissible 60 min mensuel, Express Facial 30 min offert, deux modalités, remises 15 % soins et produits, bilan trimestriel, crédit anniversaire $40, priorité/invitations VIP, accès anticipé, remise invité $20 tous les trois mois.
- Conditions communes, ligne 252 : engagement minimum trois mois ; un soin mensuel inutilisé reportable 30 jours tant que l'abonnement est actif ; remises non cumulables ; exclusions de spécialités ; disponibilité et admissibilité.
- Les memberships sont **enquiry only** : lien contact `/[locale]/maison#contact`, aucune activation, paiement ou formulaire d'abonnement. Fréquence du facial Express et choix des modalités non déduits.
- Le checkout serveur rejette les soins `bookingOnly`, prix inconnus et devis, y compris dans un panier mixte. Pas de mapping Square créé.
- Les conditions commerciales hors booking (paiements, produits, cartes cadeaux) ont été retirées : elles ne figurent pas dans le document de Patricia et avaient été rédigées pour le site. La page Conditions ne contient plus que la politique de réservation fournie.

## Avis Google

- Le mur d'avis statique a été retiré : il affichait des avis et des notes codés en dur sous l'étiquette Google, sans lien avec la fiche réelle.
- `components/ui/google-reviews-button.tsx` conserve le bouton pilule d'origine et pointe vers la fiche Google de l'établissement (`settings.mapsUrl`, CID 16562646255384912103). Il est placé dans `components/sections/happy-customers.tsx`, sous les photos réelles et la photo de séance.
- Aucune note, aucun nombre d'avis et aucun texte d'avis n'est affiché tant qu'un widget Google conforme n'est pas branché. La preuve sociale visible reste les photos et la vidéo du studio.

## Headline retrouvé dans l'image intégrée

Transcription de `word/media/image1.jpg` :

> 3. New homepage headline and introduction
>
> THE ARC BEAUTY SERVICES
>
> Where Advanced Skincare Meets Timeless Beauty
>
> Discover personalized corrective facials, advanced skincare, and luxurious body treatments designed to enhance your natural beauty and restore confidence.
>
> Explore Treatments
>
> Book Your Experience
>
> PERSONALIZED CARE · PROFESSIONAL EXPERTISE · ELEVATED WELLNESS

Le headline, l'introduction, la ligne de valeurs et les deux CTA sont intégrés au hero dans les dictionnaires EN/ES et `components/sections/hero.tsx`. Le CTA primaire est la réservation ; le CTA traitements reste présent.

La page `/maison` n'est plus une page « Our Story » : c'est désormais une page **contact** uniquement. Le hero éditorial, le paragraphe « À propos » et l'image de présentation ont été retirés, car le récit d'origine était en partie inventé (voir ci-dessous). La page conserve uniquement les coordonnées réelles, la carte, les liens sociaux et le formulaire de contact. Le titre visible est « Contact / Contacto », et les libellés de navigation et de carte d'accueil sont alignés.

La narrative inventée (« founded on a simple belief », « Every ritual is performed by hand », « Step inside ») et le sous-titre inutilisé « A quiet sanctuary » ont été supprimés. Le texte de contact reprend la section « Contact Us (Boca Location) » du site client. La route `/maison` reste inchangée pour ne pas casser les liens existants, notamment le CTA memberships vers `/[locale]/maison#contact`. La carte « Contact » de l'accueil utilise une vraie photo du studio (`/media/hero-poster.jpg`) et non plus une photo Unsplash.

## Réservation

> **Mise à jour du 2026-12-16 :** la réservation en ligne passe désormais par **Booksy** (`lib/booksy-catalog.ts`, `components/commerce/booking-embed.tsx`). Square est conservé uniquement pour le paiement des produits et cartes cadeaux. La section ci-dessous décrit l'ancien branchement Square et n'est plus le comportement actif du site ; voir `docs/booksy-catalog-import.md` et `docs/booksy-assessment.md` pour l'état Booksy (39 soins ajoutés, 13 en repli téléphone, prépaiement Booksy indisponible tant que le compte n'est pas vérifié).

- La réservation se fait dans le **flow Square hébergé**. L'iframe et le widget officiel ne s'affichent pas de façon fiable : écran de chargement bloqué en test, stockage tiers bloqué sur Safari, et Square recommande lui-même d'ouvrir le flow dans un nouvel onglet. La page `/book` et les fiches de soin affichent donc un panneau avec un bouton « Continue to Square / Continuar en Square » qui ouvre le site de réservation publié dans un nouvel onglet.
- Le prépaiement est configuré dans Square, pas dans le site : le compte de Patricia est en `all_clients_required` (100 % du soin à la réservation), avec Apple Pay et Google Pay. Square gère le paiement, la confirmation et le calendrier. Aucun montant n'est saisi ni recalculé côté site.
- Les trois règles essentielles (annulation 24 h, absence, tolérance 10 min) restent affichées sous le panneau, avec le texte exact de Patricia. La politique complète reste sur la page, dans un bloc repliable, et sur `/terms`.
- `NEXT_PUBLIC_SQUARE_BOOKING_URL` reste la priorité si elle est définie. En son absence, le site utilise le lien public de réservation codé dans `lib/square-catalog.ts` (`DEFAULT_SQUARE_BOOKING_URL`). Le bouton Square ne dépend donc plus d'une variable Vercel manquante.
- Les fiches dont le soin n'existe pas encore dans le snapshot Square affichent **« Book this treatment by phone / Reserva este tratamiento por teléfono »** avec le numéro du salon, au lieu d'envoyer le client vers une page Square où le soin est absent. Les 10 soins mappés gardent le bouton Square. La page `/book` continue d'ouvrir le catalogue Square complet.
- Pour les 10 soins mappés, le bouton **« Book this treatment »** de la fiche ouvre directement le service correspondant dans Square (`.../services/<id>`), avec le soin déjà sélectionné. Ce lien direct est calculé depuis `lib/square-catalog.ts` et ne s'affiche que si le soin existe réellement dans le snapshot.
- La politique d'annulation configurée dans Square est vide à ce jour. Le texte exact de Patricia doit y être collé pour que le client le voie pendant la réservation.

## Catalogue et Square

Décision retenue avec le client : **Square fait foi** pour les soins réservables et payables en ligne.

- **10 soins** existent des deux côtés et utilisent désormais exactement le prix et la durée de Square : Gold, Silver, Diamond, Dermaplaning, Collagen Booster, PDRN, HydraFacial Signature, Body Sculpting une zone, Butt Lifting et Ear Candling. Le snapshot de référence est `lib/square-catalog.ts`, lu sur le site public de réservation le 2026-12-09.
- **28 soins** ont un prix fixe et une durée, mais n'existent pas encore dans Square. Ils sont prêts à être créés : `docs/square-services-import.json` et `scripts/square-import-services.mjs` (dry-run par défaut, `--apply` pour écrire). La création réelle attend un token de production et la validation de Patricia.
- **15 soins** ne peuvent pas être créés sans invention : prix inconnu, durée inconnue, prix « à partir de » ou forfait multi-séances. La liste et le blocage exact sont dans `docs/square-catalog-reconciliation.md`. Aucun montant ni aucune durée n'a été inventé.
- **16 services Square** n'ont pas de page sur le site. Ils n'ont été ni modifiés ni supprimés. Si Patricia veut les annoncer, il faudra créer les pages correspondantes.
- En attendant l'import, les 43 soins non mappés affichent un renvoi téléphone sur leur fiche. Aucun client n'est envoyé vers un catalogue Square où le soin n'existe pas.
- Le script d'import utilise le Catalog API de Square, avec `product_type: APPOINTMENTS_SERVICE`, un prix fixe, une durée en millisecondes et la praticienne du snapshot. Il refuse d'écrire tant que `SQUARE_ACCESS_TOKEN` et `SQUARE_LOCATION_ID` ne sont pas définis.
- Le Location ID attendu est celui de l'API, pas le token de l'URL publique (`LDWWEDG3VRVH3`). Le script vérifie le nom du compte avant toute écriture.
- La checklist d'accès, de test et de mise en production est dans `docs/square-production-checklist.md`.

Les libellés courts de navigation et de carte sont « Contact / Contacto » ; la route `/maison` reste inchangée. La ligne de valeurs « PERSONALIZED CARE · PROFESSIONAL EXPERTISE · ELEVATED WELLNESS » est maintenant rendue sous les CTA du hero, en EN et ES. La composition de l'image reste une maquette ; le hero garde la vidéo du studio et les scrims chauds.

Le menu desktop « Treatments » ouvre au survol un panneau qui liste les 53 soins sous leurs 12 catégories, conformément à la demande de Patricia : « All services have to be under the right category » (`PATRICIA-2.docx`, section CORRECTION, lignes 393-394). Le panneau inclut un lien vers la page complète des soins, se ferme à la sortie du header ou avec Échap, et reste accessible au clavier. Sur mobile, le lien ouvre la page des soins, déjà groupée par catégorie.

## Images de soins

Les 50 photos fournies dans `Treatment-Images/` et `body_images/` ont été vérifiées visuellement, copiées dans `public/media/treatments/` sous le slug du soin et branchées dans `lib/images.ts` (`TREATMENT_IMAGES`). Chaque soin disposant d'une photo affiche désormais sa propre image sur la fiche, la liste des soins et les cartes associées, y compris les sept soins de modelage corporel et le butt & hip lifting. Les HydraFacial Signature et Back gardent leurs photos studio existantes, et `custom-hydrafacial` garde son placeholder.

## Accueil : une photo par catégorie, lignes alternées

À la demande de Patricia, l'accueil ne montre plus une image par soin. Les trois cartes « services » et la grille « soins populaires » (six cartes, filtres) sont remplacées par une seule section, `components/sections/treatment-categories.tsx` : trois lignes image/texte alternées (Signature Facials, Advanced Facials, HydraFacial), une photo réelle par catégorie, reprise de `TREATMENT_IMAGES` (`platinum-facial`, `luxury-microdermabrasion-facial`, `signature-hydrafacial`). Chaque ligne pointe vers l'ancre de sa catégorie sur `/[locale]/treatments` (`#signature`, `#advanced`, `#hydrafacial`) et le lien final mène à la page complète. Les 53 soins, prix, durées et photos individuelles restent sur la page soins. Aucun texte, prix ou allégation n'a été ajouté : la section réutilise `dict.services` et `dict.treatment.viewAll`.

## Menu mobile

Le panneau mobile est maintenant en ivoire `#fffaf2` (`.bg-cream`), le CTA « Book Now » en moutarde, et la carte photo avec dégradé sombre a été retirée pour ne laisser aucun aplat brun, marron ou proche du noir. Le slogan de la marque s'affiche en texte au-dessus du CTA. Un test vérifie l'absence de `bg-obsidian`, `bg-stone`, `bg-cream-deep` et des dégradés obsidienne dans le menu.

## Avant / après

La section est devenue une galerie pleine largeur : une paire à la fois, deux cadres 4:3 côte à côte, un compteur `01 / 03` et les flèches en haut à droite, les onglets `01 02 03` et la mention en bas, sur une bande ivoire chaude `bg-cream-deep`. Les libellés « Before / After » sont maintenant sur fond ivoire et moutarde, sans pastille sombre. Sur mobile, les deux photos s'empilent pour garder toute leur largeur, et les flèches restent au-dessus. Navigation tactile, clavier (flèches gauche/droite) et respect de `prefers-reduced-motion`. Aucun texte n'a été ajouté : la section n'utilise que `dict.beforeAfter` et les trois paires fournies dans `public/media/ba`.

## Points à confirmer avec Patricia avant publication commerciale

1. **Vaginal $150 / 45 min** (lignes 80–81) : la source le liste séparément de Brazilian $65 et Bikini $60. Il est maintenant affiché comme soin distinct, sans affirmer qu'il remplace ou est remplacé par les autres. La relation exacte entre les trois offres reste à confirmer.
2. **Durées manquantes** : Brazilian, Bikini, séries une zone, Body Wrapping, Celebration et séances des programmes correctifs. Les 90 min multi-zones et 45 min Foot Detox sont présentées par séance ; faire confirmer cette lecture pour les forfaits.
3. **Prix consultation virtuelle** et méthode de devis/majoration du brightening dos à partir de $350.
4. **Retrait professionnel de cérumen / ear candling** : le retrait de cérumen reste une inclusion du Celebration Glow. Ear Candling est maintenant aligné sur le service Square « EAR WAX REMOVAL/EAR CANDLING » à $50 / 30 min ; le protocole, la qualification et l'admissibilité restent à confirmer. Ne pas présenter les deux pratiques comme équivalentes.
5. **Fragment cuir chevelu** (417–419) : commence au milieu d'une phrase (« buildup, razor bumps, or ingrown hairs from head shaving »). Aucun nom de soin, tarif, durée ou description complète. Ne pas créer de service à partir de ce fragment. Conserver la précaution : peau intacte/non inflammatoire ; infections, plaies, irritation sévère ou suspicion d'inflammation à évaluer avant exfoliation ; aucune détoxification médicale des follicules ni guérison de chute de cheveux/pellicules/folliculite.
6. **Memberships** : modalités de résiliation après trois mois, facturation/renouvellement, soins exclus/éligibles, fréquence de l'Express Facial, deux modalités proposées, règles crédits anniversaire/invité et application des reports. Rien de plus que les termes fournis n'est promis.
7. **Programmes** : kit domicile garanti ou conditionnel ? La source le place dans « Your Program May Include » ; conserver le conditionnel jusqu'à confirmation. Durées/expiration et modalités d'usage des forfaits à préciser.
8. Valider les traductions ES, allégations professionnelles et textes légaux ; traduire le catalogue historique séparément si souhaité.
9. La maquette logo plus visible / or-moutarde / ivoire chaud a été appliquée au thème réel : logo agrandi (48 px mobile / 64 px desktop), palette ivoire et moutarde. Le libellé court de navigation est maintenant « Contact / Contacto » ; le titre de page et la carte d'accueil suivent. Confirmer ce choix si Patricia souhaite un autre intitulé.

## Vérification exécutée

| Commande / contrôle | Résultat |
| --- | --- |
| `npm test` avant corrections | 12/12 passent. |
| Tests RED puis GREEN ciblés | Publics/bénéfices manquants ; mauvaise étiquette « Limited time » ; headline/CTA source absent ; titre Maison absent. Échecs d'assertion observés puis corrigés. |
| `npm test` après corrections | **33/33 passent**, zéro échec. Tests catalogue exact, données historiques, snapshot Square et alignement des 10 soins mappés, liens directs vers le service Square exact, plan d'import Square complet pour les 53 soins, fallback téléphone des 43 soins non mappés, sous-titre Square conditionnel, traductions ajoutées, SSR des pages et memberships/politiques, page memberships dédiée, lien Google vérifié, ordre hand-off Square/politique, hand-off Square sans iframe et libellés EN/ES, page contact sans récit inventé, images de soins mappées et présentes, menu des soins groupé par catégorie, formats prix/durée, protection checkout simulée, accueil avec une seule photo par catégorie et lignes alternées, menu mobile sans aplat brun, paires avant/après réelles et présentes. |
| `npm run build` avant et après corrections | **Succès**, Next.js 16.2.9 / Turbopack, TypeScript et génération **146/146** pages. |
| Inspection des HTML de production `.next/server/app` | 51 liens de soins dans chaque catalogue EN/ES et 51 fiches HTML par langue ; headline source trouvé dans la page d'accueil produite. |
| `npm run lint` avant et après corrections | Même état préexistant : **2 erreurs et 4 warnings**, aucun nouveau diagnostic. Erreurs `react-hooks/set-state-in-effect` dans `components/providers/cart.tsx:51` et `components/ui/count-up.tsx:30`. Warnings : import Link dans cart-drawer, paramètre locale dans gift-card-picker, directives eslint inutiles dans catalog-pages et policies. Pas de refactor de persistance panier/animation dans cette livraison de contenu. |
| `git diff --check` | Succès ; avertissements Git LF/CRLF seulement. |
| `npm audit --json --fetch-retries=0 --fetch-timeout=15000` | **18 dépendances signalées : 9 moderate, 8 high, 1 critical** (Next.js). Première tentative sans limite réseau : timeout 120 s ; nouvelle tentative réussie à récupérer l'audit (code de sortie 1 pour vulnérabilités). Aucun paquet modifié. |

### Blocage de build précédemment signalé

`.next/dev/types/routes.d.ts` est un fichier généré, pas une source à réparer à la main. Il est actuellement complet (84 lignes) et les deux builds de cette intervention passent sans suppression de `.next`, sans modification de `tsconfig.json` et sans désactivation de contrôles TypeScript. Le défaut ancien n'est **pas reproductible** ici ; une écriture interrompue/concurrente reste une hypothèse, pas une cause démontrée. Aucune correction spéculative ni nettoyage destructeur effectué.

### Limites et sécurité

- Audit non vert : notamment advisory Next Windows RCE `GHSA-p293-qw3h-jr36` et autres alertes Next/image. Le rapport npm propose Next `16.4.6` à cet instant ; un chantier séparé de mise à niveau et régression est nécessaire avant publication. Ce build fonctionnel n'est pas une approbation de sécurité.
- Vérifications de contenu par rendu React serveur et HTML de build, pas de validation visuelle interactive ni de paiement/réservation réelle. Les images/animations sont substituées dans certains tests de contenu ; aucun résultat Square réel n'est revendiqué.
- Relecture indépendante par l'agent parent encore nécessaire ; aucun label « verified commit » ni commit créé.

## Fichiers effectivement modifiés par cette finalisation

- `lib/patricia-treatments.ts` : provenance exacte, Vaginal et ear candling affichés, indications/bénéfices EN/ES.
- `lib/client-policies.ts` : provenance exacte PATRICIA-2.
- `lib/dictionaries/en.json`, `lib/dictionaries/es.json` : contenu du hero et CTA réservation dédié, sans changement des clés nav.
- `components/sections/hero.tsx` : CTA traitements et libellé réservation source, aucune classe visuelle modifiée.
- `app/[locale]/maison/page.tsx` : headline/introduction source.
- `app/[locale]/treatments/[slug]/page.tsx` : label packages non promotionnel.
- `tests/catalog.test.cjs`, `tests/catalog-pages.test.cjs` : régressions ajoutées.
- `docs/patricia-integration.md` : présent rapport.

Les autres modifications locales visibles dans Git étaient déjà présentes et ont été préservées, notamment catalogue, checkout, composants de politique/membership, affichage prix/durée, listing et conditions.
