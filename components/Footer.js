import Logo from "./Logo";
export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8">
      <div className="mx-auto max-w-6xl flex flex-wrap items-center justify-between gap-3 text-sm text-muted">
        <span className="flex items-center gap-3"><Logo size={28} /> Kiran Krishnan</span>
        <span>© {new Date().getFullYear()} Kiran Krishnan.</span>
      </div>
    </footer>
  );
}
