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
- La catégorie « ear candling » est maintenant affichée avec un soin à prix sur demande et durée à confirmer. Aucun protocole, tarif ou résultat n'est inventé ; le soin reste distinct du retrait professionnel de cérumen du Celebration Glow.
- `lib/treatment-display.ts` affiche prix sur demande, prix « From / Desde », nombre de séances et durée à confirmer / par séance sans inventer.
- L'étiquette **Limited time only / Tiempo limitado** des fiches packages était une promesse promotionnelle non sourcée : remplacée par **Packages & Programs / Paquetes y programas**.
- Catalogue vérifié : **53 soins par langue**, dont les **12 soins préexistants** inchangés. Les deux ajouts tardifs sont Vaginal $150/45 et Ear Candling à prix sur demande. Les nouveaux textes de soins sont EN/ES ; les anciens soins gardent leur contenu antérieur, dont des champs ES qui recopient encore l'anglais. Ne pas présenter cette livraison comme une traduction complète du catalogue historique.

## Politiques et memberships

`lib/client-policies.ts`, `components/commerce/booking-policy.tsx` et `components/sections/memberships.tsx` sont réutilisés dans les pages catalogue, réservation, fiches et conditions.

- Booking, lignes 159–187 : carte valide **ou** dépôt ; préavis d'au moins 24 h ; annulation tardive pouvant entraîner perte du dépôt ; absence pouvant être facturée **jusqu'à 100 %** ; prépaiement futur possible ; tolérance 10 min ; service raccourci/replanifié si retard ; prestations achevées non remboursables ; informations santé à communiquer au salon ; conditions propres aux packages/memberships/promotions ; environnement respectueux ; reconnaissance des politiques.
- Aucun montant/pourcentage d'acompte inventé ; les déclarations de santé sont renvoyées directement au salon, pas à un formulaire médical sur ce site.
- Essential Glow, lignes 196–221 : $99/mois, facial personnalisé 60 min mensuel, remises 10 % soins et produits, LED, consultation, crédit anniversaire $25, priorité/promotions et événements ; nettoyage/exfoliation/extraction/produits de finition.
- Prestige VIP, lignes 223–250 : $199/mois, Hydrofacial ou facial correctif avancé admissible 60 min mensuel, Express Facial 30 min offert, deux modalités, remises 15 % soins et produits, bilan trimestriel, crédit anniversaire $40, priorité/invitations VIP, accès anticipé, remise invité $20 tous les trois mois.
- Conditions communes, ligne 252 : engagement minimum trois mois ; un soin mensuel inutilisé reportable 30 jours tant que l'abonnement est actif ; remises non cumulables ; exclusions de spécialités ; disponibilité et admissibilité.
- Les memberships sont **enquiry only** : lien contact `/[locale]/maison`, aucune activation, paiement ou formulaire d'abonnement. Fréquence du facial Express et choix des modalités non déduits.
- Le checkout serveur rejette les soins `bookingOnly`, prix inconnus et devis, y compris dans un panier mixte. Pas de mapping Square créé.
- Les conditions commerciales historiques hors booking restent explicitement signalées comme modèle non validé à faire relire juridiquement.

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

Le headline, l'introduction, la ligne de valeurs et les deux CTA sont intégrés au hero dans les dictionnaires EN/ES et `components/sections/hero.tsx`. Le CTA primaire est la réservation ; le CTA traitements reste présent. La page Maison reprend le headline/introduction au lieu de « The Maison » comme titre. Ses coordonnées et contenu préexistants sont conservés.

Les libellés courts de navigation et de carte Maison sont remplacés par « Our Story / Nuestra Historia » (libellé de travail) et la route `/maison` reste inchangée. La ligne de valeurs « PERSONALIZED CARE · PROFESSIONAL EXPERTISE · ELEVATED WELLNESS » est maintenant rendue sous les CTA du hero, en EN et ES. La composition de l'image reste une maquette ; le hero garde la vidéo du studio et les scrims chauds.

## Points à confirmer avec Patricia avant publication commerciale

1. **Vaginal $150 / 45 min** (lignes 80–81) : la source le liste séparément de Brazilian $65 et Bikini $60. Il est maintenant affiché comme soin distinct, sans affirmer qu'il remplace ou est remplacé par les autres. La relation exacte entre les trois offres reste à confirmer.
2. **Durées manquantes** : Brazilian, Bikini, séries une zone, Body Wrapping, Celebration et séances des programmes correctifs. Les 90 min multi-zones et 45 min Foot Detox sont présentées par séance ; faire confirmer cette lecture pour les forfaits.
3. **Prix consultation virtuelle** et méthode de devis/majoration du brightening dos à partir de $350.
4. **Retrait professionnel de cérumen / ear candling** : le retrait de cérumen reste une inclusion du Celebration Glow. Ear Candling est maintenant une catégorie avec un soin à prix sur demande et durée à confirmer ; le protocole, la qualification et l'admissibilité restent à confirmer. Ne pas présenter les deux pratiques comme équivalentes.
5. **Fragment cuir chevelu** (417–419) : commence au milieu d'une phrase (« buildup, razor bumps, or ingrown hairs from head shaving »). Aucun nom de soin, tarif, durée ou description complète. Ne pas créer de service à partir de ce fragment. Conserver la précaution : peau intacte/non inflammatoire ; infections, plaies, irritation sévère ou suspicion d'inflammation à évaluer avant exfoliation ; aucune détoxification médicale des follicules ni guérison de chute de cheveux/pellicules/folliculite.
6. **Memberships** : modalités de résiliation après trois mois, facturation/renouvellement, soins exclus/éligibles, fréquence de l'Express Facial, deux modalités proposées, règles crédits anniversaire/invité et application des reports. Rien de plus que les termes fournis n'est promis.
7. **Programmes** : kit domicile garanti ou conditionnel ? La source le place dans « Your Program May Include » ; conserver le conditionnel jusqu'à confirmation. Durées/expiration et modalités d'usage des forfaits à préciser.
8. Valider les traductions ES, allégations professionnelles et textes légaux ; traduire le catalogue historique séparément si souhaité.
9. La maquette logo plus visible / or-moutarde / ivoire chaud a été appliquée au thème réel : logo agrandi (48 px mobile / 64 px desktop), palette ivoire et moutarde. Confirmer le libellé court de navigation destiné à remplacer Maison, si le souhait dépasse le titre de page et « Our Story ».

## Vérification exécutée

| Commande / contrôle | Résultat |
| --- | --- |
| `npm test` avant corrections | 12/12 passent. |
| Tests RED puis GREEN ciblés | Publics/bénéfices manquants ; mauvaise étiquette « Limited time » ; headline/CTA source absent ; titre Maison absent. Échecs d'assertion observés puis corrigés. |
| `npm test` après corrections | **16/16 passent**, zéro échec. Tests catalogue exact, données historiques, traductions ajoutées, SSR des pages et memberships/politiques, formats prix/durée, protection checkout simulée. |
| `npm run build` avant et après corrections | **Succès**, Next.js 16.2.9 / Turbopack, TypeScript et génération **141/141** pages. |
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
