# Plantilla Web Profesional

Plantilla moderna para proyectos web con React, Vite y Tailwind CSS.

## Características

- Navbar responsivo con menú móvil slide-in
- Hero section moderno con gradientes
- Footer completo con enlaces y redes sociales
- Diseño mobile-first optimizado
- Animaciones y transiciones suaves
- Arquitectura limpia y escalable
- Custom hooks reutilizables
- Smooth scrolling entre secciones

## Stack Tecnológico

- **React 18+** - Librería de UI
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework de estilos utilitarios

## Estructura del Proyecto

```
src/
├── components/
│   ├── ui/              # Componentes reutilizables (botones, inputs, cards)
│   └── features/        # Componentes de funcionalidad (Navbar, Hero, Footer)
├── hooks/               # Custom hooks (useScrollPosition)
├── utils/               # Funciones utilitarias
├── constants/           # Constantes y configuración (navigation.js)
└── App.jsx             # Componente principal
```

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

El proyecto estará disponible en [http://localhost:5173](http://localhost:5173)

## Build para Producción

```bash
npm run build
```

## Personalización

### Cambiar el logo y nombre

Edita [src/constants/navigation.js](src/constants/navigation.js):

```javascript
export const LOGO_TEXT = 'LucasEJA';
```

### Modificar enlaces del navbar

Edita [src/constants/navigation.js](src/constants/navigation.js):

```javascript
export const NAV_LINKS = [
  { id: 1, label: 'Inicio', href: '#inicio' },
  // Agrega más enlaces aquí
];
```

### Personalizar colores

Edita [tailwind.config.js](tailwind.config.js) en la sección `theme.extend`:

```javascript
colors: {
  primary: '#2563eb',
  secondary: '#9333ea',
}
```

### Agregar nuevas secciones

Crea componentes en `src/components/features/` y agrégalos en [src/App.jsx](src/App.jsx).

## Mejores Prácticas Incluidas

- Componentes con responsabilidad única
- Nombres descriptivos y consistentes
- Imports organizados (externos, internos, relativos)
- Mobile-first responsive design
- Accesibilidad (ARIA labels, navegación por teclado)
- Performance optimizado (lazy loading, smooth animations)
- Código limpio y mantenible

## Guía de Desarrollo

Este proyecto sigue las mejores prácticas definidas en [agents.md](agents.md). Consulta ese archivo para entender completamente los estándares de código, patrones y principios arquitectónicos.

## Licencia

MIT

---

Desarrollado siguiendo principios de arquitectura limpia y mejores prácticas de desarrollo web moderno.

LucasEJA
