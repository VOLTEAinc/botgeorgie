"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Stats {
  total: number;
  successful: number;
  failed: number;
  pending: number;
  today: number;
}

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    total: 0,
    successful: 0,
    failed: 0,
    pending: 0,
    today: 0,
  });
  const [isConfigured, setIsConfigured] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
    checkConfiguration();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/stats');
      const data = await response.json();
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const checkConfiguration = async () => {
    try {
      const response = await fetch('/api/config/check');
      const data = await response.json();
      setIsConfigured(data.configured);
    } catch (error) {
      console.error('Error checking configuration:', error);
    }
  };

  const remainingToday = Math.max(0, 100 - stats.today);
  const successRate = stats.total > 0 ? Math.round((stats.successful / stats.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Automatización de envío de CV a LinkedIn
          </p>
        </div>
        {isConfigured && (
          <Link
            href="/search"
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Buscar Trabajos
          </Link>
        )}
      </div>

      {!isConfigured && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                Necesitas configurar tu CV y credenciales de LinkedIn antes de comenzar.{' '}
                <Link href="/config" className="font-medium underline hover:text-yellow-600">
                  Ir a Configuración
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl">📊</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Total Aplicaciones
                  </dt>
                  <dd className="text-3xl font-semibold text-gray-900">
                    {loading ? '...' : stats.total}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl">✅</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Exitosas
                  </dt>
                  <dd className="text-3xl font-semibold text-green-600">
                    {loading ? '...' : stats.successful}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl">📅</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Hoy
                  </dt>
                  <dd className="text-3xl font-semibold text-blue-600">
                    {loading ? '...' : stats.today}
                  </dd>
                  <dd className="text-xs text-gray-500 mt-1">
                    {remainingToday} restantes
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="text-3xl">📈</div>
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">
                    Tasa de Éxito
                  </dt>
                  <dd className="text-3xl font-semibold text-gray-900">
                    {loading ? '...' : `${successRate}%`}
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Cómo funciona</h2>
        <div className="space-y-4">
          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-semibold">
                1
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Sube tu CV</h3>
              <p className="text-sm text-gray-500">
                Sube tu CV en formato PDF o DOCX. El sistema lo analizará automáticamente.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-semibold">
                2
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Configura LinkedIn</h3>
              <p className="text-sm text-gray-500">
                Proporciona tus credenciales de LinkedIn de forma segura (se guardan encriptadas).
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-semibold">
                3
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Busca y aplica</h3>
              <p className="text-sm text-gray-500">
                El bot buscará ofertas relevantes y aplicará automáticamente con cover letters personalizadas.
              </p>
            </div>
          </div>

          <div className="flex items-start">
            <div className="flex-shrink-0">
              <div className="flex items-center justify-center h-8 w-8 rounded-full bg-blue-100 text-blue-600 font-semibold">
                4
              </div>
            </div>
            <div className="ml-4">
              <h3 className="text-sm font-medium text-gray-900">Monitorea resultados</h3>
              <p className="text-sm text-gray-500">
                Revisa el historial de aplicaciones y estadísticas en tiempo real.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3 flex-1">
            <h3 className="text-sm font-medium text-blue-800">Nota importante</h3>
            <div className="mt-2 text-sm text-blue-700">
              <p>
                Esta herramienta automatiza el proceso de aplicación, pero ten en cuenta que:
              </p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>LinkedIn puede detectar automatización y limitar tu cuenta</li>
                <li>Se recomienda usar el límite de 100 aplicaciones diarias</li>
                <li>Revisa periódicamente las aplicaciones enviadas</li>
                <li>Configura tu API key de OpenAI para personalización con IA</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
