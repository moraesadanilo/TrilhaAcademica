import { useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'favoriteSubjectIds';

function readFavorites(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function writeFavorites(ids: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // localStorage indisponível (ex: modo privado/SSR) — falha silenciosa
  }
}

/**
 * Hook de favoritos de disciplinas.
 * Usa localStorage como fonte de verdade, então qualquer tela que monte este
 * hook (RecommendationScreen, ProfileScreen, etc.) lê o mesmo conjunto de IDs.
 *
 * TODO: quando houver backend/autenticação real, substituir o armazenamento
 * local por uma chamada de API vinculada ao usuário logado.
 */
export function useFavorites() {
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => readFavorites());

  // Mantém sincronizado caso outra aba/tela altere o localStorage
  useEffect(() => {
    function handleStorage(e: StorageEvent) {
      if (e.key === STORAGE_KEY) {
        setFavoriteIds(readFavorites());
      }
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    writeFavorites(favoriteIds);
  }, [favoriteIds]);

  const isFavorite = useCallback(
    (subjectId: string) => favoriteIds.includes(subjectId),
    [favoriteIds]
  );

  const toggleFavorite = useCallback((subjectId: string) => {
    setFavoriteIds(prev =>
      prev.includes(subjectId) ? prev.filter(id => id !== subjectId) : [...prev, subjectId]
    );
  }, []);

  const removeFavorite = useCallback((subjectId: string) => {
    setFavoriteIds(prev => prev.filter(id => id !== subjectId));
  }, []);

  return { favoriteIds, isFavorite, toggleFavorite, removeFavorite };
}