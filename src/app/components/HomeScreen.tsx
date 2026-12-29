import { BookMarked, LogIn, Search } from 'lucide-react';
import { useNav } from '../App';

export function HomeScreen() {
  const { navigate } = useNav();

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="bg-primary px-6 py-4 shadow-md">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <BookMarked className="text-primary-foreground" size={32} />
          <div>
            <span
              className="text-primary-foreground tracking-wide"
              style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '1.1rem', fontWeight: 600 }}
            >Trilha Acadêmica</span>
            <p className="text-blue-200 text-xs leading-none">Portal de Consulta Acadêmica</p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary mb-6">
              <BookMarked size={40} className="text-primary" />
            </div>
            <h1 className="text-foreground mb-2" style={{ fontSize: '1.75rem', fontWeight: 700 }}>
              Trilha Acadêmica
            </h1>
            <p className="text-muted-foreground text-base max-w-md mx-auto">
              Consulte disciplinas, professores e obtenha recomendações personalizadas de matrícula.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <button
              onClick={() => navigate({ id: 'login' })}
              className="group bg-card border border-border rounded-xl p-8 text-left shadow-sm hover:shadow-md hover:border-primary transition-all duration-200 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                <LogIn size={24} className="text-primary" />
              </div>
              <h2 className="text-foreground mb-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                Acessar via Login
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Autentique-se com suas credenciais institucionais para acessar recursos personalizados e recomendações baseadas no seu histórico.
              </p>
              <span className="inline-flex items-center mt-4 text-sm text-primary" style={{ fontWeight: 500 }}>
                Fazer login →
              </span>
            </button>

            <button
              onClick={() => navigate({ id: 'subject-search-b' })}
              className="group bg-card border border-border rounded-xl p-8 text-left shadow-sm hover:shadow-md hover:border-accent transition-all duration-200 cursor-pointer"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <Search size={24} className="text-accent" />
              </div>
              <h2 className="text-foreground mb-2" style={{ fontSize: '1.1rem', fontWeight: 600 }}>
                Consultar Disciplina
              </h2>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Pesquise e explore informações sobre disciplinas sem necessidade de login: pré-requisitos, professores, áreas profissionais e métricas.
              </p>
              <span className="inline-flex items-center mt-4 text-sm text-accent" style={{ fontWeight: 500 }}>
                Buscar disciplina →
              </span>
            </button>
          </div>

          <p className="text-center text-xs text-muted-foreground mt-8">
            Portal Acadêmico · Trilha Acadêmica v1.0
          </p>
        </div>
      </main>
    </div>
  );
}
