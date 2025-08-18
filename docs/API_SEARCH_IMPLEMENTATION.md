# Implementación de Búsqueda de Créditos - Cumplimiento con API

## 📋 **Resumen de Cambios**

Se ha actualizado la implementación de búsqueda de créditos para cumplir fielmente con la especificación del API. Los cambios principales incluyen:

### **1. Nuevas Funciones Disponibles**

#### **`fetchFilteredCredits` (Función Principal)**
```typescript
import { fetchFilteredCredits, CreditFilterParams } from "../actions/get-filter-credits";

const filters: CreditFilterParams = {
  search: "Maria Daniela",           // Búsqueda combinada
  first_name: "Maria",               // Nombre específico
  last_name: "Daniela",              // Apellido específico
  phone_number: "123456789",         // Teléfono
  label: "Restaurante",              // Etiqueta
  state: "active",                   // Estado del crédito
  is_in_default: false,              // En mora
  morosidad_level: "on_time",        // Nivel de morosidad
  periodicity_days: 30,              // Periodicidad en días
  periodicity_id: "uuid-here"        // ID de periodicidad
};

const results = await fetchFilteredCredits({
  filters,
  accessToken: "your-jwt-token"
});
```

#### **`smartSearchCredits` (Recomendada para Búsquedas)**
```typescript
import { smartSearchCredits } from "../actions/get-filter-credits";

// Maneja automáticamente nombres con espacios
const results = await smartSearchCredits({
  query: "Maria Daniela",  // ✅ Recomendado para nombres con espacios
  accessToken: "your-jwt-token"
});
```

#### **`advancedFilterCredits` (Para Filtros Específicos)**
```typescript
import { advancedFilterCredits } from "../actions/get-filter-credits";

const results = await advancedFilterCredits({
  name: "Maria Daniela",           // Separa automáticamente nombre y apellido
  label: "Restaurante Pinto",      // Etiqueta específica
  state: "pending",                // Estado específico
  isInDefault: false,              // No en mora
  periodicityDays: 30,             // Periodicidad de 30 días
  morosidadLevel: "on_time",       // A tiempo
  accessToken: "your-jwt-token"
});
```

### **2. Componentes Actualizados**

#### **Componentes Móviles Actualizados:**
- `src/components/mobile/searchID.tsx` ✅
- `src/components/mobile/secondsidebar.tsx` ✅
- `src/components/mobile/secondsidebar2.tsx` ✅
- `src/components/mobile/secondsidebar3.tsx` ✅

#### **Nuevo Componente de Ejemplo:**
- `src/components/mobile/advanced-search-example.tsx` ✅

## 🎯 **Mejores Prácticas Implementadas**

### **1. Para Nombres con Espacios**
```typescript
// ✅ RECOMENDADO - Usar smartSearchCredits
const results = await smartSearchCredits({
  query: "Maria Daniela",
  accessToken
});

// ✅ ALTERNATIVO - Usar búsqueda combinada
const results = await fetchFilteredCredits({
  filters: { search: "Maria Daniela" },
  accessToken
});

// ❌ NO RECOMENDADO - Separar manualmente
const results = await fetchFilteredCredits({
  filters: { 
    first_name: "Maria", 
    last_name: "Daniela" 
  },
  accessToken
});
```

### **2. Para Búsquedas Específicas**
```typescript
// ✅ Para etiquetas específicas
const results = await fetchFilteredCredits({
  filters: { label: "Restaurante Pinto" },
  accessToken
});

// ✅ Para estados específicos
const results = await fetchFilteredCredits({
  filters: { 
    state: "pending", 
    is_in_default: false 
  },
  accessToken
});
```

### **3. Para Filtros Múltiples**
```typescript
// ✅ Combinar búsqueda con filtros
const results = await fetchFilteredCredits({
  filters: {
    search: "Maria",
    state: "active",
    periodicity_days: 30,
    is_in_default: false
  },
  accessToken
});
```

## 🔧 **Parámetros de Filtrado Disponibles**

### **Filtros de Usuario**
| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `first_name` | string | Nombre del cliente (búsqueda parcial) | `"Maria"` |
| `last_name` | string | Apellido del cliente (búsqueda parcial) | `"Daniela"` |
| `phone_number` | string | Número de teléfono (búsqueda parcial) | `"123456789"` |
| `label` | string | Etiqueta del cliente (búsqueda parcial) | `"Restaurante"` |

### **Filtros de Periodicidad**
| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `periodicity_days` | number | Días de la periodicidad (exacto) | `30` |
| `periodicity_id` | UUID | ID de la periodicidad (exacto) | `"uuid-here"` |

