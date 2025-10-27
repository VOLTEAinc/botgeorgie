"use client";

import { useState } from 'react';

interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
}

export default function SearchPage() {
  const [keywords, setKeywords] = useState('');
  const [location, setLocation] = useState('');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [searching, setSearching] = useState(false);
  const [applying, setApplying] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setMessage(null);
    setJobs([]);

    try {
      const response = await fetch('/api/search-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords, location, limit: 25 }),
      });

      const data = await response.json();

      if (response.ok) {
        setJobs(data.jobs || []);
        setMessage({
          type: 'success',
          text: `Se encontraron ${data.jobs?.length || 0} trabajos`,
        });
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al buscar trabajos' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al buscar trabajos' });
    } finally {
      setSearching(false);
    }
  };

  const handleApplyToAll = async () => {
    if (jobs.length === 0) return;

    setApplying(true);
    setMessage({ type: 'info', text: 'Iniciando proceso de aplicación automática...' });

    try {
      const response = await fetch('/api/apply-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobs }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({
          type: 'success',
          text: `Proceso completado: ${data.successful} exitosas, ${data.failed} fallidas`,
        });
        setJobs([]);
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al aplicar a trabajos' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al aplicar a trabajos' });
    } finally {
      setApplying(false);
    }
  };

  const handleApplyToOne = async (job: Job) => {
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/apply-jobs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jobs: [job] }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Aplicación enviada exitosamente' });
        setJobs(jobs.filter((j) => j.id !== job.id));
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al aplicar' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al aplicar' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Buscar Trabajos</h1>
        <p className="mt-1 text-sm text-gray-500">
          Busca ofertas en LinkedIn y aplica automáticamente
        </p>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : message.type === 'error'
              ? 'bg-red-50 text-red-800 border border-red-200'
              : 'bg-blue-50 text-blue-800 border border-blue-200'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="bg-white shadow rounded-lg p-6">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Palabras clave
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="ej: Software Engineer"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ubicación (opcional)
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="ej: Remote, Madrid"
              />
            </div>
          </div>
          <div className="flex space-x-4">
            <button
              type="submit"
              disabled={searching}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              {searching ? 'Buscando...' : 'Buscar Trabajos'}
            </button>
            {jobs.length > 0 && (
              <button
                type="button"
                onClick={handleApplyToAll}
                disabled={applying}
                className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
              >
                {applying ? 'Aplicando...' : `Aplicar a Todos (${jobs.length})`}
              </button>
            )}
          </div>
        </form>
      </div>

      {jobs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-900">
            Resultados ({jobs.length})
          </h2>
          {jobs.map((job) => (
            <div key={job.id} className="bg-white shadow rounded-lg p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
                  <p className="text-sm text-gray-600 mt-1">{job.company}</p>
                  <p className="text-sm text-gray-500 mt-1">{job.location}</p>
                  <p className="text-sm text-gray-700 mt-3 line-clamp-3">
                    {job.description}
                  </p>
                  <a
                    href={job.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline mt-2 inline-block"
                  >
                    Ver en LinkedIn →
                  </a>
                </div>
                <button
                  onClick={() => handleApplyToOne(job)}
                  disabled={loading}
                  className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors whitespace-nowrap"
                >
                  Aplicar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!searching && jobs.length === 0 && (
        <div className="bg-white shadow rounded-lg p-8 text-center text-gray-500">
          Busca trabajos para comenzar a aplicar automáticamente
        </div>
      )}
    </div>
  );
}
