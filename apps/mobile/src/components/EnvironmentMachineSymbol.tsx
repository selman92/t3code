import {
  isOsLogoKind,
  osLogos,
  type EnvironmentIconKind,
} from "@t3tools/client-runtime/environment-icon";
import type { EnvironmentMachineKind } from "@t3tools/contracts";
import { msg, useMessages, type Msg } from "gt-react-native";

import { SourceControlIcon } from "../features/projects/SourceControlIcon";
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
  readonly kind: EnvironmentMachineKind;
  readonly size: number;
  readonly tintColorClassName: string;
}) {
  const m = useMessages();
  return (
    <SymbolView
      accessibilityLabel={m(ENVIRONMENT_MACHINE_KIND_LABELS[props.kind])}
      name={ENVIRONMENT_MACHINE_SYMBOLS[props.kind]}
      size={props.size}
      tintColorClassName={props.tintColorClassName}
      type="monochrome"
    />
  );
}

/**
 * A thread list's machine icon: the system's logo in its own colors, else the machine symbol.
 * The logo is decorative: callers name the machine.
 */
export function EnvironmentIcon(props: {
  readonly kind: EnvironmentIconKind;
  readonly size: number;
  readonly tintColorClassName: string;
}) {
  const { kind } = props;
  if (!isOsLogoKind(kind)) return <EnvironmentMachineSymbol {...props} kind={kind} />;
  return <SourceControlIcon icon={osLogos[kind]} size={props.size} colorClassName="accent-icon" />;
}
