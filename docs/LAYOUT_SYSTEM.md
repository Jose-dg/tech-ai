# Sistema de Layout Global

## Descripción

Se ha implementado un sistema de layout global que incluye el header con breadcrumb y sidebar en todos los componentes de la aplicación.

## Estructura

### Componentes Principales

1. **`src/components/layout/app-layout.tsx`**
   - Layout principal que incluye SidebarProvider, AppSidebar, Header y SidebarInset
   - Se aplica automáticamente a toda la aplicación desde `src/app/layout.tsx`

2. **`src/components/layout/header.tsx`**
   - Componente de header reutilizable con SidebarTrigger y Breadcrumb
   - Se renderiza automáticamente en todas las páginas

3. **`src/hooks/use-breadcrumb.tsx`**
   - Hook de Zustand para manejar el breadcrumb dinámicamente
   - Permite actualizar el breadcrumb desde cualquier componente

## Uso

### Breadcrumb Dinámico

Para actualizar el breadcrumb en una página específica:

```typescript
import { useBreadcrumb } from "@/hooks/use-breadcrumb";

function MyPage() {
  const { setItems } = useBreadcrumb();

  useEffect(() => {
    setItems([
      { label: "Dashboard", href: "/dashboard" },
      { label: "Mi Página", isCurrent: true }
    ]);

    // Limpiar al desmontar
    return () => {
      setItems([
        { label: "Building Your Application", href: "#" },
        { label: "Data Fetching", isCurrent: true }
      ]);
    };
  }, [setItems]);

  return <div>Contenido de la página</div>;
}
```

### Estructura de Breadcrumb

```typescript
interface BreadcrumbItem {
  label: string;        // Texto a mostrar
  href?: string;        // Enlace (opcional)
  isCurrent?: boolean;  // Si es la página actual
}
```

### Ejemplo de Uso en Insights

```typescript
// En src/app/(root)/(dashboard)/insights/page.tsx
useEffect(() => {
  setItems([
    { label: "Dashboard", href: "/dashboard" },
    { label: "Insights & Analytics", isCurrent: true }
  ]);
}, [setItems]);
```

## Beneficios

1. **Consistencia**: Header y sidebar en todas las páginas
2. **DRY**: No hay duplicación de código
3. **Mantenibilidad**: Cambios centralizados en un lugar
4. **Flexibilidad**: Breadcrumb dinámico por página
5. **Responsive**: Funciona en desktop y móvil

## Configuración

El layout se aplica automáticamente desde `src/app/layout.tsx`:

```typescript
export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Providers>
          <AppLayout>
            {children}
          </AppLayout>
        </Providers>
      </body>
    </html>
  );
}
```

## Notas Importantes

- El header solo se muestra en desktop (clase `hidden md:block`)
- El sidebar es responsive y se adapta automáticamente
- El breadcrumb se limpia automáticamente al navegar entre páginas
- Todos los componentes heredan automáticamente el layout
