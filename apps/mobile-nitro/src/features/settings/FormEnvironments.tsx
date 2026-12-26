import {
  type environmentFormTargets,
  environmentFormFixedNote,
  environmentFormProblem,
  type FormEnvironment,
} from "@t3tools/client-runtime/environment-form";
import type { MatrixEnvironment } from "@t3tools/client-runtime/environment-matrix";
import type { EnvironmentId } from "@t3tools/contracts/baseSchemas";
import { msg, type Msg } from "gt-i18n";

import { useMessages } from "../../i18n/messages.ts";
import { EnvironmentIcon } from "../../ui/EnvironmentIcon.tsx";
import { GroupedSection } from "../../ui/Grouped.tsx";
import { useTheme } from "../../ui/theme.ts";
import { ChoiceRow } from "./controls.tsx";

/** Where a form saves to, one or several environments, and what the last save missed. */
export function FormEnvironments<Environment extends MatrixEnvironment>(props: {
  readonly targets: ReturnType<typeof environmentFormTargets<Environment, unknown>>;
  readonly attempted: boolean;
  readonly saving: boolean;
  readonly note: (entry: FormEnvironment<Environment>) => string | Msg | null;
  readonly onToggle: (environmentId: EnvironmentId) => void;
}) {
  const m = useMessages();
  const theme = useTheme();
  const { targets, saving } = props;
  const fixedNote = environmentFormFixedNote(targets);
  return (
    <GroupedSection
      title={m(msg("Environments"))}
      separated
      problem={environmentFormProblem(targets, props.attempted && !saving, m)}
      {...(fixedNote === null ? {} : { footer: m(fixedNote) })}
    >
      {targets.listed.map((entry) => {
        const { environment, picked, saved, blocked } = entry;
        const note = props.note(entry);
        const disabled = saving || saved || (blocked !== null && !picked);
        const dimmed = blocked !== null;
        return (
          <ChoiceRow
            key={environment.environmentId}
            title={environment.label}
            leading={
              <EnvironmentIcon
                kind={environment.machine}
                size={22}
                color={disabled || dimmed ? theme.tertiary : theme.iconMuted}
              />
            }
            {...(note === null ? {} : { description: m(note) })}
            dimmed={dimmed}
            selected={saved || picked}
            // One that can't take it can still be let go of.
            disabled={disabled}
            onPress={() => props.onToggle(environment.environmentId)}
          />
        );
      })}
    </GroupedSection>
  );
}
