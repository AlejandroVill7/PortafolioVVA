import { useEffect, useState } from 'react';
import { Terminal } from 'lucide-react';

// index.html ya aplicó el tema guardado (o el del sistema) antes del primer pintado: aquí solo se lee.
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    try { localStorage.setItem('portfolio-theme', next ? 'dark' : 'light'); } catch { /* almacenamiento no disponible */ }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      title={isDark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      className="fixed bottom-4 right-4 md:top-6 md:bottom-auto md:right-6 z-[200] flex items-center gap-2 p-2 px-4 rounded-sm bg-[var(--bg-surface)] border border-[var(--border-color)] text-[var(--text-main)] shadow-lg hover:border-[var(--accent-primary)] transition-colors font-tech"
    >
      <Terminal size={14} className="text-[var(--accent-primary)]" aria-hidden="true" />
      <span className="text-xs tracking-widest uppercase">sys.{isDark ? 'dark' : 'light'}<span className="sr-only"> · modo oscuro</span></span>
      <span aria-hidden="true" className="ml-2 w-2 h-2 rounded-full transition-colors" style={{ backgroundColor: isDark ? 'var(--accent-secondary)' : 'var(--accent-primary)' }} />
    </button>
  );
}
