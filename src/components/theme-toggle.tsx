export function ThemeToggle() {
  return (
    <button className="utility-button" type="button" data-theme-toggle aria-label="Toggle color theme">
      <span aria-hidden="true">LIGHT / DARK</span>
    </button>
  );
}
