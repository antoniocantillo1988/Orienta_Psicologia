// src/pages/Register.jsx
import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { api } from '../lib/api';

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [form, setForm] = useState({
    nombre_usuario: '',
    email: '',
    password: '',
    password2: '',
    acepta_tratamiento: false,
  });
  const [error, setError] = useState('');
  const [cargando, setCargando] = useState(false);

  function handleChange(e) {
    const { name, type, value, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (form.password !== form.password2) {
      return setError('Las contraseñas no coinciden.');
    }
    if (form.password.length < 8) {
      return setError('La contraseña debe tener al menos 8 caracteres.');
    }

    setCargando(true);
    try {
      const data = await api.post('/auth/register', {
        email: form.email,
        password: form.password,
        nombre_usuario: form.nombre_usuario,
        acepta_tratamiento: form.acepta_tratamiento,
      });
      login(data.token, data.user);
      navigate(location.state?.from || '/campus', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  }

  return (
    <div className="flex items-center justify-center py-6">
      <div className="w-full max-w-md rounded-3xl border border-crema-200 bg-white p-8 shadow-suave">

        <div className="text-center mb-8">
          <img src="/orienta-icon.png" alt="Orienta" className="mx-auto h-20 w-20 object-contain" />
          <h1 className="text-3xl font-extrabold text-sage-500 mt-2">Orienta</h1>
          <p className="text-[10px] font-medium tracking-[0.32em] text-sage-600">PSICOLOGÍA</p>
          <p className="mt-2 font-serif text-sm italic text-terracota-500">Acompaño a quien cuida</p>
        </div>

        <h2 className="text-xl font-semibold text-tierra-800 mb-6">Crear cuenta</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Tu nombre
            </label>
            <input
              type="text"
              name="nombre_usuario"
              value={form.nombre_usuario}
              onChange={handleChange}
              required
              placeholder="María García"
              className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="tu@email.com"
              className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Contraseña <span className="text-stone-400 font-normal">(mínimo 8 caracteres)</span>
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-stone-700 mb-1">
              Repite la contraseña
            </label>
            <input
              type="password"
              name="password2"
              value={form.password2}
              onChange={handleChange}
              required
              placeholder="••••••••"
              className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
            />
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-crema-200 bg-crema-50/60 p-3 text-sm leading-6 text-stone-700">
            <input
              type="checkbox"
              name="acepta_tratamiento"
              checked={form.acepta_tratamiento}
              onChange={handleChange}
              required
              className="mt-1 h-4 w-4 shrink-0 accent-sage-600"
            />
              <span>
                He leído y acepto la{' '}
                <a
                   href="/privacidad"
                   target="_blank"
                   rel="noopener noreferrer"
                   className="font-medium text-sage-700 underline hover:text-sage-900"
                >
                política de privacidad
                </a>{' '}
                y entiendo que este es un servicio de orientación y acompañamiento psicosocial no sanitario.
              </span>
          </label>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-lg px-3 py-2.5">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={cargando}
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cargando ? 'Creando cuenta…' : 'Crear cuenta'}
          </button>

          <p className="text-[11px] leading-relaxed text-stone-500 pt-1">
            <strong>Información básica:</strong> Responsable: Antonio Cantillo Rueda. Finalidad: gestionar tu cuenta y prestarte el servicio de acompañamiento. Legitimación: ejecución del servicio y tu consentimiento. Destinatarios: no cedo datos a terceros salvo obligación legal o encargados necesarios (Vercel, TiDB Cloud). Derechos: acceso, rectificación y supresión en{' '}
            <a href="mailto:info@orientapsicologia.es" className="underline">
              info@orientapsicologia.es
            </a>.
          </p>

        </form>

        <p className="text-center text-sm text-stone-500 mt-4">
          ¿Ya tienes cuenta?{' '}
          <Link to="/login" state={location.state} className="text-teal-600 hover:underline font-medium">
            Inicia sesión
          </Link>
        </p>
      </div>
    </div>
  );
}
