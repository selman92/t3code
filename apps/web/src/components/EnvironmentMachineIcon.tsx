import {
  isOsLogoKind,
  osLogos,
  type EnvironmentIconKind,
} from "@t3tools/client-runtime/environment-icon";
import type { EnvironmentMachineKind } from "@t3tools/contracts";
import { msg, type Msg } from "gt-react";
import { CloudIcon, LaptopIcon, MonitorIcon, ServerIcon, type LucideProps } from "lucide-react";
import type { FunctionComponent, SVGProps } from "react";

import { cn } from "~/lib/utils";
import { LinuxIcon } from "./Icons";
import { SourceControlIconArtwork } from "./SourceControlIconArtwork";

function LucideLike(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    />
  );
}

function MacMiniIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <LucideLike {...props}>
      <rect width="18" height="12" x="3" y="6" rx="2.5" />
      <circle cx="7.5" cy="12" r="1" fill="currentColor" stroke="none" />
    </LucideLike>
  );
}

function MacStudioIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <LucideLike {...props}>
      <rect width="18" height="14" x="3" y="5" rx="2" />
      <path d="M7 15h.01M11 15h.01M15 15h.01" />
    </LucideLike>
  );
}

const ICON_BY_KIND: Record<EnvironmentMachineKind, FunctionComponent<LucideProps>> = {
  server: ServerIcon,
  cloud: CloudIcon,
  linux: LinuxIcon,
  desktop: MonitorIcon,
  laptop: LaptopIcon,
  "mac-mini": MacMiniIcon,
  "mac-studio": MacStudioIcon,
};

export const ENVIRONMENT_MACHINE_KIND_LABELS: Record<EnvironmentMachineKind, string | Msg> = {
  server: msg("Server"),
  cloud: msg("Cloud VM"),
  linux: msg("Linux/WSL"),
  desktop: msg({ context: "machine type" })`Desktop`,
  laptop: msg("Laptop"),
  "mac-mini": msg("Mini PC"),
  "mac-studio": msg("Workstation"),
};

export function environmentMachineIcon(
  kind: EnvironmentMachineKind,
): FunctionComponent<LucideProps> {
  return ICON_BY_KIND[kind];
}

export function EnvironmentMachineIcon({
  kind,
  ...props
}: LucideProps & { readonly kind: EnvironmentMachineKind }) {
  const Icon = ICON_BY_KIND[kind];
  return <Icon {...props} />;
}

/** Decorative: callers name the machine. */
export function EnvironmentIcon(props: {
  readonly kind: EnvironmentIconKind;
  readonly className: string;
}) {
  if (!isOsLogoKind(props.kind)) {
    return <EnvironmentMachineIcon aria-hidden kind={props.kind} className={props.className} />;
  }
  return (
    <SourceControlIconArtwork
      icon={osLogos[props.kind]}
      // Settled rows mute every element inside them, so the color goes on the paths, as important.
      // A theme can pair a light page with a dark sidebar, so the sidebar needs its own color.
      className={cn(
        props.className,
        "stroke-transparent not-forced-colors:*:text-foreground!",
        "not-forced-colors:[[data-app-sidebar]_&>*]:text-sidebar-foreground!",
      )}
    />
  );
}