### **Filtros de Estado**
| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `is_in_default` | boolean | Si está en mora | `true` |
| `morosidad_level` | string | Nivel de morosidad (exacto) | `"mild_default"` |
| `state` | string | Estado del crédito (exacto) | `"pending"` |

### **Búsqueda Combinada**
| Parámetro | Tipo | Descripción | Ejemplo |
|-----------|------|-------------|---------|
| `search` | string | Búsqueda en múltiples campos | `"Maria Daniela"` |

## 📱 **Implementación en Componentes Móviles**

### **Ejemplo de Uso en React Component**
```tsx
import React, { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { smartSearchCredits } from '../../../actions/get-filter-credits';

export default function SearchComponent() {
  const { data: session } = useSession();
  const accessToken = session?.accessToken;
  
  const [searchQuery, setSearchQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setIsLoading(true);
    try {
      const searchResults = await smartSearchCredits({
        query: searchQuery,
        accessToken,
      });
      setResults(searchResults);
    } catch (error) {
      console.error('Error searching credits:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Buscar por nombre, etiqueta, etc..."
      />
      <button onClick={handleSearch} disabled={isLoading}>
        {isLoading ? 'Buscando...' : 'Buscar'}
      </button>
      
      {/* Mostrar resultados */}
      <div>
        {results.map(credit => (
          <div key={credit.uid}>
            <h3>{credit.user.first_name} {credit.user.last_name}</h3>
            <p>Estado: {credit.state}</p>
            <p>Monto: ${credit.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## 🚀 **Migración de Código Existente**

### **Antes (Código Legacy)**
```typescript
// ❌ Código anterior
const results = await fetchFilteredCredits({
  search: "Maria Daniela",
  startDate: "2024-01-01",
  endDate: "2025-12-31",
  accessToken,
});
```

### **Después (Código Actualizado)**
```typescript
// ✅ Código actualizado
const results = await smartSearchCredits({
  query: "Maria Daniela",
  accessToken,
});
```

### **Función de Compatibilidad**
```typescript
// ✅ Para mantener compatibilidad con código existente
import { fetchFilteredCreditsLegacy } from "../actions/get-filter-credits";

const results = await fetchFilteredCreditsLegacy({
  search: "Maria Daniela",
  startDate: "2024-01-01",
  endDate: "2025-12-31",
  accessToken,
});
```

## ⚠️ **Consideraciones Importantes**

### **1. Autenticación**
- Todas las funciones requieren un JWT token válido
- El token debe enviarse en el header `Authorization: Bearer <token>`

### **2. Manejo de Errores**
```typescript
try {
  const results = await smartSearchCredits({
    query: searchQuery,
    accessToken,
  });
  // Procesar resultados
} catch (error) {
  console.error('Error searching credits:', error);
  // Manejar error apropiadamente
}
```

### **3. Paginación**
- El API devuelve resultados paginados por defecto
- Usar `next` y `previous` para navegación
- Implementar scroll infinito si es necesario

### **4. Permisos por Usuario**
- **Super Admin:** Ve todos los créditos
- **Admin:** Ve todos los créditos
- **Vendedor:** Ve solo créditos que vendió
- **Cliente:** Ve solo sus créditos

## 🔍 **Casos de Uso Comunes**

### **1. Búsqueda por Nombre Completo**
```typescript
const results = await smartSearchCredits({
  query: "Maria Daniela",
  accessToken,
});
```

### **2. Búsqueda por Etiqueta**
```typescript
const results = await fetchFilteredCredits({
  filters: { label: "Restaurante Pinto" },
  accessToken,
});
```

### **3. Filtros Múltiples**
```typescript
const results = await fetchFilteredCredits({
  filters: {
    search: "Restaurante",
    state: "pending",
    is_in_default: false,
    periodicity_days: 30
  },
  accessToken,
});
```

### **4. Solo por Estado**
```typescript
const results = await fetchFilteredCredits({
  filters: { state: "active" },
  accessToken,
});
```

## 📊 **Monitoreo y Debugging**

### **Logs de Desarrollo**
```typescript
// En desarrollo, los componentes muestran información de debug
if (process.env.NODE_ENV === 'development') {
  console.log('Search query:', query);
  console.log('Filters applied:', filters);
  console.log('Results count:', results.length);
}
```

### **Métricas de Rendimiento**
- Tiempo de respuesta del API
- Número de resultados por búsqueda
- Frecuencia de uso de cada tipo de filtro

---

**Nota:** Esta implementación está optimizada para manejar búsquedas con espacios y caracteres especiales. La búsqueda combinada (`search`) es la opción más robusta para consultas complejas.
