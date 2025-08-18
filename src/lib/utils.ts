import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(date: Date): string {
  return date.toISOString();
}

export function convertAmoutFromMiliunits(amount: number) {
  return amount/1000
}

export function convertAmountToMiliunits(amount: number) {
  return Math.round(amount*100)
}

export function formatCurrency(value: number) {
  return Intl.NumberFormat("en-US", {
    style: "currency",
    currency: ""
  })
}

export function formatPercentage(
  value: number,
  options: { addPrefix?: boolean } = {
    addPrefix: false
  },
) {
  const result = new Intl.NumberFormat("en-US", {
    style: "percent",
  }).format(value/1000);

  if (options.addPrefix && value > 0){
    return `+${result}`;
  }

  return result;
}

export function getDuration(date1: Date, date2: Date) {
  const diff = Math.abs(date2.getTime() - date1.getTime())
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60
  const minutesString =
    remainingMinutes < 10 ? '0' + remainingMinutes : remainingMinutes
  return hours + ':' + minutesString
}

export function getDurationInMilliseconds(date1: Date, date2: Date) {
  return Math.abs(date2.getTime() - date1.getTime())
}

export function capitalizeFirstLetter(string: string | undefined | null): string {
  if (!string) {
    return '';  // Si string es undefined, null o vacío, devolver una cadena vacía
  }
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const formatPrettyDate = (isoDateString: string): string => {
  // Convertir la cadena de fecha en un objeto Date
  const date = new Date(isoDateString);

  // Opciones de formato corregidas para TypeScript
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',  // Muestra el nombre completo del mes
    day: 'numeric',
  };

  // Formatear la fecha usando toLocaleDateString
  return date.toLocaleDateString('es-ES', options);
};

// export const getMorosidadIcon = (morosidadLevel: string) => {
//   switch (morosidadLevel) {
//     case 'on_time':
//       return '✓';  // Icono para On Time
//     case 'mild_default':
//       return '⚠️';  // Icono para Mild Default
//     case 'moderate_default':
//       return '⚠️';  // Icono para Moderate Default
//     case 'severe_default':
//       return '❌';  // Icono para Severe Default
//     case 'recurrent_default':
//       return '⛔';  // Icono para Recurrent Default
//     case 'critical_default':
//       return '✗';  // Icono para Critical Default
//     default:
//       return '❓';  // Icono por defecto si no coincide
//   }
// };

export const getMorosidadIcon = (morosidadLevel: string = '') => {
  switch (morosidadLevel) {
    case 'on_time':
      return '✓';
    case 'mild_default':
      return '⚠️';
    case 'moderate_default':
      return '⚠️';
    case 'severe_default':
      return '❌';
    case 'recurrent_default':
      return '⛔';
    case 'critical_default':
      return '✗';
    default:
      return '❓';
  }
};

function formatCedula(cedula: string): string {
  
  if (cedula.length > 6 && cedula.length < 11) {
    const number = parseInt(cedula, 10);
    return number.toLocaleString('de-DE');
  } else {
    return cedula;
  }
}


function formatPhoneNumber(phone: string): string {
  // Limpiar el número de teléfono eliminando cualquier carácter no numérico
  const cleaned = phone.replace(/\D/g, '');

  // Verificar el prefijo y longitud para determinar el país y formatear el número
  if (/^3\d{9}$/.test(cleaned)) {
    // Colombia: comienza con 3 y tiene 10 dígitos
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
  } else if (/^[1-3,5-7]\d{9}$/.test(cleaned)) {
    // Estados Unidos: comienza con 1, 2, 3, 5, 6 o 7 y tiene 10 dígitos
    return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1 $2 $3');
  } else if (/^[67]\d{8}$/.test(cleaned)) {
    // España: comienza con 6 o 7 y tiene 9 dígitos
    return cleaned.replace(/(\d{3})(\d{3})(\d{3})/, '$1 $2 $3');
  } else if (/^[568]\d{7}$/.test(cleaned)) {
    // Panamá: comienza con 5, 6 o 8 y tiene 8 dígitos
    return cleaned.replace(/(\d{4})(\d{4})/, '$1 $2');
  } else if (/^(11|15|223|261|292|341)\d{7}$/.test(cleaned)) {
    // Argentina: comienza con 11, 15, 223, 261, 292 o 341 y tiene 10 dígitos
    return cleaned.replace(/(\d{2,3})(\d{3})(\d{4})/, '$1 $2 $3');
  } else if (/^[678]\d{7}$/.test(cleaned)) {
    // El Salvador: comienza con 6, 7 o 8 y tiene 8 dígitos
    return cleaned.replace(/(\d{4})(\d{4})/, '$1 $2');
  } else {
    // Si no coincide con ningún formato conocido, devolver el número original sin cambios
    return phone;
  }
}