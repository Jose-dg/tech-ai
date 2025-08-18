import { useState, useEffect, useRef, useCallback } from 'react';
import { useDeviceDetection } from './use-device-detection';

export interface ConditionalLoadingOptions {
  componentType: 'desktop' | 'mobile' | 'both';
  requireVisibility?: boolean;
  dataAttribute?: string;
  threshold?: number;
}

export function useConditionalDataLoading(options: ConditionalLoadingOptions) {
  const { componentType, requireVisibility = false, dataAttribute, threshold = 0.1 } = options;
  const { isDesktop, isMobile } = useDeviceDetection();
  
  console.log('🔍 useConditionalDataLoading: Hook iniciando con opciones:', {
    componentType,
    requireVisibility,
    dataAttribute,
    threshold,
    isDesktop,
    isMobile
  });
  
  const [isVisible, setIsVisible] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const elementRef = useRef<HTMLElement>(null);

  // Determinar si el componente debe cargar datos basado en el tipo de dispositivo
  const shouldLoadByDevice = useCallback(() => {
    switch (componentType) {
      case 'desktop':
        return isDesktop;
      case 'mobile':
        return isMobile;
      case 'both':
      default:
        return true;
    }
  }, [componentType, isDesktop, isMobile]);

  // Configurar Intersection Observer si es necesario
  useEffect(() => {
    console.log('🔍 useConditionalDataLoading: Configurando Intersection Observer:', {
      requireVisibility,
      shouldLoadByDevice: shouldLoadByDevice()
    });

    if (!requireVisibility) {
      const shouldLoadValue = shouldLoadByDevice();
      console.log('🔍 useConditionalDataLoading: Sin requireVisibility, shouldLoad:', shouldLoadValue);
      setShouldLoad(shouldLoadValue);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting;
        const shouldLoadValue = visible && shouldLoadByDevice();
        console.log('🔍 useConditionalDataLoading: Intersection Observer callback:', {
          visible,
          shouldLoadByDevice: shouldLoadByDevice(),
          shouldLoad: shouldLoadValue
        });
        setIsVisible(visible);
        setShouldLoad(shouldLoadValue);
      },
      { threshold }
    );

    let element: Element | null = null;
    
    if (dataAttribute) {
      element = document.querySelector(`[data-${dataAttribute}]`);
    } else if (elementRef.current) {
      element = elementRef.current;
    }

    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [requireVisibility, dataAttribute, threshold, shouldLoadByDevice]);

  // Actualizar cuando cambie el dispositivo
  useEffect(() => {
    if (!requireVisibility) {
      setShouldLoad(shouldLoadByDevice());
    }
  }, [shouldLoadByDevice, requireVisibility]);

  return {
    shouldLoad,
    isVisible,
    elementRef,
    deviceInfo: { isDesktop, isMobile }
  };
}

// Hook específico para componentes móviles con lazy loading
export function useMobileLazyLoading(dataAttribute?: string) {
  console.log('🔍 useMobileLazyLoading: Hook iniciando con dataAttribute:', dataAttribute);
  
  const result = useConditionalDataLoading({
    componentType: 'mobile',
    requireVisibility: true,
    dataAttribute,
    threshold: 0.1
  });

  console.log('🔍 useMobileLazyLoading: Estado del hook:', {
    shouldLoad: result.shouldLoad,
    isVisible: result.isVisible,
    deviceInfo: result.deviceInfo
  });

  return result;
}

// Hook específico para componentes desktop
export function useDesktopDataLoading() {
  return useConditionalDataLoading({
    componentType: 'desktop',
    requireVisibility: false
  });
}
