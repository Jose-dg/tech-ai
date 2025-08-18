# Tech AI - Aplicación Financiera

Este es un proyecto de aplicación financiera desarrollado con [Next.js](https://nextjs.org/) que proporciona un dashboard completo para la gestión y análisis de datos financieros.

## Características

- **Dashboard Financiero**: Interfaz completa para visualización de KPIs financieros
- **Análisis de Créditos**: Sistema de análisis y gestión de créditos
- **Control de Riesgos**: Herramientas para evaluación y control de riesgos
- **Insights Ejecutivos**: Dashboard ejecutivo con métricas clave
- **Gestión de Transacciones**: Sistema de seguimiento de transacciones
- **Interfaz Responsiva**: Diseño adaptativo para desktop y móvil

## Tecnologías Utilizadas

- **Next.js 14**: Framework de React con App Router
- **TypeScript**: Tipado estático para mayor robustez
- **Tailwind CSS**: Framework de CSS utilitario
- **Shadcn/ui**: Componentes de UI modernos
- **NextAuth.js**: Autenticación y autorización
- **React Query**: Gestión de estado del servidor

## Instalación

1. Clona el repositorio:
```bash
git clone <tu-nuevo-repositorio>
cd tech-ai
```

2. Instala las dependencias:
```bash
npm install
# o
yarn install
```

3. Configura las variables de entorno:
```bash
cp .env.example .env.local
```

4. Ejecuta el servidor de desarrollo:
```bash
npm run dev
# o
yarn dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.

## Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── (auth)/            # Rutas de autenticación
│   ├── (root)/            # Rutas principales
│   └── api/               # API routes
├── components/            # Componentes reutilizables
├── hooks/                 # Custom hooks
├── lib/                   # Utilidades y configuraciones
├── providers/             # Providers de contexto
└── types/                 # Definiciones de tipos TypeScript
```

## Scripts Disponibles

- `npm run dev` - Ejecuta el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Ejecuta la aplicación en modo producción
- `npm run lint` - Ejecuta el linter

## Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Contacto

Para preguntas o soporte, por favor abre un issue en el repositorio.
