# <section>-<group-name> · Group <number> · CampusEats

BICS 3301 Cross-Platform Software Development, group project.

Base: CampusEats Week 5 starter.
Firebase project ID: <project-id>
Live URL: https://<project-id>.web.app (from v1.0)

## Members

| Matric               | Shop                | Feature      | Branch             | Folder                   |
| -------------------- | ------------------- | ------------ | ------------------ | ------------------------ |
| 2414722 (Setup lead) | Kafe Mahallah Asiah | <feature>    | feature-<name>     | src/features/<name>/     |
| 2414210              | Brew & Bites        | feature 2    | feature-allergens  | src/features/allergens/  |
| 2415952              | Campus Diner        | feature 9    | feature-favourites | src/features/favourites/ |
| 2415666              | Selera Pantai       | feature 12   | feature-ophours    | src/features/ophours     |
<<<<<<< Updated upstream
| <matric>             | <shop>              | <feature>    | feature-<name>     | src/features/<name>/     |
=======
>>>>>>> Stashed changes

## Run it

1. `npm install`
2. Copy `.env.example` to `.env.local` and paste the group's Firebase keys (from the group chat, never GitHub).
3. `npm run dev`

## Rules

- Never push to `main`: branch (`shop-<matric>`, `feature-<name>`, `fix-<what>`), pull request, a groupmate reviews and merges.
- Commit messages start with your matric: `[2414722] Ratings: add stars`.
- Every id you add keeps your matric prefix. Your feature lives in `src/features/<name>/`.
- Only the Setup lead deploys, from `main`.
