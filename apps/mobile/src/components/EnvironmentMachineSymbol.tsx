import { useAtomValue } from "@effect/atom-react";
import { osLogos, splitEnvironmentIconKind } from "@t3tools/client-runtime/environment-icon";
import type { EnvironmentIconKind, EnvironmentMachineKind } from "@t3tools/contracts";
import { msg, useMessages, type Msg } from "gt-react-native";

import { SourceControlIcon } from "../features/projects/SourceControlIcon";
import { osIconsEnabledAtom } from "../state/preferences";
import { SymbolView, type AppSymbolName } from "./ui/AppSymbol";

export const ENVIRONMENT_MACHINE_SYMBOLS = {
  server: "server.rack",
  cloud: "cloud",
  linux: "terminal",
  desktop: "desktopcomputer",
  laptop: "laptopcomputer",
  "mac-mini": "macmini",
  "mac-studio": "macstudio",
} as const satisfies Record<EnvironmentMachineKind, AppSymbolName>;

const ENVIRONMENT_MACHINE_KIND_LABELS: Record<EnvironmentMachineKind, string | Msg> = {
  server: msg({ context: "machine type" })`Server`,
  cloud: msg("Cloud VM"),
  linux: msg("Linux/WSL"),
  desktop: msg({ context: "machine type" })`Desktop`,
  laptop: msg("Laptop"),
  "mac-mini": msg("Mini PC"),
  "mac-studio": msg("Workstation"),
};

export function EnvironmentMachineSymbol(props: {
  readonly kind: EnvironmentIconKind;
  readonly size: number;
  readonly tintColorClassName: string;
}) {
  const m = useMessages();
  const osIconsEnabled = useAtomValue(osIconsEnabledAtom);
  const { os, machine } = splitEnvironmentIconKind(props.kind);
  const accessibilityLabel = m(ENVIRONMENT_MACHINE_KIND_LABELS[machine]);
  if (os !== null && osIconsEnabled) {
    return (
      <SourceControlIcon
        accessibilityLabel={accessibilityLabel}
        icon={osLogos[os]}
        size={props.size}
        colorClassName="accent-icon"
      />
    );
  }
  return (
    <SymbolView
      accessibilityLabel={accessibilityLabel}
      name={ENVIRONMENT_MACHINE_SYMBOLS[machine]}
      size={props.size}
      tintColorClassName={props.tintColorClassName}
      type="monochrome"
    />
  );
}
