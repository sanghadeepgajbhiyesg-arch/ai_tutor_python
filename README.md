# PyTutor

PyTutor is a beginner-focused Python learning prototype. It offers short lessons, topic-specific code exercises, shuffled practice and quiz questions, and in-browser learner progress.

## Features

- Ten Python topics, from variables and data types to lists, dictionaries, and debugging
- Learn, Practice, and Quiz modes
- Interactive code exercises with immediate feedback
- Randomized 10-question practice and quiz rounds
- Light/dark appearance and four color palettes
- Responsive learner dashboard and course home page
- Browser-based progress persistence
- Optional Google Sheets progress sync through Google Apps Script

## Screenshots

### Home - Light Appearance

![PyTutor home page in light appearance](public/screenshots/home-light.png)

### Variables Learning Mode

![PyTutor variables lesson with tutor chat](public/screenshots/learn-variables.png)

### Practice Mode

![PyTutor practice question with feedback](public/screenshots/practice-mode.png)

### Knowledge Check

![PyTutor quiz knowledge check](public/screenshots/knowledge-check.png)

### Home - Dark Appearance

![PyTutor home page in dark appearance with theme menu](public/screenshots/home-dark-theme.png)

## Run locally

Requirements: Node.js and npm. Dependency manifests are intentionally not included in this repository, so install the app's packages explicitly:

```sh
npm install --no-save react@^19.3.1 react-dom@^19.3.1 vite@^8.4.5 @vitejs/plugin-react@^6.3.1 oxlint@^1.98.0
npx vite --host 0.0.0.0
```

Create a production build with `npx vite build`, or check code with `npx oxlint`.

## Optional Google Sheets sync

1. Create a Google Sheet and add the contents of `google-apps-script.js` in its Apps Script project.
2. Deploy the script as a web app with access configured for your use case.
3. Copy `.env.example` to `.env.local` and set `VITE_GOOGLE_SHEETS_WEB_APP_URL` to the deployment URL.
4. Optionally set `VITE_GOOGLE_SHEETS_TAB` to your sheet tab name.
5. Restart the Vite development server.

Without this configuration, learner profile and progress remain saved in the current browser.

## Prototype note

Tutor chat uses guided sample responses in this prototype; it is not connected to a live AI model.
