Voici la feuille de route technique pour développer l'API.

### 1. Initialisation & Configuration

* [x] Générer le projet NestJS (`nest new api-qvema`).
* [x] Installer les dépendances : `@nestjs/typeorm typeorm mysql2 @nestjs/jwt @nestjs/passport passport passport-jwt bcrypt @types/bcrypt`.
* [ ] Configurer `@nestjs/config` pour charger les variables d'environnement (`.env`).
* [ ] Configurer la connexion TypeORM dans `app.module.ts`.
* [ ] Congigurer nestjs pour utiliser fastify
    
### 2. Modélisation de la Base de Données (Entities TypeORM)

* [ ] **User** : `id` (UUID), `email`, `password` (hash), `role` (Enum: entrepreneur, investor, admin).
* [ ] **Interest** : `id`, `name` (Ex: Tech, Écologie). Relation `ManyToMany` avec `User`.
* [ ] **Project** : `id`, `title`, `description`, `budget`, `category`. Relation `ManyToOne` (owner -> User).
* [ ] **Investment** : `id`, `amount`, `date`. Relations `ManyToOne` (investor -> User, project -> Project).

### 3. Sécurité & Authentification (AuthModule)

* [ ] Implémenter le hachage du mot de passe avec `bcrypt` dans le service d'inscription.
* [ ] Créer `POST /auth/register` (Public).
* [ ] Créer `POST /auth/login` avec signature et renvoi du token JWT.
* [ ] Configurer la `JwtStrategy` et créer le Guard d'authentification (`AuthGuard('jwt')`).
* [ ] Créer le décorateur custom `@Roles(...)`.
* [ ] Créer le Guard `RolesGuard` pour valider les permissions selon le payload du token.

### 4. Gestion des Utilisateurs et Intérêts (UsersModule & InterestsModule)

* [ ] `GET /interests` (Public) : Liste des catégories.
* [ ] `POST /users/interests` & `GET /users/interests` : Gérer la table de jointure User/Interests.
* [ ] `GET /users/profile` : Extraction des données via l'objet `req.user`.
* [ ] `PUT /users/profile` : Mise à jour du profil.

### 5. Gestion des Projets (ProjectsModule)

* [ ] `POST /projects` : Restreint via `@Roles('entrepreneur')`. Injection automatique de l'`ownerId` via le token.
* [ ] `GET /projects` & `GET /projects/:id` : Lecture accessible à tous les utilisateurs authentifiés.
* [ ] `PUT /projects/:id` & `DELETE /projects/:id` : Logique métier pour vérifier que `req.user.id === project.ownerId` (ou rôle Admin pour le DELETE).
* [ ] `GET /projects/recommended` : Requête TypeORM (QueryBuilder) pour filtrer les projets selon les intérêts liés au profil de l'investisseur.

### 6. Gestion des Investissements (InvestmentsModule)

* [ ] `POST /investments` : Restreint via `@Roles('investor')`.
* [ ] `GET /investments` : Retourne les investissements où `investorId === req.user.id`.
* [ ] `GET /investments/project/:id` : Vérifier que le demandeur est l'entrepreneur propriétaire du projet.
* [ ] `DELETE /investments/:id` : Annulation par l'investisseur.

### 7. Administration (AdminModule)

* [ ] Appliquer `@Roles('admin')` sur l'ensemble du contrôleur.
* [ ] `GET /admin/users` & `DELETE /admin/users/:id` : Gestion globale des comptes.
* [ ] `GET /admin/investments` : Vue globale de toutes les transactions.

### 8. Déploiement

* [ ] Écrire le `Dockerfile` multi-stage pour le build NestJS.
* [ ] Créer le `docker-compose.yml` (App + DB) si nécessaire.
* [ ] Pousser le code et configurer le déploiement continu sur ton instance Dokploy.