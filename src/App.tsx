import { useEffect, useState } from 'react';
import { FormularioMulta } from './components/FormularioMulta';
import { ResultadoMulta } from './components/ResultadoMulta';
import type { ResultadoMulta as ResultadoMultaType } from './types/multa';

type Tema = 'light' | 'dark';
const TEMA_STORAGE_KEY = 'calculador-multa-tema';

export function App() {
  const [resultado, setResultado] = useState<ResultadoMultaType | null>(null);
  const [tema, setTema] = useState<Tema>(() => {
    const salvo = window.localStorage.getItem(TEMA_STORAGE_KEY) as Tema | null;
    if (salvo === 'light' || salvo === 'dark') return salvo;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = tema;
    window.localStorage.setItem(TEMA_STORAGE_KEY, tema);
  }, [tema]);

  return (
    <main className="app">
      <button
        type="button"
        className="theme-toggle"
        onClick={() => setTema((current) => (current === 'light' ? 'dark' : 'light'))}
        aria-label={tema === 'light' ? 'Ativar tema escuro' : 'Ativar tema claro'}
        title={tema === 'light' ? 'Tema escuro' : 'Tema claro'}
      >
        {tema === 'light' ? (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-icon" role="img">
            <circle cx="12" cy="12" r="4.2" />
            <path d="M12 1.8v2.4M12 19.8v2.4M4.2 4.2l1.7 1.7M18.1 18.1l1.7 1.7M1.8 12h2.4M19.8 12h2.4M4.2 19.8l1.7-1.7M18.1 5.9l1.7-1.7" />
            <path d="M10.2 12.2c.5 1 1.4 1.6 2.4 1.6s1.9-.6 2.4-1.6" className="theme-smile" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true" className="theme-icon" role="img">
            <path d="M19.5 14.6A7.9 7.9 0 0 1 9.4 4.5a9 9 0 1 0 10.1 10.1Z" />
            <circle cx="12" cy="9" r="0.9" className="theme-moon-dot" />
          </svg>
        )}
      </button>

      <section className="hero">
        <p className="eyebrow">Sistema web</p>
        <h1>Calculador de Multa</h1>
        <p className="subtitle">Calcule automaticamente o valor de cancelamento com base nas regras do plano.</p>
      </section>

      <FormularioMulta onCalcular={setResultado} onLimpar={() => setResultado(null)} />
      <ResultadoMulta resultado={resultado} />
    </main>
  );
}
