# Rick & Morty Characters

Esta aplicación consiste en una prueba técnica cuyo objetivo es, mostrar información relacionada con los personajes de la serie animada Rick & Morty.

## 1) Como ejecutar el proyecto

### Requisitos
- Node.js
- npm

### Instalación de dependencias y ejecución
```bash
npm install
npm run dev
```

Abre la URL que se mostrará en el terminal para visualizar la página principal.

## 2) Arquitectura y decisiones técnicas
### Tecnologías utilizadas
- React (Vite)
- React Router (navegación)
- CSS Modules (para evitar conflictos de estilo y mejorar el mantenimiento)
- Fetch API (peticiones HTTP)

### Estructura general del proyecto
```text
src/
├── api/
│   └── Configuración y llamadas a la API facilitada
│
├── assets/
│   └── Recursos utilizados
│
├── components/
│   ├── CharacterCard/
│   │   └── Tarjeta resumen de personaje para el listado principal
│   ├── CharacterPreview/
│   │   └── Vista previa de información del personaje
│   ├── FiltersBar/
│   │   └── Barra de filtros y búsqueda por nombre, especie y localización)
│   ├── Layout/
│   │   └── Componentes de layout general
│   ├── Pagination/
│   │   └── Componente de paginación
│   └── ResidentsList/
│       └── Listado de residentes de una localización (vecinos planetarios)
│
├── hooks/
│   └── Hooks personalizados para la gestión y obtención de datos
│
├── pages/
│   ├── CharacterDetailPage/
│   │   └── Página de detalle del personaje
│   └── CharactersPage/
│       └── Página principal (listado de personajes)
│
├── styles/
│   └── Estilos globales
│
└── utils/
│   └── Funciones utilitarias y helpers
```
### Enrutado
- `/` → Listado de personajes
- `/character/:id` → Detalles de personaje y vecinos planetarios

## 3) Posibles mejoras
- Autocompletado de filtros y criterios de ordenación para el listado de personajes.
- Historial de personajes visitados.
- Carga por lotes de vecinos planetarios.
- Revisión de accesibilidad para modo de lectura fácil y lectores de pantalla.
- Adaptación de componentes a dispositivos con distintas resoluciones.
- Mejora del componente de paginación (pie del listado de personajes):
  - Añadir botones de primera y última página.
  - Mostrar un listado de páginas disponibles.
- Selección del número de elementos por página en el listado de personajes.

## 4) Detalles a destacar
### Desarrollos adicionales
- Paginación del listado de personajes en la página principal.
- Previsualización de información de un personaje al pasar el cursor por encima en la página principal.
- El estado de los filtros y paginación se sincroniza con la URL.
### Limitaciones conocidas
- Podría optimizarse el rendimiento del listado de personajes si la API devolviera páginas en lugar de un listado completo.
- Los filtros a utilizar por la API son bastante limitados, lo que dificultaría filtros de búsqueda más complejos.
