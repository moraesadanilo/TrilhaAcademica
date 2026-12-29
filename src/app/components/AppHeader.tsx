import { BookMarked } from 'lucide-react';

interface Props {
  rightSlot?: React.ReactNode;
}

export function AppHeader({ rightSlot }: Props) {
  return (
    <header className="bg-primary px-6 py-4 shadow-md">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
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
        {rightSlot && <div>{rightSlot}</div>}
      </div>
    </header>
  );
}
