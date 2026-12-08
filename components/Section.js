// Shared wrapper: consistent spacing, anchor id and heading.
export default function Section({ id, title, children }) {
  return (
    <section id={id} data-reveal className="px-5 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-3xl font-bold mb-10 border-l-4 border-brand pl-4">{title}</h2>
        {children}
      </div>
    </section>
  );
}
