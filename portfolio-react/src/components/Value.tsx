import type { Text } from '../data';

// Mostra um texto ou, se ainda faltar o dado, um campo marcado para preencher.
export function Value({ v }: { v: Text }) {
  if (typeof v === 'string') return <>{v}</>;
  return <span className="fill">{v.fill}</span>;
}
