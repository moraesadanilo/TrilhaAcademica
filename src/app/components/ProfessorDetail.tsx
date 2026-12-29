import { ArrowLeft, GraduationCap, Mail, Building, BookOpen, Clock, Monitor } from 'lucide-react';
import { AppHeader } from './AppHeader';
import { useNav } from '../App';
import { getProfessorById, getSubjectById } from './data';

interface Props {
  professorId: string;
}

export function ProfessorDetail({ professorId }: Props) {
  const { goBack } = useNav();
  const professor = getProfessorById(professorId);

  if (!professor) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Professor não encontrado.</p>
      </div>
    );
  }

  const taughtSubjects = professor.subjectIds.map(id => getSubjectById(id)).filter(Boolean);

  const modalityColor: Record<string, string> = {
    Presencial: 'bg-emerald-50 text-emerald-700',
    EAD: 'bg-blue-50 text-blue-700',
    Híbrida: 'bg-amber-50 text-amber-700',
  };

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
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
              <span className="text-primary" style={{ fontSize: '1.4rem', fontWeight: 700 }}>
                {professor.name.split(' ').filter(w => !['Prof.', 'Profa.', 'Dr.', 'Dra.', 'Ms.'].includes(w)).slice(0, 2).map(n => n[0]).join('')}
              </span>
            </div>
            <div className="flex-1">
              <h1 className="text-foreground mb-1" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                {professor.name}
              </h1>
              <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Building size={13} />
                  {professor.department}
                </span>
                <span className="flex items-center gap-1.5">
                  <GraduationCap size={13} />
                  {professor.title}
                </span>
                <a
                  href={`mailto:${professor.email}`}
                  className="flex items-center gap-1.5 text-accent hover:underline"
                >
                  <Mail size={13} />
                  {professor.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <BookOpen size={16} className="text-muted-foreground" />
            <h2 className="text-foreground" style={{ fontSize: '1rem', fontWeight: 600 }}>
              Disciplinas Lecionadas ({taughtSubjects.length})
            </h2>
          </div>

          {taughtSubjects.length === 0 ? (
            <p className="text-muted-foreground text-sm">Nenhuma disciplina registrada.</p>
          ) : (
            <div className="space-y-3">
              {taughtSubjects.map(subject => {
                if (!subject) return null;
                return (
                  <div
                    key={subject.id}
                    className="flex items-start justify-between p-4 rounded-lg border border-border bg-background gap-3"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs text-muted-foreground" style={{ fontFamily: 'monospace' }}>
                          {subject.code}
                        </span>
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full ${modalityColor[subject.modality] ?? 'bg-muted text-muted-foreground'}`}
                          style={{ fontWeight: 500 }}
                        >
                          <Monitor size={10} className="inline mr-1" />
                          {subject.modality}
                        </span>
                      </div>
                      <p className="text-sm text-foreground" style={{ fontWeight: 500 }}>{subject.name}</p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                      <Clock size={12} />
                      {subject.workload}h
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
