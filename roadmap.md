# Tonight FR — feuille de route active

## Langue conservée sur les pages publiques et Pro — 29 novembre 2026
- [x] Mémoriser la sélection dans le navigateur, avec français par défaut et tolérance au stockage bloqué ; conserver les contenus encore français sans traduction supplémentaire.
- [x] Règle : la langue choisie reste mémorisée entre les pages, même si certains textes restent français. Accueil, Carte et menu suivent le contexte ; Agenda et Pro ne le réinitialisent pas. Le sélecteur indépendant des fiches soirée a aussi été rattaché au contexte. Explorer, Profil, connexion et Favoris gardent leurs textes français sans modifier la préférence ; aucun changement de traduction demandé. Aucun traitement serveur ne gère cette préférence navigateur.
- [x] Aperçu téléphone 402 px et ordinateur 1280 px : anglais/allemand conservés sur accueil → Carte → Agenda → Espace Pro → accueil et après rechargements, zéro erreur navigateur. Espace Pro testé uniquement déconnecté : session personnelle indisponible ; aucun compte de test créé sans autorisation d’écriture. Revue du diff depuis `c3e93d20e407b2e70c5e3844078d2c5c88e5ee6f` ; Vitest 57/57, lint ciblé zéro erreur et un avertissement Fast Refresh préexistant, compilation automatique OK ; aucune donnée, secret ni publication modifié. Lint global et Pro connecté non exécutés.

## Correction ciblée du menu multilingue — 29 novembre 2026
- [x] Reproduire le défaut dans l’aperçu : titre anglais, menu français.
- [x] Partager la langue entre accueil, Carte et menu permanent sans écriture en base.
- [x] Vérifier français/anglais/allemand et navigation sur téléphone (402 px) et ordinateur (1280 px) : langue conservée, même menu permanent, aucune erreur navigateur ; Vitest 49/49, compilation automatique OK. Lint du nouveau fichier : zéro erreur, un avertissement Fast Refresh ; lint global non relancé. Aucune publication.

## Second rapprochement du brouillon — 16 novembre 2026
- [x] Restaurer 46 chemins propres au brouillon à l'identique via l'outil officiel ; rapprocher `AGENTS.md`, `package.json`, `roadmap.md` et `src/routes/event.$id.tsx` avec `3ce3827de2ac`.
- [x] Conserver les images de partage et leur liste explicite d'événements, tout en réintégrant le bouton Pass et son erreur non sensible ; aucun choix du brouillon abandonné.
- [x] Conserver `qrcode.react` et la version de configuration 2.27.1 ; aucune installation demandée, aucune migration appliquée, aucun secret consulté, aucune acceptation ni publication.
- [x] Contrôles de ce second rapprochement : `bun test` et `bunx vitest run` **46/46**, 8 fichiers ; compilation automatique **OK**. `lovable drafts verify` : **needs_review**, aucun chemin `dropped` ; contenus manuels de `AGENTS.md`, `roadmap.md`, `src/routes/event.$id.tsx` contrôlés avec les deux versions.
- Lint et navigateur non relancés pendant ce second rapprochement ; leurs résultats précédents ne constituent pas une nouvelle validation. Parcours Pass réel toujours non vérifié ; aucune livraison distante prouvée, aucune correction volontairement écartée.

## Mise à jour du brouillon — 16 novembre 2026
- [x] Rapprocher les corrections du brouillon avec la version `03e8c2ca991d`, sans acceptation ni publication ; [preuves et arbitrages](docs/learning-log/2026-11-16-draft-refresh.md).
- [x] Préserver le Pass, ses fichiers de migration existants, les protections de maintenance et les corrections SEO ; aucune migration exécutée pendant ce rapprochement.
- [x] Vérifications : Bun et Vitest 44/44 ; pages publiques desktop/mobile et deux sitemaps HTTP 200 ; compilation automatique OK.
- [ ] Lint global : 815 erreurs et 7 avertissements, principalement formatage ; à traiter dans un lot dédié, pas par réécriture générale ici.
- [ ] Parcours Pass multi-comptes, transfert et entrée réelle : non vérifiés ici ; conserver ce blocage avant validation opérationnelle.

## Brouillon sécurité — 5 novembre 2026
- [x] A1 : retrait ciblé du cache ; tests passants, installation réelle ancienne non testée.
- [x] A2 : robots, sitemap racine paginé et métadonnées corrigés ; titre/image événementiels issus des données restent un lot séparé.
- [x] A3 : métadonnées PR #3 vérifiées ; `.env` absent du SHA distant, suivi local inchangé.
- [x] B : imports privilégiés après autorisation, refus 401 et protections réseau testés sans base ; DNS/RLS effectifs non validés.
- [x] C/D : références examinées, aucune suppression prouvée ; pages publiques desktop/mobile contrôlées sans écritures. Lint global reste bloqué par 671 erreurs de formatage, six avertissements.
- [x] E : README et [rapport/PR](docs/learning-log/2026-11-05-draft-security.md), 35 tests réussis, dernière compilation automatique OK.
- [ ] Livraison distante : propriétaire doit mettre à jour les branches existantes ; aucun accès écriture établi, aucun doublon à créer.
- [ ] Hors périmètre : tests multi-comptes/RLS, rotation, sauvegarde, migration, fusion et publication ; nécessitent autorisation séparée.

## Images de partage des événements — 16 novembre 2026

