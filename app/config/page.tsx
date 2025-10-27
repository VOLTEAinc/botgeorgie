"use client";

import { useState, useEffect } from 'react';

export default function ConfigPage() {
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvUploaded, setCvUploaded] = useState(false);
  const [linkedinEmail, setLinkedinEmail] = useState('');
  const [linkedinPassword, setLinkedinPassword] = useState('');
  const [linkedinConfigured, setLinkedinConfigured] = useState(false);
  const [openaiKey, setOpenaiKey] = useState('');
  const [openaiConfigured, setOpenaiConfigured] = useState(false);
  const [jobKeywords, setJobKeywords] = useState('');
  const [jobLocation, setJobLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    checkConfiguration();
  }, []);

  const checkConfiguration = async () => {
    try {
      const response = await fetch('/api/config/check');
      const data = await response.json();
      setCvUploaded(data.cvUploaded);
      setLinkedinConfigured(data.linkedinConfigured);
      setOpenaiConfigured(data.openaiConfigured);
      if (data.jobKeywords) setJobKeywords(data.jobKeywords);
      if (data.jobLocation) setJobLocation(data.jobLocation);
    } catch (error) {
      console.error('Error checking configuration:', error);
    }
  };

  const handleCVUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cvFile) return;

    setLoading(true);
    setMessage(null);

    const formData = new FormData();
    formData.append('cv', cvFile);

    try {
      const response = await fetch('/api/upload-cv', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'CV subido y analizado correctamente' });
        setCvUploaded(true);
        setCvFile(null);
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al subir CV' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al subir CV' });
    } finally {
      setLoading(false);
    }
  };

  const handleLinkedInConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/config/linkedin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: linkedinEmail,
          password: linkedinPassword,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Credenciales de LinkedIn guardadas' });
        setLinkedinConfigured(true);
        setLinkedinEmail('');
        setLinkedinPassword('');
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al guardar credenciales' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al guardar credenciales' });
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAIConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/config/openai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ apiKey: openaiKey }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'API Key de OpenAI guardada' });
        setOpenaiConfigured(true);
        setOpenaiKey('');
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al guardar API Key' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al guardar API Key' });
    } finally {
      setLoading(false);
    }
  };

  const handleJobPreferences = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const response = await fetch('/api/config/job-preferences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          keywords: jobKeywords,
          location: jobLocation,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage({ type: 'success', text: 'Preferencias de búsqueda guardadas' });
      } else {
        setMessage({ type: 'error', text: data.error || 'Error al guardar preferencias' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Error al guardar preferencias' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configuración</h1>
        <p className="mt-1 text-sm text-gray-500">
          Configura tu CV, credenciales y preferencias de búsqueda
        </p>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg ${
            message.type === 'success'
              ? 'bg-green-50 text-green-800 border border-green-200'
              : 'bg-red-50 text-red-800 border border-red-200'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">CV</h2>
          {cvUploaded && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              ✓ Configurado
            </span>
          )}
        </div>
        <form onSubmit={handleCVUpload} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Sube tu CV (PDF o DOCX)
            </label>
            <input
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setCvFile(e.target.files?.[0] || null)}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              El sistema analizará tu CV automáticamente para extraer habilidades y experiencia
            </p>
          </div>
          <button
            type="submit"
            disabled={loading || !cvFile}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Subiendo...' : 'Subir CV'}
          </button>
        </form>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">LinkedIn</h2>
          {linkedinConfigured && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              ✓ Configurado
            </span>
          )}
        </div>
        <form onSubmit={handleLinkedInConfig} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email de LinkedIn
            </label>
            <input
              type="email"
              value={linkedinEmail}
              onChange={(e) => setLinkedinEmail(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="tu@email.com"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contraseña de LinkedIn
            </label>
            <input
              type="password"
              value={linkedinPassword}
              onChange={(e) => setLinkedinPassword(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="••••••••"
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              Tus credenciales se guardan encriptadas localmente
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Guardando...' : 'Guardar Credenciales'}
          </button>
        </form>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-medium text-gray-900">OpenAI API</h2>
          {openaiConfigured && (
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              ✓ Configurado
            </span>
          )}
        </div>
        <form onSubmit={handleOpenAIConfig} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              API Key de OpenAI
            </label>
            <input
              type="password"
              value={openaiKey}
              onChange={(e) => setOpenaiKey(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="sk-..."
              required
            />
            <p className="mt-1 text-xs text-gray-500">
              Necesaria para generar cover letters y adaptar tu CV automáticamente.{' '}
              <a
                href="https://platform.openai.com/api-keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                Obtener API Key
              </a>
            </p>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Guardando...' : 'Guardar API Key'}
          </button>
        </form>
      </div>

      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Preferencias de Búsqueda</h2>
        <form onSubmit={handleJobPreferences} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Palabras clave
            </label>
            <input
              type="text"
              value={jobKeywords}
              onChange={(e) => setJobKeywords(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="ej: Software Engineer, Full Stack Developer"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ubicación
            </label>
            <input
              type="text"
              value={jobLocation}
              onChange={(e) => setJobLocation(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="ej: Remote, Madrid, España"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Guardando...' : 'Guardar Preferencias'}
          </button>
        </form>
      </div>
    </div>
  );
}
