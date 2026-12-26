import { useAtomValue } from "@effect/atom-react";
import { splitEnvironmentIconKind } from "@t3tools/client-runtime/environment-icon";
import { MACHINE_SYMBOLS } from "@t3tools/client-runtime/machine-symbols";
import type { EnvironmentMachineKind } from "@t3tools/contracts/environment";
import type { EnvironmentIconKind } from "@t3tools/contracts/server";

import { preferencesAtom } from "../state/preferences.ts";
import { Icon } from "./Icon.tsx";
import { useTheme } from "./theme.ts";

export const ENVIRONMENT_MACHINE_SYMBOLS: Record<EnvironmentMachineKind, string> = MACHINE_SYMBOLS;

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
