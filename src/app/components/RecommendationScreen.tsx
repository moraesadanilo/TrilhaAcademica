import { useState } from 'react';
import {
  ArrowLeft,
  Star,
  ChevronDown,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  Clock,
  Monitor,
  TrendingUp,
  BarChart3,
} from 'lucide-react';
import { AppHeader } from './AppHeader';
import * as Select from '@radix-ui/react-select';
import { useNav } from '../App';
import {
  PROFESSIONAL_AREAS,
  AREA_RECOMMENDATIONS,
  getSubjectById,
  MOCK_COMPLETED_SUBJECTS,
  getPerformanceBasedRecommendation,
  getProgressBasedRecommendation,
  type Subject,
} from './data';
import { useFavorites } from './useFavorites';

type RecommendationMode = 'area' | 'performance' | 'progress';

type DisplayItem = {
  subject: Subject;
  prereqsMet: boolean;
  alreadyCompleted: boolean;
  /** Texto auxiliar específico do modo (ex.: matérias correlatas que geraram a sugestão) */
  extraNote?: string;
};

const MODE_OPTIONS: Array<{ id: RecommendationMode; label: string; icon: typeof Star }> = [
  { id: 'area', label: 'Por Área de Atuação', icon: Star },
  { id: 'performance', label: 'Por Desempenho em Correlatas', icon: TrendingUp },
  { id: 'progress', label: 'Por Progresso na Grade', icon: BarChart3 },
];

