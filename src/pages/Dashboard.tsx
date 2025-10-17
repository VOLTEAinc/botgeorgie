import React, { useState, useEffect } from 'react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { 
  mockTradeData, 
  mockAutopilotStats, 
  formatCurrency, 
  formatDate, 
  getStatusColor, 
  getProfitColor,
  type TradeData 
} from '../utils/mockData'
import { useTelemetry } from '../hooks/useTelemetry'

export const Dashboard: React.FC = () => {
  const { trackClick } = useTelemetry()
  const [trades] = useState<TradeData[]>(mockTradeData)
  const [stats] = useState(mockAutopilotStats)
  const [isAutopilotActive, setIsAutopilotActive] = useState(true)

  useEffect(() => {
    trackClick('dashboard_view', 'page_load')
  }, [trackClick])

  const handleToggleAutopilot = () => {
    setIsAutopilotActive(!isAutopilotActive)
    trackClick('autopilot_toggle', `${isAutopilotActive ? 'deactivate' : 'activate'}`)
  }

  const handleRefreshData = () => {
    trackClick('refresh_data', 'dashboard')
    // En una app real, aquí recargarías los datos
    console.log('Refreshing dashboard data...')
  }

  const completedTrades = trades.filter(trade => trade.status === 'COMPLETED')
  const totalProfit = completedTrades.reduce((sum, trade) => sum + trade.profit, 0)

  return (
    <div className="container" style={{ paddingTop: 'var(--spacing-xl)', paddingBottom: 'var(--spacing-3xl)' }}>
      {/* Header del Dashboard */}
      <div className="flex-between" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: 'var(--text-secondary)' }}>
            Monitorea el rendimiento de tu Autopilot en tiempo real
          </p>
        </div>
        <div className="flex" style={{ gap: 'var(--spacing-md)' }}>
          <Button variant="secondary" onClick={handleRefreshData}>
            🔄 Actualizar
          </Button>
          <Button 
            variant={isAutopilotActive ? 'primary' : 'secondary'}
            onClick={handleToggleAutopilot}
          >
            {isAutopilotActive ? '⏸️ Pausar' : '▶️ Activar'} Autopilot
          </Button>
        </div>
      </div>

      {/* Status del Autopilot */}
      <Card style={{ marginBottom: 'var(--spacing-xl)' }}>
        <div className="flex-between">
          <div>
            <h3>Estado del Autopilot</h3>
            <p style={{ 
              color: isAutopilotActive ? 'var(--color-success)' : 'var(--color-warning)',
              fontWeight: 500 
            }}>
              {isAutopilotActive ? '🟢 Activo - Operando automáticamente' : '🟡 Pausado - Sin operaciones'}
            </p>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
              Uptime
            </div>
            <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 500 }}>
              {stats.uptime}%
            </div>
          </div>
        </div>
      </Card>

      {/* Estadísticas principales */}
      <div className="grid grid-2" style={{ marginBottom: 'var(--spacing-2xl)' }}>
        <Card>
          <h3>📊 Resumen de Rendimiento</h3>
          <div className="grid grid-2" style={{ marginTop: 'var(--spacing-md)' }}>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Total de Operaciones
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600 }}>
                {stats.totalTrades}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Tasa de Éxito
              </div>
              <div style={{ 
                fontSize: 'var(--font-size-xl)', 
                fontWeight: 600,
                color: 'var(--color-success)'
              }}>
                {stats.successRate}%
              </div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Ganancia Total
              </div>
              <div style={{ 
                fontSize: 'var(--font-size-xl)', 
                fontWeight: 600,
                color: getProfitColor(stats.totalProfit)
              }}>
                {formatCurrency(stats.totalProfit)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Estrategias Activas
              </div>
              <div style={{ fontSize: 'var(--font-size-xl)', fontWeight: 600 }}>
                {stats.activeStrategies}
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <h3>💼 Resumen de Sesión Actual</h3>
          <div style={{ marginTop: 'var(--spacing-md)' }}>
            <div style={{ marginBottom: 'var(--spacing-md)' }}>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Operaciones Hoy
              </div>
              <div style={{ fontSize: 'var(--font-size-lg)', fontWeight: 600 }}>
                {trades.filter(t => new Date(t.timestamp).toDateString() === new Date().toDateString()).length}
              </div>
            </div>
            <div style={{ marginBottom: 'var(--spacing-md)' }}>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Ganancia del Período
              </div>
              <div style={{ 
                fontSize: 'var(--font-size-lg)', 
                fontWeight: 600,
                color: getProfitColor(totalProfit)
              }}>
                {formatCurrency(totalProfit)}
              </div>
            </div>
            <div>
              <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
                Última Actualización
              </div>
              <div style={{ fontSize: 'var(--font-size-sm)' }}>
                {new Date().toLocaleTimeString('es-ES')}
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Historial de Operaciones */}
      <Card>
        <div className="flex-between" style={{ marginBottom: 'var(--spacing-lg)' }}>
          <h3>📈 Historial de Operaciones Recientes</h3>
          <Button variant="secondary" size="base">
            📥 Exportar
          </Button>
        </div>

        {/* Tabla responsive */}
        <div style={{ overflowX: 'auto' }}>
          <table style={{ 
            width: '100%', 
            borderCollapse: 'collapse',
            fontSize: 'var(--font-size-sm)'
          }}>
            <thead>
              <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ 
                  textAlign: 'left', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  Símbolo
                </th>
                <th style={{ 
                  textAlign: 'left', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  Tipo
                </th>
                <th style={{ 
                  textAlign: 'right', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  Cantidad
                </th>
                <th style={{ 
                  textAlign: 'right', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  Precio
                </th>
                <th style={{ 
                  textAlign: 'right', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  P&L
                </th>
                <th style={{ 
                  textAlign: 'center', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  Estado
                </th>
                <th style={{ 
                  textAlign: 'left', 
                  padding: 'var(--spacing-sm)', 
                  color: 'var(--text-secondary)',
                  fontWeight: 500
                }}>
                  Fecha
                </th>
              </tr>
            </thead>
            <tbody>
              {trades.map((trade, index) => (
                <tr 
                  key={trade.id} 
                  style={{ 
                    borderBottom: index < trades.length - 1 ? '1px solid var(--border-color)' : 'none',
                    backgroundColor: index % 2 === 1 ? 'var(--bg-secondary)' : 'transparent'
                  }}
                >
                  <td style={{ padding: 'var(--spacing-sm)', fontWeight: 500 }}>
                    {trade.symbol}
                  </td>
                  <td style={{ padding: 'var(--spacing-sm)' }}>
                    <span style={{ 
                      color: trade.type === 'BUY' ? 'var(--color-success)' : 'var(--color-danger)',
                      fontWeight: 500
                    }}>
                      {trade.type}
                    </span>
                  </td>
                  <td style={{ padding: 'var(--spacing-sm)', textAlign: 'right' }}>
                    {trade.amount}
                  </td>
                  <td style={{ padding: 'var(--spacing-sm)', textAlign: 'right' }}>
                    {formatCurrency(trade.price)}
                  </td>
                  <td style={{ 
                    padding: 'var(--spacing-sm)', 
                    textAlign: 'right',
                    color: getProfitColor(trade.profit),
                    fontWeight: 500
                  }}>
                    {formatCurrency(trade.profit)}
                  </td>
                  <td style={{ padding: 'var(--spacing-sm)', textAlign: 'center' }}>
                    <span style={{
                      padding: '2px 8px',
                      borderRadius: 'var(--border-radius-sm)',
                      fontSize: 'var(--font-size-xs)',
                      fontWeight: 500,
                      backgroundColor: getStatusColor(trade.status) + '20',
                      color: getStatusColor(trade.status)
                    }}>
                      {trade.status}
                    </span>
                  </td>
                  <td style={{ padding: 'var(--spacing-sm)', fontSize: 'var(--font-size-xs)' }}>
                    {formatDate(trade.timestamp)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {trades.length === 0 && (
          <div style={{ 
            textAlign: 'center', 
            padding: 'var(--spacing-2xl)',
            color: 'var(--text-secondary)'
          }}>
            No hay operaciones recientes para mostrar
          </div>
        )}
      </Card>
    </div>
  )
}
