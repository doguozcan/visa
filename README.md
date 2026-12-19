# VISA

A modern starter kit for building applications with the VISA stack.

# Tech Stack

<table>
  <tr>
    <td>Backend</td>
    <td><a href="https://adonisjs.com">Adonis</a>. A backend-first, batteries-included, type-safe framework for building robust server-side applications.</td>
  </tr>

  <tr>
    <td>Frontend</td>
    <td><a href="https://vuejs.org">Vue</a>. An approachable, performant, and versatile framework for building reactive user interfaces.</td>
  </tr>

  <tr>
    <td>Bridge</td>
    <td><a href="https://inertiajs.com">Inertia</a>. A seamless bridge between Adonis and Vue, enabling SPA experiences with server-side routing.</td>
  </tr>

  <tr>
    <td>Components</td>
    <td><a href="https://shadcn-vue.com">Shadcn</a>. A collection of beautifully designed, accessible, and customizable UI components.</td>
  </tr>
</table>

# Screenshots

## Home

![Home page](docs/screenshots/home.png)

## Sign Up

![Sign up page](docs/screenshots/sign-up.png)

## Dashboard

![Dashboard page](docs/screenshots/dashboard.png)

## Server Error

![Server error page](docs/screenshots/server-error.png)

# Installation

## Initialize the project

```bash
npm init adonisjs@latest -- -K="doguozcan/visa" project
```

## Navigate to the project directory

```bash
cd project
```

## Execute seeders

```bash
node ace db:seed
```

## Start the development server

```bash
npm run dev
```

Sign in with the test user `johndoe@example.com` and the password `password`, or sign up to create a brand new account.
