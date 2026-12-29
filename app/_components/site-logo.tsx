type SiteLogoProps = {
  variant?: "nav" | "footer";
};

export function SiteLogo({ variant = "nav" }: SiteLogoProps) {
  return (
    <span className={`logo logo-${variant}`}>
      <span className="logo-script">Nails by</span>
      <span className="logo-name">
        <span className="logo-rule" aria-hidden="true" />
        Alda
        <span className="logo-rule" aria-hidden="true" />
      </span>
    </span>
  );
}
