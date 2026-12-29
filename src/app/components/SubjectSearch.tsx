import { useState } from 'react';
import { ArrowLeft, Search, ChevronDown } from 'lucide-react';
import { AppHeader } from './AppHeader';
import * as Select from '@radix-ui/react-select';
import { useNav } from '../App';
import { MAIN_SUBJECTS } from './data';

interface Props {
  mode: 'a' | 'b';
}

export function SubjectSearch({ mode }: Props) {
  const { navigate, goBack } = useNav();
  const [selectedId, setSelectedId] = useState('');
  const [error, setError] = useState('');

  function handleSearch() {
    if (!selectedId) {
      setError('Selecione uma disciplina para buscar.');
      return;
    }
    setError('');
    if (mode === 'a') {
      navigate({ id: 'subject-detail-a', subjectId: selectedId });
    } else {
      navigate({ id: 'subject-detail-b', subjectId: selectedId });
    }
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <AppHeader />

      <main className="flex-1 px-4 py-8 max-w-2xl mx-auto w-full">
        <button
          onClick={goBack}
          className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          Voltar
        </button>

        <div className="bg-card border border-border rounded-xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <Search size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-foreground" style={{ fontSize: '1.2rem', fontWeight: 700 }}>
                Consultar Disciplina
              </h1>
              <p className="text-muted-foreground text-xs">
                {mode === 'a' ? 'Selecione uma disciplina para ver detalhes completos' : 'Pesquise uma disciplina pelo catálogo'}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm text-foreground mb-2" style={{ fontWeight: 500 }}>
                Disciplina
              </label>
              <Select.Root value={selectedId} onValueChange={setSelectedId}>
                <Select.Trigger className="flex w-full items-center justify-between px-3 py-2.5 rounded-lg border border-border bg-input-background text-sm text-foreground outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all cursor-pointer">
                  <Select.Value placeholder="Selecione uma disciplina..." />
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
                    <Select.Viewport className="max-h-72 overflow-y-auto p-1">
                      {MAIN_SUBJECTS.map(s => (
                        <Select.Item
                          key={s.id}
                          value={s.id}
                          className="flex items-center px-3 py-2 rounded-md text-sm text-foreground cursor-pointer hover:bg-secondary outline-none data-[highlighted]:bg-secondary transition-colors"
                        >
                          <Select.ItemText>
                            <span className="text-muted-foreground mr-2" style={{ fontFamily: 'monospace', fontSize: '0.75rem' }}>
                              {s.code}
                            </span>
                            {s.name}
                          </Select.ItemText>
                        </Select.Item>
                      ))}
                    </Select.Viewport>
                  </Select.Content>
                </Select.Portal>
              </Select.Root>
              {error && <p className="text-destructive text-xs mt-1.5">{error}</p>}
            </div>

            <button
              onClick={handleSearch}
              className="w-full bg-primary text-primary-foreground py-2.5 rounded-lg hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
              style={{ fontWeight: 600 }}
            >
              <Search size={16} />
              Buscar
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
