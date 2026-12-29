import { useState } from 'react';
import { BookMarked, User, Lock, ArrowLeft, Loader2, ShieldCheck } from 'lucide-react';
import { useNav } from '../App';

export function LoginScreen() {
  const { navigate, goBack } = useNav();
  const [login, setLogin] = useState('');
  const [senha, setSenha] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!login.trim() || !senha.trim()) {
      setError('Preencha todos os campos.');
      return;
    }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate({ id: 'dashboard-a' });
    }, 1200);
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-primary px-6 py-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <BookMarked className="text-primary-foreground" size={28} />
          <div>
            <span
              className="text-primary-foreground tracking-wide"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1rem', fontWeight: 600 }}
            >
              Trilha Acadêmica
            </span>
            <p className="text-blue-200 text-xs leading-none">Portal de Consulta Acadêmica</p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          <button
            onClick={goBack}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm"
          >
            <ArrowLeft size={16} />
            Voltar
          </button>

          <div className="bg-card border border-border rounded-xl shadow-sm p-8">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary/10 mb-4">
                <ShieldCheck size={28} className="text-primary" />
              </div>
              <h1 className="text-foreground mb-1" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                Acesso via SIGAA
              </h1>
              <p className="text-muted-foreground text-sm">
                Use suas credenciais institucionais do portal SIGAA
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-foreground mb-1.5" style={{ fontWeight: 500 }}>
                  Matrícula
                </label>
                <div className="relative">
                  <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="text"
                    value={login}
                    onChange={e => setLogin(e.target.value)}
                    placeholder="Ex: 2021001234"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-foreground mb-1.5" style={{ fontWeight: 500 }}>
                  Senha
                </label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                  <input
                    type="password"
                    value={senha}
                    onChange={e => setSenha(e.target.value)}
                    placeholder="Sua senha de acesso"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-input-background text-foreground placeholder:text-muted-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all text-sm"
                  />
                </div>
              </div>

              {error && (
                <p className="text-destructive text-sm">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg hover:bg-primary/90 disabled:opacity-60 transition-all flex items-center justify-center gap-2"
                style={{ fontWeight: 600 }}
              >
                {loading && <Loader2 size={16} className="animate-spin" />}
                {loading ? 'Autenticando no SIGAA...' : 'Entrar'}
              </button>
            </form>

            <p className="text-center text-xs text-muted-foreground mt-6">Problemas de acesso? Contate o suporte: <span className="text-accent">suporte@trilha.com.br</span></p>
          </div>
        </div>
      </main>
    </div>
  );
}
