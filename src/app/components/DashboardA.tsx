import { useRef } from 'react';
import { BookOpen, Users, Star, Upload, LogOut, ChevronRight, CalendarCheck } from 'lucide-react';
import { useNav } from '../App';
import { AppHeader } from './AppHeader';

interface Props {
  lastImport: string | null;
  onImport: (date: string) => void;
}

export function DashboardA({ lastImport, onImport }: Props) {
  const { navigate, goBack } = useNav();
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      const now = new Date();
      const formatted = now.toLocaleDateString('pt-BR', {
        day: '2-digit', month: '2-digit', year: 'numeric',
        hour: '2-digit', minute: '2-digit',
      });
      onImport(formatted);
    }
  }

  const cards = [
    {
      icon: BookOpen,
      title: 'Consultar Disciplina',
      description: 'Pesquise informações de disciplinas: ementa, pré-requisitos, professores e métricas de desempenho.',
      color: 'text-primary',
      bg: 'bg-primary/10',
      hoverBorder: 'hover:border-primary',
      action: () => navigate({ id: 'subject-search-a' }),
    },
    {
      icon: Users,
      title: 'Consultar Professores',
      description: 'Encontre informações sobre docentes e veja quais disciplinas cada professor leciona no semestre.',
      color: 'text-accent',
      bg: 'bg-accent/10',
      hoverBorder: 'hover:border-accent',
      action: () => navigate({ id: 'professor-search' }),
    },
    {
      icon: Star,
      title: 'Recomendação de Matrícula',
      description: 'Receba sugestões de disciplinas alinhadas à sua área de atuação profissional e histórico acadêmico.',
      color: 'text-emerald-600',
      bg: 'bg-emerald-50',
      hoverBorder: 'hover:border-emerald-400',
      action: () => navigate({ id: 'recommendation' }),
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader
        rightSlot={
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-primary-foreground text-sm" style={{ fontWeight: 500 }}>Maria Eduarda Alves</p>
              <p className="text-blue-200 text-xs">Ciência da Computação · 7º período</p>
            </div>
            <button
              onClick={goBack}
              className="flex items-center gap-1.5 text-blue-200 hover:text-primary-foreground transition-colors text-sm"
            >
              <LogOut size={16} />
              <span className="hidden sm:inline">Sair</span>
            </button>
          </div>
        }
      />

      <main className="flex-1 px-4 py-8 max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-foreground mb-1" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
            Olá, Maria Eduarda 👋
          </h1>
          <p className="text-muted-foreground text-sm">O que deseja fazer hoje?</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {cards.map(card => {
            const Icon = card.icon;
            return (
              <button
                key={card.title}
                onClick={card.action}
                className={`group bg-card border border-border rounded-xl p-6 text-left shadow-sm hover:shadow-md ${card.hoverBorder} transition-all duration-200 cursor-pointer`}
              >
                <div className={`w-11 h-11 rounded-lg ${card.bg} flex items-center justify-center mb-4`}>
                  <Icon size={22} className={card.color} />
                </div>
                <h2 className="text-foreground mb-2" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
                  {card.title}
                </h2>
                <p className="text-muted-foreground text-xs leading-relaxed mb-3">{card.description}</p>
                <span className={`flex items-center gap-1 text-xs ${card.color}`} style={{ fontWeight: 500 }}>
                  Acessar <ChevronRight size={14} />
                </span>
              </button>
            );
          })}
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-start justify-between flex-wrap gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Upload size={18} className="text-muted-foreground" />
                <h2 className="text-foreground" style={{ fontSize: '0.95rem', fontWeight: 600 }}>
                  Histórico Acadêmico
                </h2>
              </div>
              <p className="text-muted-foreground text-xs mb-3">
                Importe seu histórico para habilitar recomendações personalizadas de matrícula.
              </p>
              <div className="flex items-center gap-2 bg-muted rounded-lg px-3 py-2 border border-border text-xs text-muted-foreground">
                <CalendarCheck size={14} className={lastImport ? 'text-emerald-600' : 'text-muted-foreground'} />
                {lastImport
                  ? <span>Última importação: <span className="text-foreground" style={{ fontWeight: 500 }}>{lastImport}</span></span>
                  : <span>Nenhum arquivo importado ainda.</span>
                }
              </div>
            </div>
            <div>
              <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                accept=".pdf,.csv,.xls,.xlsx"
                onChange={handleFileChange}
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm"
                style={{ fontWeight: 500 }}
              >
                <Upload size={15} />
                {lastImport ? 'Atualizar Histórico' : 'Importar Histórico'}
              </button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
