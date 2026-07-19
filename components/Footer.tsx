export default function Footer() {
  return (
    <footer className="bg-[var(--color-charcoal)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-center sm:flex-row sm:text-left">
        <p className="font-display text-sm font-semibold text-[var(--color-warmwhite)]/80">
          P. Senthil Kumar
        </p>
        <p className="font-mono-tc text-[10px] uppercase tracking-[0.15em] text-[var(--color-fog)]">
          &copy; {new Date().getFullYear()} — Cut, Coloured &amp; Delivered
        </p>
      </div>
    </footer>
  );
}
