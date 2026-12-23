import type { Text } from '../data';

// Texto pronto aparece normalmente. Campo ainda sem dado ({ fill }) aparece
// marcado em rosa só no `npm run dev`; no site publicado ele não aparece.
export const isFill = (v: Text) => typeof v !== 'string';

export function Value({ v }: { v: Text }) {
  if (typeof v === 'string') return <>{v}</>;
  if (import.meta.env.PROD) return null;
  return <span className="fill">{v.fill}</span>;
}
