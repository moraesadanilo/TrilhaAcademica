import { ArrowLeft, Star, Clock, Monitor, BookmarkX, GraduationCap } from 'lucide-react';
import { AppHeader } from './AppHeader';
import { useNav } from '../App';
import { getSubjectById } from './data';
import { useFavorites } from './useFavorites';

export function ProfileScreen() {
  const { goBack, navigate } = useNav();
  const { favoriteIds, removeFavorite } = useFavorites();

  const favoriteSubjects = favoriteIds
    .map(id => getSubjectById(id))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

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
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
              <GraduationCap size={20} className="text-emerald-600" />
            </div>
            <div>
              <h1 className="text-foreground" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                Meu Perfil
              </h1>
              <p className="text-muted-foreground text-xs">
                Disciplinas que você favoritou nas recomendações
              </p>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-foreground" style={{ fontSize: '1rem', fontWeight: 600 }}>
              Disciplinas Favoritadas
            </h2>
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
              {favoriteSubjects.length} {favoriteSubjects.length === 1 ? 'disciplina' : 'disciplinas'}
            </span>
          </div>

          {favoriteSubjects.length === 0 ? (
            <div className="text-center py-10">
              <Star size={32} className="text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="text-sm text-muted-foreground mb-1">Você ainda não favoritou nenhuma disciplina.</p>
              <p className="text-xs text-muted-foreground mb-4">
                Vá até a tela de Recomendação de Matrícula e toque na estrela de uma disciplina para salvá-la aqui.
              </p>
              <button
                onClick={() => navigate({ id: 'recommendation' })}
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors text-sm"
                style={{ fontWeight: 600 }}
              >
                <Star size={14} />
                Ir para Recomendações
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {favoriteSubjects.map(subject => (
                <div
                  key={subject.id}
                  className="p-4 rounded-lg border border-border bg-secondary/30 flex items-start justify-between gap-3"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1 flex-wrap">
                      <span className="text-xs text-muted-foreground" style={{ fontFamily: 'monospace' }}>
                        {subject.code}
                      </span>
                      <span
                        className={`text-xs px-2 py-0.5 rounded-full ${modalityColor[subject.modality] ?? ''}`}
                        style={{ fontWeight: 500 }}
                      >
                        <Monitor size={10} className="inline mr-1" />
                        {subject.modality}
                      </span>
                    </div>
                    <p className="text-sm text-foreground" style={{ fontWeight: 600 }}>{subject.name}</p>
                    <div className="flex items-center gap-1.5 mt-1 text-xs text-muted-foreground">
                      <Clock size={11} />
                      {subject.workload}h
                    </div>
                  </div>
                  <button
                    onClick={() => removeFavorite(subject.id)}
                    title="Remover dos favoritos"
                    className="shrink-0 flex items-center gap-1 text-xs text-muted-foreground hover:text-red-600 bg-card border border-border px-2 py-1 rounded-full transition-colors"
                  >
                    <BookmarkX size={12} />
                    Remover
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}