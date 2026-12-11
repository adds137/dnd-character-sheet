import { Switch } from "@/components/ui/switch";
import { CharacterOptions, LevelUpStyle } from "@/types";
import SectionHeading from "@/components/character-creation/SectionHeading";

// Configuration for additional options.
// Add new options here when needed.
type ExtraOption = {
  id: string;
  label: string;
  description?: string;
  type: "text" | "select" | "checkbox";
  options?: string[];
  defaultValue?: string | boolean;
};

// Add future character creation options here.
// For example, a source book dropdown:
//
// {
//   id: "sourceBook",
//   label: "Source Book",
//   description: "Choose which source books are available.",
//   type: "select",
//   options: ["Player's Handbook", "All Sources"],
//   defaultValue: "Player's Handbook",
// },
const extraCharacterOptions: ExtraOption[] = [];

interface CharacterOptionsTabProps {
  extraOptions: CharacterOptions;
  onChange: (options: CharacterOptions) => void;
}

export default function CharacterOptionsTab({
  extraOptions,
  onChange,
}: CharacterOptionsTabProps) {
  const updateOption = (id: string, value: string | boolean) => {
    onChange({ ...extraOptions, [id]: value });
  };

  const fieldClass =
    "w-full rounded-lg border border-[#57452e] bg-[#191710] px-4 py-3 text-[#ead9b8] outline-none transition focus:border-amber-600 focus:ring-1 focus:ring-amber-600";
  const labelClass = "mb-2 block text-sm font-medium text-[#d8c39e]";

  return (
    <div className="max-w-3xl">
      <SectionHeading
        title="Character Options"
        description="Configure the settings for your character"
      />

      <div className="mt-8 space-y-8">
        {/* LEVEL UP STYLE */}
        <div>
          <label htmlFor="levelUpStyle" className={labelClass}>
            Level Up Style
          </label>

          <select
            id="levelUpStyle"
            value={extraOptions.levelUpStyle}
            onChange={(event) =>
              updateOption("levelUpStyle", event.target.value as LevelUpStyle)
            }
            className={fieldClass}
          >
            <option value="Milestone">Milestone</option>
            <option value="XP">XP</option>
          </select>

          <p className="mt-2 text-xs text-stone-500">
            Choose how your character gains levels
          </p>
        </div>

        {/* NO COIN WEIGHT */}
        <div className="flex items-center justify-between gap-6 rounded-lg border border-[#493b28] bg-[#1d1a13] p-4">
          <div>
            <label
              htmlFor="noCoinWeight"
              className="font-medium text-[#e8d5ad]"
            >
              No Coin Weight?
            </label>

            <p className="mt-1 text-xs text-stone-500">
              Coins will not contribute to your character's carrying weight
            </p>
          </div>

          <Switch
            id="noCoinWeight"
            checked={extraOptions.noCoinWeight}
            onCheckedChange={(checked) => updateOption("noCoinWeight", checked)}
            className="data-checked:bg-emerald-600 data-unchecked:bg-zinc-700"
          />
        </div>

        {/* ADDITIONAL OPTIONS */}
        {extraCharacterOptions.map((option) => (
          <div key={option.id}>
            <label htmlFor={option.id} className={labelClass}>
              {option.label}
            </label>

            {option.description && (
              <p className="mb-2 text-xs text-stone-500">
                {option.description}
              </p>
            )}

            {option.type === "text" && (
              <input
                id={option.id}
                type="text"
                value={String(extraOptions[option.id] ?? "")}
                onChange={(event) =>
                  updateOption(option.id, event.target.value)
                }
                className={fieldClass}
              />
            )}

            {option.type === "select" && (
              <select
                id={option.id}
                value={String(extraOptions[option.id] ?? "")}
                onChange={(event) =>
                  updateOption(option.id, event.target.value)
                }
                className={fieldClass}
              >
                {option.options?.map((value) => (
                  <option key={value} value={value}>
                    {value}
                  </option>
                ))}
              </select>
            )}

            {option.type === "checkbox" && (
              <Switch
                id={option.id}
                checked={Boolean(extraOptions[option.id])}
                onCheckedChange={(checked) => updateOption(option.id, checked)}
                className="data-checked:bg-emerald-600 data-unchecked:bg-zinc-700"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
