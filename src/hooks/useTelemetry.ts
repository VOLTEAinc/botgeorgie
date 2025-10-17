import { useCallback } from 'react'

interface TelemetryEvent {
  action: string
  category: string
  label?: string
  value?: number
}

export const useTelemetry = () => {
  const track = useCallback((event: TelemetryEvent) => {
    // En un entorno real, aquí enviarías los datos a tu servicio de analytics
    // Por ahora, solo logueamos en la consola para debugging
    console.log('📊 Telemetry Event:', {
      timestamp: new Date().toISOString(),
      ...event,
      userAgent: navigator.userAgent,
      url: window.location.href
    })
    
    // También podrías almacenar localmente para enviar después
    try {
      const events = JSON.parse(localStorage.getItem('telemetry_events') || '[]')
      events.push({
        timestamp: Date.now(),
        ...event
      })
      // Mantener solo los últimos 100 eventos
      if (events.length > 100) {
        events.splice(0, events.length - 100)
      }
      localStorage.setItem('telemetry_events', JSON.stringify(events))
    } catch (error) {
      console.warn('Error storing telemetry event:', error)
    }
  }, [])

  // Funciones específicas para diferentes tipos de eventos
  const trackClick = useCallback((element: string, location?: string) => {
    track({
      action: 'click',
      category: 'interaction',
      label: `${element}${location ? ` - ${location}` : ''}`
    })
  }, [track])

  const trackNavigation = useCallback((from: string, to: string) => {
    track({
      action: 'navigate',
      category: 'navigation',
      label: `${from} -> ${to}`
    })
  }, [track])

  const trackDemo = useCallback((action: string, result?: string) => {
    track({
      action: action,
      category: 'demo',
      label: result
    })
  }, [track])

  const trackCTA = useCallback((ctaName: string, location: string) => {
    track({
      action: 'cta_click',
      category: 'conversion',
      label: `${ctaName} - ${location}`
    })
  }, [track])

  return {
    track,
    trackClick,
    trackNavigation,
    trackDemo,
    trackCTA
  }
}