export function RecommendationScreen() {
  const { goBack, navigate } = useNav();
  const { isFavorite, toggleFavorite, favoriteIds } = useFavorites();

  const [mode, setMode] = useState<RecommendationMode>('area');
  const [selectedArea, setSelectedArea] = useState('');
  const [searched, setSearched] = useState(false);

  function handleModeChange(newMode: RecommendationMode) {
    setMode(newMode);
    setSearched(false);
  }

  function handleSearch() {
    if (mode === 'area' && !selectedArea) return;
    setSearched(true);
  }

  // ----- Monta os dados de exibição de acordo com o modo selecionado -----

  let rationale = '';
  let displayItems: DisplayItem[] = [];
  let resultTitle = '';
  let progressPercent: number | null = null;

  if (mode === 'area' && selectedArea) {
    const recommendation = AREA_RECOMMENDATIONS[selectedArea];
    if (recommendation) {
      rationale = recommendation.rationale;
      resultTitle = `Disciplinas Recomendadas para ${selectedArea}`;
      displayItems = recommendation.subjectIds
        .map(id => {
          const subject = getSubjectById(id);
          if (!subject) return null;
          const prereqsMet = subject.prerequisites.every(p => MOCK_COMPLETED_SUBJECTS.includes(p.subjectId));
          const alreadyCompleted = MOCK_COMPLETED_SUBJECTS.includes(subject.id);
          return { subject, prereqsMet, alreadyCompleted };
        })
        .filter((i): i is DisplayItem => i !== null);
    }
  } else if (mode === 'performance') {
    const { items, rationale: r } = getPerformanceBasedRecommendation();
    rationale = r;
    resultTitle = 'Disciplinas Recomendadas com Base no seu Desempenho';
    displayItems = items.map(item => {
      const prereqsMet = item.subject.prerequisites.every(p => MOCK_COMPLETED_SUBJECTS.includes(p.subjectId));
      const basedOnText = item.basedOn.map(b => `${b.subject.name} (nota ${b.grade.toFixed(1)})`).join(', ');
      return {
        subject: item.subject,
        prereqsMet,
        alreadyCompleted: false,
        extraNote: `Sugerida por bom desempenho em: ${basedOnText}`,
      };
    });
  } else if (mode === 'progress') {
    const { items, rationale: r, progressPercent: pct } = getProgressBasedRecommendation();
    rationale = r;
    progressPercent = pct;
    resultTitle = 'Próximos Passos na sua Grade';
    displayItems = items.map(subject => {
      const prereqsMet = subject.prerequisites.every(p => MOCK_COMPLETED_SUBJECTS.includes(p.subjectId));
      return { subject, prereqsMet, alreadyCompleted: false };
    });
  }

  const modalityColor: Record<string, string> = {
    Presencial: 'bg-emerald-50 text-emerald-700',
    EAD: 'bg-blue-50 text-blue-700',
    Híbrida: 'bg-amber-50 text-amber-700',
  };

  const favoriteSubjects = favoriteIds
    .map(id => getSubjectById(id))
    .filter((s): s is Subject => Boolean(s));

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
          <div className="flex items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 flex items-center justify-center">
                <Star size={20} className="text-emerald-600" />
              </div>
              <div>
                <h1 className="text-foreground" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                  Recomendação de Matrícula
                </h1>
                <p className="text-muted-foreground text-xs">
                  Sugestões baseadas no seu perfil e histórico importado
                </p>
              </div>
            </div>

            {favoriteSubjects.length > 0 && (
              <button
                onClick={() => navigate({ id: 'profile' })}
                className="shrink-0 flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-full hover:bg-amber-100 transition-colors"
                style={{ fontWeight: 500 }}
              >
                <Star size={12} className="fill-current" />
                {favoriteSubjects.length} favoritada{favoriteSubjects.length > 1 ? 's' : ''}
              </button>
            )}
          </div>

          {/* Seletor do tipo de recomendação */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-4">
            {MODE_OPTIONS.map(opt => {
              const Icon = opt.icon;
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => handleModeChange(opt.id)}
                  className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border text-xs transition-colors ${
                    active
                      ? 'border-primary bg-primary text-primary-foreground'
                      : 'border-border bg-input-background text-foreground hover:bg-secondary'
                  }`}
                  style={{ fontWeight: 600 }}
                >
                  <Icon size={14} />
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            {mode === 'area' && (
              <div>
                <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 500 }}>
                  Área de Atuação Profissional
                </label>
                <Select.Root value={selectedArea} onValueChange={(v) => { setSelectedArea(v); setSearched(false); }}>
                  <Select.Trigger className="flex w-full items-center justify-between px-3 py-2.5 rounded-lg border border-border bg-input-background text-sm text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all cursor-pointer">
                    <Select.Value placeholder="Selecione uma área..." />
                    <Select.Icon>
                      <ChevronDown size={16} className="text-muted-foreground" />
                    </Select.Icon>
                  </Select.Trigger>
                  <Select.Portal>
                    <Select.Content
                      className="z-50 w-[var(--radix-select-trigger-width)] overflow-hidden rounded-lg border border-border bg-card shadow-lg"
                      position="popper"
                      sideOffset={4}
                    >
                      <Select.Viewport className="max-h-60 overflow-y-auto p-1">
                        {PROFESSIONAL_AREAS.map(area => (
                          <Select.Item
                            key={area}
                            value={area}
                            className="flex items-center px-3 py-2 rounded-md text-sm text-foreground cursor-pointer hover:bg-secondary outline-none data-[highlighted]:bg-secondary transition-colors"
                          >
                            <Select.ItemText>{area}</Select.ItemText>
                          </Select.Item>
                        ))}
                      </Select.Viewport>
                    </Select.Content>
                  </Select.Portal>
                </Select.Root>
              </div>
            )}

            {mode === 'performance' && (
              <p className="text-xs text-muted-foreground bg-secondary/50 rounded-lg p-3">
                Vamos sugerir disciplinas com base no seu bom desempenho em matérias correlatas que você já cursou.
              </p>
            )}

            {mode === 'progress' && (
              <p className="text-xs text-muted-foreground bg-secondary/50 rounded-lg p-3">
                Vamos sugerir os próximos passos considerando o quanto você já avançou na grade do curso.
              </p>
            )}

            <button
              onClick={handleSearch}
              disabled={mode === 'area' && !selectedArea}
              className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg hover:bg-primary/90 disabled:opacity-50 transition-colors flex items-center justify-center gap-2"
              style={{ fontWeight: 600 }}
            >
              <Star size={16} />
              Obter Recomendações
            </button>
          </div>
        </div>

        {searched && displayItems.length > 0 && (
          <>
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-4">
              <p className="text-xs text-muted-foreground uppercase tracking-wide mb-1" style={{ fontWeight: 600 }}>
                Análise do histórico
              </p>
              <p className="text-sm text-foreground leading-relaxed">{rationale}</p>
              <div className="mt-3 pt-3 border-t border-emerald-200 flex items-center gap-2 text-xs text-muted-foreground">
                <CheckCircle2 size={13} className="text-emerald-600" />
                <span>
                  Baseado em {MOCK_COMPLETED_SUBJECTS.length} disciplinas concluídas no seu histórico
                  {progressPercent !== null ? ` · ${progressPercent}% da grade concluída` : ''}
                </span>
              </div>
            </div>

            {/* Aviso sobre confirmação de oferta no SIGAA */}
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-4 flex items-start gap-2.5">
              <AlertTriangle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-800 leading-relaxed">
                Verifique a oferta no SIGAA. Esta disciplina é recomendada com base no seu perfil, mas não confirmamos se há turmas abertas.
              </p>
            </div>

            <div className="bg-card border border-border rounded-xl shadow-sm p-6">
              <h2 className="text-foreground mb-4" style={{ fontSize: '1rem', fontWeight: 600 }}>
                {resultTitle}
                {mode === 'area' && (
                  <>
                    {' '}para <span className="text-primary">{selectedArea}</span>
                  </>
                )}
              </h2>
              <div className="space-y-3">
                {displayItems.map(item => {
                  const { subject, prereqsMet, alreadyCompleted, extraNote } = item;
                  const favorited = isFavorite(subject.id);
                  return (
                    <div
                      key={subject.id}
                      className={`p-4 rounded-lg border ${alreadyCompleted ? 'border-muted bg-muted/30 opacity-60' : prereqsMet ? 'border-emerald-200 bg-emerald-50/50' : 'border-amber-200 bg-amber-50/50'}`}
                    >
                      <div className="flex items-start justify-between gap-3">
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
                          {extraNote && (
                            <p className="mt-2 text-xs text-muted-foreground italic">{extraNote}</p>
                          )}
                        </div>
                        <div className="shrink-0 flex flex-col items-end gap-2">
                          <button
                            onClick={() => toggleFavorite(subject.id)}
                            title={favorited ? 'Remover dos favoritos' : 'Favoritar disciplina'}
                            className={`p-1.5 rounded-full transition-colors ${
                              favorited
                                ? 'text-amber-500 hover:text-amber-600'
                                : 'text-muted-foreground hover:text-amber-500'
                            }`}
                          >
                            <Star size={18} className={favorited ? 'fill-current' : ''} />
                          </button>
                          {alreadyCompleted ? (
                            <span className="flex items-center gap-1 text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
                              <CheckCircle2 size={12} />
                              Cursada
                            </span>
                          ) : prereqsMet ? (
                            <span className="flex items-center gap-1 text-xs text-emerald-700 bg-emerald-100 px-2 py-1 rounded-full" style={{ fontWeight: 500 }}>
                              <CheckCircle2 size={12} />
                              Pré-req. OK
                            </span>
                          ) : (
                            <span className="flex items-center gap-1 text-xs text-amber-700 bg-amber-100 px-2 py-1 rounded-full" style={{ fontWeight: 500 }}>
                              <AlertCircle size={12} />
                              Pré-req. pendente
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-emerald-600" />
                    Pré-requisitos atendidos
                  </span>
                  <span className="flex items-center gap-1.5">
                    <AlertCircle size={12} className="text-amber-600" />
                    Pré-requisitos pendentes
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle2 size={12} className="text-muted-foreground" />
                    Já cursada
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Star size={12} className="text-amber-500 fill-current" />
                    Favoritada
                  </span>
                </div>
              </div>
            </div>
          </>
        )}

        {searched && displayItems.length === 0 && (
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 text-center">
            <AlertCircle size={28} className="text-muted-foreground mx-auto mb-2 opacity-50" />
            <p className="text-sm text-muted-foreground">
              Não encontramos recomendações para este modo com os dados do seu histórico atual.
            </p>
          </div>
        )}

        {/* Disciplinas favoritadas, visíveis direto nesta tela */}
        {favoriteSubjects.length > 0 && (
          <div className="bg-card border border-border rounded-xl shadow-sm p-6 mt-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-foreground flex items-center gap-2" style={{ fontSize: '1rem', fontWeight: 600 }}>
                <Star size={16} className="text-amber-500 fill-current" />
                Suas Disciplinas Favoritadas
              </h2>
              <button
                onClick={() => navigate({ id: 'profile' })}
                className="text-xs text-primary hover:underline"
                style={{ fontWeight: 500 }}
              >
                Ver no Perfil
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {favoriteSubjects.map(subject => (
                <span
                  key={subject.id}
                  className="flex items-center gap-1.5 text-xs text-foreground bg-secondary/60 border border-border px-2.5 py-1.5 rounded-full"
                >
                  <span style={{ fontFamily: 'monospace' }} className="text-muted-foreground">{subject.code}</span>
                  {subject.name}
                  <button
                    onClick={() => toggleFavorite(subject.id)}
                    className="text-muted-foreground hover:text-red-600 ml-0.5"
                    title="Remover dos favoritos"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}