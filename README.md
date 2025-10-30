# React Component Library
## Tech stack
- React + TypeScript
- Vite 
- Storybook(React Vite)
- ESLint


## Getting started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app:
   ```bash
   npm run dev
   ```
   The app will start with Vite.
3. Run Storybook:
   ```bash
   npm run storybook
   ```
   Storybook will start on port 6006 by default.

## Available scripts
- `npm run dev`: Start Vite dev server
- `npm run build`: Type-check and build the app
- `npm run preview`: Preview the production build
- `npm run lint`: Run ESLint
- `npm run lint:fix`: Automatically fix ESLint errors.
- `npm run format`: Format all code with Prettier.
- `npm run storybook`: Start Storybook in dev mode
- `npm run build-storybook`: Build static Storybook

## Components
This repository contains 3 main components under src/components. Each component has corresponding stories.

- `Input`
Stories: `Text`, `Password`, `Clearable`, `Number`,`Password With Clearable`.

- `Sidebar`
Stories: `One Level Menu`, `Two Level Nested Menu`

- `Toast`
Stories: `Success`, `Error`, `Warning`, `Long Duration`, `Manual Dismiss Only`, `No Close Button`.



## Screenshots of Components

### General view of Storybook

![Storybook UI](screenshots/general-storybook.jpg)

---

### Input Component

The "Input" component supports different types, clearing, and toggling password visibility.

State "Text" 
![Input component text state](screenshots/text.jpg)
---
State "Password" 
![Input component Password state](screenshots/password.jpg)
---
State "Clearable" 
![Input component Clearable state](screenshots/clearable.jpg)
---
State "Number" 
![Input component Number state](screenshots/number.jpg)
---
State "Password With Clearable" 
![Input component Password With Clearable state](screenshots/password-clearable.jpg)
---

### Toast Component

"Toast" component for notifications (e.g. "success" and "error").

State "Success" 
![Toast component Success state](screenshots/Success.jpg)
---
State "Error" 
![Toast component Error state](screenshots/Error.jpg)
---
State "Warning" 
![Toast component Warning state](screenshots/Warning.jpg)
---
State "Long Duration" 
![Toast component Long Duration state](screenshots/Long_Duration.jpg)
---
State "Manual Dismiss Only" 
![Toast component Manual Dismiss Only state](screenshots/Manual_Dismiss_Only.jpg)
---
State "No Close Button" 
![Toast component No Close Button state](screenshots/No_Close_Button.jpg)
---

### Sidebar Menu Component

A right-side drop-down menu with support for nested accordions.

State "One Level Menu" 
![Toast component One Level Menu state](screenshots/One_level_Menu.jpg)
---
State "Two Level Nested Menu" 
![Toast component Two Level Nested Menu state](screenshots/Nested_Menu.jpg)
---