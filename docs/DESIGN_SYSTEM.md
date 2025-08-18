# Sistema de Diseño - Patrones del AppSidebar

## Descripción

Este documento define los patrones de diseño adoptados del AppSidebar que deben aplicarse consistentemente en todo el proyecto para mantener la simetría visual.

## Patrones de Tipografía

### Tamaños de Texto
```css
/* Títulos principales */
text-2xl font-bold tracking-tight leading-tight

/* Títulos de sección */
text-lg font-semibold leading-tight

/* Títulos de tarjetas */
text-sm font-medium leading-tight

/* Texto de descripción */
text-sm text-muted-foreground leading-tight

/* Texto pequeño */
text-xs text-muted-foreground leading-tight
```

### Jerarquía de Tipografía
1. **Títulos principales**: `text-2xl font-bold`
2. **Títulos de sección**: `text-lg font-semibold`
3. **Títulos de componentes**: `text-sm font-medium`
4. **Descripciones**: `text-sm text-muted-foreground`
5. **Texto secundario**: `text-xs text-muted-foreground`

## Patrones de Espaciado

### Espaciado Vertical
```css
/* Espaciado entre elementos principales */
space-y-4

/* Espaciado entre elementos secundarios */
space-y-2

/* Espaciado mínimo entre elementos */
space-y-1

/* Padding de tarjetas */
p-4 md:p-8 pt-6
```

### Espaciado Horizontal
```css
/* Espaciado entre elementos en línea */
gap-2

/* Espaciado en botones */
mr-2

/* Padding de contenido */
px-4
```

### Altura de Componentes
```css
/* Altura estándar de botones */
h-8

/* Altura de inputs */
h-8

/* Altura de tabs */
h-10
```

## Patrones de Iconos

### Tamaños de Iconos
```css
/* Iconos estándar */
size-4

/* Iconos en botones */
size-4

/* Iconos en títulos */
size-4
```

### Posicionamiento de Iconos
```css
/* Iconos con texto */
flex items-center gap-2

/* Iconos en botones */
mr-2

/* Iconos centrados */
flex items-center justify-center
```

## Patrones de Colores

### Colores de Texto
```css
/* Texto principal */
text-foreground

/* Texto secundario */
text-muted-foreground

/* Texto de éxito */
text-green-600

/* Texto de error */
text-red-600
```

### Colores de Fondo
```css
/* Fondo de tarjetas */
bg-card

/* Fondo de sidebar */
bg-sidebar-primary

/* Fondo de variantes */
bg-green-50/50
bg-yellow-50/50
bg-red-50/50
```

### Bordes
```css
/* Bordes estándar */
border-border

/* Bordes de variantes */
border-green-200
border-yellow-200
border-red-200
```

## Patrones de Componentes

### Tarjetas (Cards)
```tsx
<Card className="border-border">
  <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
    <CardTitle className="text-sm font-medium leading-tight">
      Título
    </CardTitle>
  </CardHeader>
  <CardContent className="space-y-2">
    Contenido
  </CardContent>
</Card>
```

### Botones
```tsx
<Button 
  variant="outline" 
  size="sm" 
  className="h-8 text-sm"
>
  <Icon className="size-4 mr-2" />
  Texto
</Button>
```

### Inputs
```tsx
<Input 
  className="h-8 text-sm"
  placeholder="Placeholder"
/>
```

### Selects
```tsx
<Select>
  <SelectTrigger className="h-8 text-sm">
    <SelectValue placeholder="Seleccionar" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="option">Opción</SelectItem>
  </SelectContent>
</Select>
```

## Patrones de Layout

### Estructura de Página
```tsx
<div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
  {/* Header */}
  <div className="flex items-center justify-between space-y-2">
    <div className="space-y-1">
      <h2 className="text-2xl font-bold tracking-tight leading-tight">
        Título Principal
      </h2>
      <p className="text-sm text-muted-foreground leading-tight">
        Descripción
      </p>
    </div>
    <div className="flex items-center gap-2">
      {/* Botones de acción */}
    </div>
  </div>
  
  <Separator />
  
  {/* Contenido principal */}
  <div className="space-y-4">
    {/* Componentes */}
  </div>
</div>
```

### Grid de Tarjetas
```tsx
<div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
  <MetricCard />
  <MetricCard />
  <MetricCard />
  <MetricCard />
</div>
```

## Patrones de Interacción

### Estados de Hover
```css
/* Hover en tarjetas */
hover:shadow-sm

/* Hover en botones */
hover:bg-accent

/* Transiciones */
transition-all duration-200
```

### Estados de Loading
```tsx
<div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
```

## Aplicación en Componentes

### MetricCard
- Título: `text-sm font-medium text-muted-foreground leading-tight`
- Valor: `text-2xl font-bold leading-tight`
- Descripción: `text-xs text-muted-foreground leading-tight`
- Iconos: `size-4 text-muted-foreground`

### ChartContainer
- Título: `text-sm font-medium leading-tight`
- Descripción: `text-xs text-muted-foreground leading-tight`
- Controles: `h-8 text-sm`
- Iconos: `size-4`

### FilterPanel
- Título: `text-sm font-medium leading-tight`
- Labels: `text-sm font-medium`
- Inputs: `h-8 text-sm`
- Botones: `h-8 text-sm`

## Beneficios

1. **Consistencia Visual**: Todos los componentes siguen el mismo patrón
2. **Mantenibilidad**: Cambios centralizados en un sistema
3. **Escalabilidad**: Fácil agregar nuevos componentes
4. **Accesibilidad**: Jerarquía clara de información
5. **Responsive**: Funciona en todos los dispositivos

## Implementación

Para aplicar estos patrones en nuevos componentes:

1. Usar las clases CSS definidas
2. Seguir la estructura de componentes
3. Mantener la jerarquía de tipografía
4. Aplicar espaciado consistente
5. Usar iconos del tamaño correcto
6. Mantener colores del sistema
