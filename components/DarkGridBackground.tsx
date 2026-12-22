export default function DarkGridBackground({ half = false }: { half?: boolean } = {}) {
  return <div className={`dark-grid-background${half ? " dark-grid-background--half" : ""}`} aria-hidden="true">
    {[0, 1, 2, 3, 4, 5].map((line) => <i key={line} />)}
  </div>;
}
