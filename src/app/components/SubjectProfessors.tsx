import { ArrowLeft, GraduationCap, Mail, Building, Users } from 'lucide-react';
import { AppHeader } from './AppHeader';
import { useNav } from '../App';
import { getSubjectById, getProfessorById } from './data';

interface Props {
  subjectId: string;
  mode: 'a' | 'b';
}

export function SubjectProfessors({ subjectId, mode }: Props) {
  const { goBack } = useNav();
  const subject = getSubjectById(subjectId);

  if (!subject) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-muted-foreground">Disciplina não encontrada.</p>
      </div>
    );
  }

  const subjectProfessors = subject.professorIds.map(id => getProfessorById(id)).filter(Boolean);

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

        <div className="mb-4">
          <p className="text-xs text-muted-foreground" style={{ fontFamily: 'monospace' }}>{subject.code}</p>
          <h1 className="text-foreground" style={{ fontSize: '1.2rem', fontWeight: 700 }}>{subject.name}</h1>
        </div>

        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-2 mb-5">
            <Users size={16} className="text-muted-foreground" />
            <h2 className="text-foreground" style={{ fontSize: '1rem', fontWeight: 600 }}>
              Docentes ({subjectProfessors.length})
            </h2>
          </div>

          {subjectProfessors.length === 0 ? (
            <p className="text-muted-foreground text-sm">Nenhum professor registrado para esta disciplina.</p>
          ) : (
            <div className="space-y-3">
              {subjectProfessors.map(prof => {
                if (!prof) return null;
                const initials = prof.name
                  .split(' ')
                  .filter(w => !['Prof.', 'Profa.', 'Dr.', 'Dra.', 'Ms.'].includes(w))
                  .slice(0, 2)
                  .map(n => n[0])
                  .join('');
                return (
                  <div
                    key={prof.id}
                    className="flex items-center gap-4 p-4 rounded-lg border border-border bg-background"
                  >
                    <div className="w-11 h-11 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                      <span className="text-primary text-sm" style={{ fontWeight: 700 }}>{initials}</span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-foreground" style={{ fontWeight: 600 }}>{prof.name}</p>
                      <div className="flex flex-wrap gap-3 mt-1 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Building size={11} />
                          {prof.department}
                        </span>
                        <span className="flex items-center gap-1">
                          <GraduationCap size={11} />
                          {prof.title}
                        </span>
                        <a
                          href={`mailto:${prof.email}`}
                          className="flex items-center gap-1 text-accent hover:underline"
                        >
                          <Mail size={11} />
                          {prof.email}
                        </a>
                      </div>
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
