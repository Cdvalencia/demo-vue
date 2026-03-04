# Esqueleto — Vue

Backoffice base: login, dashboard, CRUD de usuarios. Datos en localStorage. Layout con sidebar colapsable. SCSS + Iconify.

## Stack

- **Vue 3** + **Vite** + TypeScript
- **Vue Router** (rutas anidadas, guards)
- **sass** (SCSS)
- **iconify-icon** (web component)

## Comandos

```bash
npm install
npm run dev    # http://localhost:5173
npm run build
npm run preview
```

## Estructura

- `src/composables/useAuth.ts` — auth y guard de rutas
- `src/layouts` — AuthLayout, AdminLayout
- `src/views` — LoginView, DashboardView, UsersListView, UserFormView
- `src/services` — usersService (localStorage), sessionStorage
- `src/styles/util` — variables, base, mixins SCSS

## Credenciales (login simulado)

Cualquier email y contraseña. Sesión en `localStorage`. Usuarios en `esqueleto_users`.

## IDE

[VS Code](https://code.visualstudio.com/) + [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar). Ver [Vite Config](https://vite.dev/config/) para personalizar.
