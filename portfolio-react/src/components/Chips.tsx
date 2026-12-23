export function Chips({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <div className="chips">
      {items.map((i) => (
        <span key={i}>{i}</span>
      ))}
    </div>
  );
}
