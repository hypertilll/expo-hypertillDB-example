# Hypertill Book Reader Demo

This is a simple Expo app that exercises the real `@hypertill/db` package with books, chapters, book notes, and chapter notes.

## App flow

- `Books` screen: create, edit, delete books and jump to the other screens
- `Chapters` screen: manage chapters for one book
- `Notes` screen: manage book notes and chapter notes for one book

## DB layout

The demo database code is split under `src/db`:

- `constants.ts`, `types.ts`, `helpers.ts`
- `models.ts`, `schema.ts`, `database.ts`, `queries.ts`
- `actions.ts`, `seed.ts`, `index.ts`

## Local workspace setup

1. Build the package:

```bash
cd ../hypertillDB
npm run pack:dist
```

2. Install the app dependencies:

```bash
cd ../hypertill-book-reader-demo
npm install
```

3. Run the demo:

```bash
npm run typecheck
npm run android
npm run ios
```

The app currently consumes the packed local npm tarball from `../hypertillDB/hypertill-db-0.0.1.tgz`. Once `@hypertill/db@0.0.1` is published to npm, replace the local file dependency in `package.json` with the registry version and keep the same Expo commands.
