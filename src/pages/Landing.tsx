import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useTelemetry } from '../hooks/useTelemetry'

export const Landing: React.FC = () => {
  const { trackCTA, trackDemo } = useTelemetry()
  const [demoState, setDemoState] = useState<'idle' | 'running' | 'completed'>('idle')
  const [demoResult, setDemoResult] = useState<string>('')

  const handleDemoClick = () => {
    if (demoState === 'running') return

    setDemoState('running')
    trackDemo('demo_started', 'landing_page')

    // Simular proceso del autopiloto
    setTimeout(() => {
      const mockResults = [
        'Análisis técnico completado - Tendencia alcista detectada',
        'Ejecutando orden de compra: BTC/USDT',
        'Orden ejecutada exitosamente - Profit potencial: +2.3%'
      ]
      
      const randomResult = mockResults[Math.floor(Math.random() * mockResults.length)]
      setDemoResult(randomResult)
      setDemoState('completed')
      trackDemo('demo_completed', randomResult)
    }, 2000)
  }

  const handleCTA = (ctaName: string) => {
    trackCTA(ctaName, 'landing_hero')
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="section" style={{ 
        background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-hover) 100%)',
        color: 'var(--color-white)',
        textAlign: 'center'
      }}>
        <div className="container">
          <h1 style={{ 
            fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
            marginBottom: 'var(--spacing-lg)',
            color: 'inherit'
          }}>
            Trading Automatizado <br />
            <span style={{ fontWeight: 300 }}>Inteligente y Eficiente</span>
          </h1>
          <p style={{ 
            fontSize: 'var(--font-size-xl)', 
            marginBottom: 'var(--spacing-2xl)',
            color: 'rgba(255, 255, 255, 0.9)',
            maxWidth: '600px',
            margin: '0 auto var(--spacing-2xl)'
          }}>
            Blofin Autopilot utiliza IA avanzada para ejecutar estrategias de trading 
            sostenibles y rentables 24/7. Únete a la revolución del trading automatizado.
          </p>
          <div className="flex flex-center" style={{ gap: 'var(--spacing-lg)' }}>
            <Link to="/dashboard">
              <Button 
                variant="secondary" 
                size="lg"
                onClick={() => handleCTA('Probar Autopilot')}
                style={{ 
                  backgroundColor: 'var(--color-white)', 
                  color: 'var(--color-primary)',
                  border: 'none'
                }}
              >
                🚀 Probar Autopilot
              </Button>
            </Link>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => handleCTA('Ver Demo')}
              style={{ 
                backgroundColor: 'transparent', 
                color: 'var(--color-white)',
                border: '2px solid rgba(255, 255, 255, 0.3)'
              }}
            >
              ▶️ Ver Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Beneficios Section */}
      <section className="section">
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--spacing-3xl)' }}>
            ¿Por qué elegir Blofin Autopilot?
          </h2>
          <div className="grid grid-3">
            <Card title="🧠 IA Avanzada">
              <p>
                Algoritmos de machine learning que se adaptan a las condiciones del mercado 
                en tiempo real, optimizando constantemente las estrategias de trading.
              </p>
            </Card>
            <Card title="🌱 Sostenibilidad">
              <p>
                Enfoque en estrategias a largo plazo que promueven un crecimiento 
                sostenible y responsable del capital invertido.
              </p>
            </Card>
            <Card title="⚡ Eficiencia Operativa">
              <p>
                Ejecución automática 24/7 sin intervención manual, con análisis 
                continuo y rebalanceo inteligente de posiciones.
              </p>
            </Card>
            <Card title="📊 Transparencia Total">
              <p>
                Dashboard completo con métricas en tiempo real, historial detallado 
                y reportes de rendimiento transparentes.
              </p>
            </Card>
            <Card title="🔒 Seguridad Avanzada">
              <p>
                Protección multicapa con encriptación end-to-end y sistemas de 
                stop-loss automáticos para proteger tu inversión.
              </p>
            </Card>
            <Card title="📈 Rendimiento Comprobado">
              <p>
                Track record verificable con más del 70% de operaciones exitosas 
                y crecimiento consistente del capital.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Cómo funciona Section */}
      <section className="section" style={{ backgroundColor: 'var(--bg-secondary)' }}>
        <div className="container">
          <h2 className="text-center" style={{ marginBottom: 'var(--spacing-3xl)' }}>
            Cómo funciona en 3 simples pasos
          </h2>
          <div className="grid grid-3">
            <div className="text-center">
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--font-size-2xl)',
                fontWeight: 'bold',
                margin: '0 auto var(--spacing-lg)'
              }}>
                1
              </div>
              <h3>Configura tu perfil</h3>
              <p>
                Define tu tolerancia al riesgo, objetivos de inversión y 
                capital inicial. El autopiloto se adapta a tus preferencias.
              </p>
            </div>
            <div className="text-center">
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--font-size-2xl)',
                fontWeight: 'bold',
                margin: '0 auto var(--spacing-lg)'
              }}>
                2
              </div>
              <h3>Activa el Autopilot</h3>
              <p>
                Una vez configurado, activa el sistema y comienza a operar 
                automáticamente según las mejores oportunidades del mercado.
              </p>
            </div>
            <div className="text-center">
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--color-primary)',
                color: 'var(--color-white)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--font-size-2xl)',
                fontWeight: 'bold',
                margin: '0 auto var(--spacing-lg)'
              }}>
                3
              </div>
              <h3>Monitorea y crece</h3>
              <p>
                Observa cómo tu capital crece de forma automatizada mientras 
                recibes reportes detallados de rendimiento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Interactiva */}
      <section className="section">
        <div className="container text-center">
          <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>
            Prueba el Autopilot en acción
          </h2>
          <p style={{ marginBottom: 'var(--spacing-2xl)', maxWidth: '600px', margin: '0 auto var(--spacing-2xl)' }}>
            Haz clic en el botón para simular cómo el autopilot analiza el mercado 
            y ejecuta operaciones en tiempo real.
          </p>
          
          <Card style={{ 
            maxWidth: '500px', 
            margin: '0 auto', 
            textAlign: 'center',
            minHeight: '200px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}>
            {demoState === 'idle' && (
              <>
                <h3>🎯 Simulador de Trading</h3>
                <p>Presiona el botón para ver el autopilot en acción</p>
              </>
            )}
            
            {demoState === 'running' && (
              <>
                <div style={{
                  animation: 'pulse 1.5s infinite',
                  fontSize: 'var(--font-size-3xl)',
                  marginBottom: 'var(--spacing-md)'
                }}>
                  🤖
                </div>
                <h3>Analizando mercado...</h3>
                <p>El autopilot está procesando datos en tiempo real</p>
              </>
            )}
            
            {demoState === 'completed' && (
              <>
                <div style={{ fontSize: 'var(--font-size-3xl)', marginBottom: 'var(--spacing-md)' }}>
                  ✅
                </div>
                <h3>Operación Completada</h3>
                <p style={{ 
                  color: 'var(--color-success)', 
                  fontWeight: 500,
                  fontSize: 'var(--font-size-sm)'
                }}>
                  {demoResult}
                </p>
              </>
            )}
            
            <div style={{ marginTop: 'var(--spacing-lg)' }}>
              <Button
                onClick={handleDemoClick}
                disabled={demoState === 'running'}
                variant={demoState === 'completed' ? 'secondary' : 'primary'}
              >
                {demoState === 'running' ? '⏳ Procesando...' : 
                 demoState === 'completed' ? '🔄 Ejecutar Otra Vez' : '🚀 Iniciar Simulación'}
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  )
}

// CSS para animación (inline styles)
const style = document.createElement('style')
style.textContent = `
  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.1); opacity: 0.7; }
    100% { transform: scale(1); opacity: 1; }
  }
`
document.head.appendChild(style)
