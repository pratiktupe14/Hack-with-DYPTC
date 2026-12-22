export function IronManBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[#080810]"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 60% 45% at 20% 10%, rgba(185,28,28,0.16), transparent 65%), radial-gradient(ellipse 55% 45% at 85% 25%, rgba(56,189,248,0.12), transparent 65%), radial-gradient(ellipse 40% 35% at 50% 85%, rgba(251,191,36,0.08), transparent 60%)",
      }}
    />
  );
}
