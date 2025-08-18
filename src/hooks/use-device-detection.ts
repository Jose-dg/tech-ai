import { useState, useEffect } from 'react';

export interface DeviceInfo {
  isDesktop: boolean;
  isMobile: boolean;
  isTablet: boolean;
  screenWidth: number;
  screenHeight: number;
}

export function useDeviceDetection(): DeviceInfo {
  const [deviceInfo, setDeviceInfo] = useState<DeviceInfo>({
    isDesktop: false,
    isMobile: false,
    isTablet: false,
    screenWidth: 0,
    screenHeight: 0,
  });

  useEffect(() => {
    const updateDeviceInfo = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setDeviceInfo({
        isDesktop: width >= 1024,
        isMobile: width < 768,
        isTablet: width >= 768 && width < 1024,
        screenWidth: width,
        screenHeight: height,
      });
    };

    // Actualizar inmediatamente
    updateDeviceInfo();

    // Escuchar cambios de tamaño
    window.addEventListener('resize', updateDeviceInfo);
    
    return () => window.removeEventListener('resize', updateDeviceInfo);
  }, []);

  return deviceInfo;
}

// Hook para determinar si debe cargar datos pesados
export function useShouldLoadData(componentType: 'desktop' | 'mobile' | 'both' = 'both'): boolean {
  const { isDesktop, isMobile } = useDeviceDetection();
  
  switch (componentType) {
    case 'desktop':
      return isDesktop;
    case 'mobile':
      return isMobile;
    case 'both':
    default:
      return true;
  }
}