- [x] Composer une image JPEG 1200 × 630 pour chacun des deux événements publics observés, avec ses informations réelles et le visuel de sa fiche (photo inaccessible : même secours local).
- [x] Relier chaque fiche à son image OG/Twitter : deux fiches HTTP 200, deux images JPEG HTTP 200, 1200 × 630, environ 58–63 Ko ; OG/Twitter identiques. Tests `bunx vitest run` : 33/33 ; `bun run lint` : échec global, 637 erreurs et 6 avertissements (fichiers de cette passe normalisés uniquement). Construction automatique Lovable OK ; aucun build manuel, aucune publication ni écriture en base.
- Les futurs événements nécessiteront une nouvelle image ; aucune génération automatique ni donnée métier n’est ajoutée dans cette passe.

## Passe Lovable du 7 novembre 2026 — sans publication

- [x] Corriger et tester le remplacement du worker historique, sans caches ni workers étrangers touchés : navigateur isolé, suppression exacte de `tonight-v1`, worker étranger et caches voisins préservés, aucune navigation automatique.
- [x] Vérifier les noms serveur `SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY`, conformes au client généré (aucune valeur lue).
- [x] Vérifier par SELECT des catalogues : RLS events active, SELECT public `true`, accès anon autorisé ; aucun filtre de publication inventé.
- [x] Restaurer l’image sociale locale sur l’accueil : copie adaptée 1200 × 630 dans `public/og-tonight.jpg`, HTTP 200, OG/Twitter identiques.
- [x] Vérifications exécutées : `bunx vitest run` (31/31), `bun run lint` (échec : 664 erreurs, 6 avertissements), construction automatique Lovable OK ; sitemap racine et ancien chemin HTTP 200, 9 URLs, aucune erreur de page observée.
- [ ] Corriger le lint global dans une passe dédiée ; les corrections de cette passe ne valent pas validation complète de production.
- [ ] Validation publiée des installations anciennes : bloquée par l’interdiction de publication, conservée pour une intervention autorisée ultérieure.

## Passe Lovable du 6 novembre 2026 — sans publication

- [x] Relire l’architecture et vérifier SEO, langues, cache et configuration existante.
- [ ] Corriger les défauts confirmés de métadonnées et exposer le sitemap à la racine.
- [ ] Neutraliser le cache applicatif dangereux en préservant l’ajout à l’écran d’accueil.
- [ ] Exécuter tests et lint, contrôler l’aperçu et le résultat de construction automatique.
- [ ] Synchronisation GitHub et préparation Cloudflare : actions suivantes, non exécutées ici.


- [x] Vérifier en lecture seule la référence locale, les tables, RLS, rôles et contrainte propriétaire.
- [x] Créer les neuf documents de référence français et les règles documentaires de gouvernance.
- [x] Contrôler les liens, le périmètre des fichiers créés et l’absence de formats sensibles recherchés.
- [x] Observer un commit documentaire local créé automatiquement par Lovable.
- [x] Confirmer la livraison GitHub — vérification hors de Lovable : `main` contient `a912595c95fbb3b31a6b021feb8f04cdeaa32d89` (« Added 9 docs, 2 governance ») ; README, état actuel et suivi lus directement.
- [x] Confirmer la branche distante `backup/pre-execution-2026-11-03` — créée avant la documentation depuis `a05116ed6e0471b0796a72577635ab01fd9fa78c` ; point de restauration du code initial, sans les nouveaux documents si elle n’a pas bougé, ni sauvegarde des données.
- [x] Cadrage stratégique validé — vision produit et décision 0003 documentées.

## Phase 1 — sécurisation et compréhension (en cours)

- [x] (a) Runtime identifié : base Lovable Cloud. Ouvert : deux projets Supabase externes inactifs non rapprochés (aucune action).
- [ ] (b) Réconcilier les migrations — en cours : 17/17 + 3/3 appariées ; écarts caractérisés et schéma comparé ; restent tâches planifiées hors migration (import non planifié) et test de `has_role` avec comptes réels.
- [ ] (c) Plan de sauvegarde — **procédure préparée, exécution non faite** ([backup-plan](docs/runbooks/backup-plan.md)).

Risques issus de (b) : robots d’import absents en base (import automatique non planifié) ; tâches planifiées créées ou retirées hors migration ; droit d’exécution de `has_role` à tester avec de vrais comptes.
- [ ] (d) Examiner le secret historique sans le révéler et préparer une rotation contrôlée séparée.

Aucune action sensible (migration, données, permissions, secret, connexion, paiement, publication) sans autorisation explicite.
## Sécurité production (4 nov. 2026)
- [x] backfill-images protégé + garde-fou de téléchargement (tests 25/25)
- [x] ingest / sync-cron-secret : jeton à temps constant, erreurs masquées ; sitemap sans accès élevé
- [x] `.gitignore` exclut `.env` ; `.env.example` (noms seulement)
- [x] Audit RLS lecture seule : docs/architecture/security-audit.md
- [ ] Propriétaire : branche de secours + protection de main ; retirer `.env` du dépôt GitHub
- [ ] Rotation CRON_SECRET (accord séparé)
- [ ] Restreindre la mise à jour de table_requests à `status` (migration, après snapshot + export)
- [ ] Revérifier les GRANT

## Soirées Pro sur la carte — 29 novembre 2026
- [x] Adresse et position GPS ajoutées automatiquement pour les clubs répertoriés ; clubs inconnus : agenda seulement, aucune position devinée.
