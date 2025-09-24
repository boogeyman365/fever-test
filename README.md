# 🐾 FeverPets

**FeverPets®** is a frontend project originally created as part of Fever's Code Challenge for frontend developers.
This version has been fully developed by **Oscar Establie**.

The goal of FeverPets is to provide a fun and interactive way to explore pets 🐶🐱, view their details, and even discover the **Pet of the Day**.
The app is built with **Angular 19** and consumes the public FeverPets API directly.

---

## ✨ Features (v1.0)

- **Home Page**
  - Displays a list of pets with their basic info and thumbnail.
  - Allows sorting by weight, height, length, name, or kind.

- **Detail Page**
  - Accessible by clicking a pet in the home list.
  - Shows a larger photo and all details, including the description.
  - Supports navigation back to the home page.

- **Pet of the Day**
  - Picks one random pet each calendar day.
  - The chosen pet remains the same for the whole day using `localStorage`.

- **Navigation**
  - Sorting applied in the home page is preserved when navigating back from the detail page.

---

## ⚙️ Installation and usage

Clone the repository and install dependencies:

```bash
npm install
```

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.


## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```
