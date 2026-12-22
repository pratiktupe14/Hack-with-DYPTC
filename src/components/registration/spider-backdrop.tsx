import { THEME_ENVIRONMENTS } from "@/config/environments";
import { EnvironmentBackdrop } from "@/components/cinematic/environment-backdrop";

export function SpiderBackdrop() {
  return (
    <EnvironmentBackdrop
      environment={THEME_ENVIRONMENTS["spider-man"]}
      accentColor="#DC2626"
      secondaryColor="#2563EB"
      priority
      scrim="hero"
    />
  );
}
