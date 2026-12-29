import { ArrowLeft, Clock, Monitor, FileText, Users, BarChart2, ChevronRight, Briefcase } from 'lucide-react';
import { AppHeader } from './AppHeader';
import * as Accordion from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { useNav } from '../App';
import { getSubjectById, subjects } from './data';

interface Props {
  subjectId: string;
}

function ModalityBadge({ modality }: { modality: string }) {
  const colors: Record<string, string> = {
    Presencial: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    EAD: 'bg-blue-50 text-blue-700 border-blue-200',
    Híbrida: 'bg-amber-50 text-amber-700 border-amber-200',
  };
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-xs ${colors[modality] ?? 'bg-muted text-muted-foreground border-border'}`} style={{ fontWeight: 500 }}>
      <Monitor size={11} />
      {modality}
    </span>
  );
}

export function SubjectDetailB({ subjectId }: Props) {
  const { navigate, goBack } = useNav();
  const subject = getSubjectById(subjectId);

  if (!subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Disciplina não encontrada.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1 px-4 py-6 max-w-3xl mx-auto w-full">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-5 transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        <div className="bg-card border border-border rounded-xl shadow-sm p-6 mb-4">
          <div className="flex items-start justify-between flex-wrap gap-3 mb-4">
            <div>
              <span className="text-xs text-muted-foreground" style={{ fontFamily: 'monospace' }}>
                {subject.code}
              </span>
              <h1 className="text-foreground mt-0.5" style={{ fontSize: '1.3rem', fontWeight: 700 }}>
                {subject.name}
              </h1>
            </div>
            <ModalityBadge modality={subject.modality} />
          </div>

          <div className="flex items-center gap-4 mb-4">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Clock size={14} />
              <span>{subject.workload}h carga horária</span>
            </div>
          </div>

          <div className="bg-muted/40 rounded-lg p-4 border border-border">
            <div className="flex items-center gap-2 mb-2">
              <FileText size={14} className="text-muted-foreground" />
              <span className="text-xs text-muted-foreground uppercase tracking-wide" style={{ fontWeight: 600 }}>
                Ementa
              </span>
            </div>
            <p className="text-sm text-foreground leading-relaxed">{subject.description}</p>
          </div>
        </div>

        {subject.prerequisites.length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 mb-4">
            <h2 className="text-foreground mb-4" style={{ fontSize: '1rem', fontWeight: 600 }}>
              Pré-requisitos ({subject.prerequisites.length})
            </h2>
            <Accordion.Root type="multiple" className="space-y-2">
              {subject.prerequisites.map((prereq, i) => {
                const prereqSubject = subjects.find(s => s.id === prereq.subjectId);
                if (!prereqSubject) return null;
                return (
                  <Accordion.Item
                    key={i}
                    value={`prereq-${i}`}
                    className="border border-border rounded-lg overflow-hidden"
                  >
                    <Accordion.Trigger className="flex w-full items-center justify-between px-4 py-3 text-left bg-card hover:bg-muted/30 transition-colors group">
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted-foreground" style={{ fontFamily: 'monospace' }}>
                          {prereqSubject.code}
                        </span>
                        <span className="text-sm text-foreground" style={{ fontWeight: 500 }}>
                          {prereqSubject.name}
                        </span>
                      </div>
                      <ChevronDown
                        size={16}
                        className="text-muted-foreground transition-transform duration-200 group-data-[state=open]:rotate-180 shrink-0 ml-2"
                      />
                    </Accordion.Trigger>
                    <Accordion.Content className="overflow-hidden data-[state=open]:animate-[accordion-down_0.2s_ease] data-[state=closed]:animate-[accordion-up_0.2s_ease]">
                      <div className="px-4 pb-4 pt-2 bg-secondary/20 border-t border-border">
                        <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1.5" style={{ fontWeight: 600 }}>
                          Por que é relevante?
                        </p>
                        <p className="text-sm text-foreground leading-relaxed">{prereq.relevance}</p>
                      </div>
                    </Accordion.Content>
                  </Accordion.Item>
                );
              })}
            </Accordion.Root>
          </div>
        )}

        {subject.professionalAreas.length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 mb-4">
            <div className="flex items-center gap-2 mb-4">
              <Briefcase size={16} className="text-muted-foreground" />
              <h2 className="text-foreground" style={{ fontSize: '1rem', fontWeight: 600 }}>
                Áreas de Atuação Associadas
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {subject.professionalAreas.map(area => (
                <span
                  key={area}
                  className="px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground border border-primary/20 text-xs"
                  style={{ fontWeight: 500 }}
                >
                  {area}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => navigate({ id: 'subject-professors', subjectId: subject.id, mode: 'b' })}
            className="bg-card border border-border rounded-xl p-5 text-left shadow-sm hover:shadow-md hover:border-accent transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center mb-3">
              <Users size={18} className="text-accent" />
            </div>
            <h3 className="text-foreground text-sm mb-1" style={{ fontWeight: 600 }}>Professores</h3>
            <p className="text-xs text-muted-foreground">Ver docentes que lecionam esta disciplina</p>
            <span className="flex items-center gap-1 text-xs text-accent mt-2" style={{ fontWeight: 500 }}>
              Ver <ChevronRight size={12} />
            </span>
          </button>

          <button
            onClick={() => navigate({ id: 'metrics', subjectId: subject.id, mode: 'b' })}
            className="bg-card border border-border rounded-xl p-5 text-left shadow-sm hover:shadow-md hover:border-primary transition-all"
          >
            <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center mb-3">
              <BarChart2 size={18} className="text-primary" />
            </div>
            <h3 className="text-foreground text-sm mb-1" style={{ fontWeight: 600 }}>Métricas</h3>
            <p className="text-xs text-muted-foreground">Taxas de aprovação, notas e estatísticas</p>
            <span className="flex items-center gap-1 text-xs text-primary mt-2" style={{ fontWeight: 500 }}>
              Ver <ChevronRight size={12} />
            </span>
          </button>
        </div>
      </main>
    </div>
  );
}
