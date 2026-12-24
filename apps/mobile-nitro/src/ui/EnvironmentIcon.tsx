import { useAtomValue } from "@effect/atom-react";
import { splitEnvironmentIconKind } from "@t3tools/client-runtime/environment-icon";
import type { EnvironmentIconKind, EnvironmentMachineKind } from "@t3tools/contracts";

import { preferencesAtom } from "../state/preferences.ts";
import { Icon } from "./Icon.tsx";
import { useTheme } from "./theme.ts";

export const ENVIRONMENT_MACHINE_SYMBOLS: Record<EnvironmentMachineKind, string> = {
  server: "server.rack",
  cloud: "cloud",
  linux: "terminal",
  desktop: "desktopcomputer",
  laptop: "laptopcomputer",
  "mac-mini": "macmini",
  "mac-studio": "macstudio",
};

export function EnvironmentIcon(props: {
  readonly kind: EnvironmentIconKind;
  readonly size: number;
  readonly color: string;
  /** The Apple logo's color, on a surface with its own text color. */
  readonly foreground?: string;
  readonly opacity?: number;
}) {
  const theme = useTheme();
  const osIconsEnabled = useAtomValue(preferencesAtom, (preferences) => preferences.osIconsEnabled);
  const { os, machine } = splitEnvironmentIconKind(props.kind);
  const logo = os !== null && osIconsEnabled;
  return (
    <Icon
      name={logo ? `sourcecontrol.os-${os}` : ENVIRONMENT_MACHINE_SYMBOLS[machine]}
      size={props.size}
      color={logo ? (props.foreground ?? theme.foreground) : props.color}
      opacity={props.opacity ?? 1}
    />
  );
}
