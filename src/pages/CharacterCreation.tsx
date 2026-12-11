import type { CharacterBase, CharacterOptions } from "@/types";
import { Shield } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import TabButton from "@/components/character-creation/TabButton";
import CharacterOptionsTab from "@/components/character-creation/tabs/CharacterOptionsTab";

// --------------------------------------------------
// TAB DEFINITIONS
// --------------------------------------------------

type Tab =
  | "Character Options"
  | "Class"
  | "Race"
  | "Abilities"
  | "Equipment"
  | "Background";

const tabs: Tab[] = [
  "Character Options",
  "Class",
  "Race",
  "Abilities",
  "Equipment",
  "Background",
];

// --------------------------------------------------
// MAIN COMPONENT
// --------------------------------------------------

export interface CharacterCreationProps {
  onCancel: () => void;
  onCreated: (character: CharacterBase) => void;
}

export default function CharacterCreation({
  onCancel,
  onCreated,
}: CharacterCreationProps) {
  const [activeTab, setActiveTab] = useState<Tab>("Character Options");
  const [characterName, setCharacterName] = useState("");
  const [hasValidName, setHasValidName] = useState(false);
  const [extraOptions, setExtraOptions] = useState<CharacterOptions>({
    levelUpStyle: "Milestone",
    noCoinWeight: true,
  });
  const [showBackDialog, setShowBackDialog] = useState(false);

  const nameError = hasValidName && characterName.trim() === "";

  // ------------------------------------------------
  // CREATE CHARACTER
  // ------------------------------------------------

  const handleCreate = () => {
    setHasValidName(true);
    if (characterName.trim() === "") {
      return;
    }

    const character: CharacterBase = {
      name: characterName.trim(),
      // TODO: These will be completed in future steps.
      characterClass: "",
      extraOptions,
      race: "",
      abilities: {
        strength: 0,
        dexterity: 0,
        constitution: 0,
        intelligence: 0,
        wisdom: 0,
        charisma: 0,
      },
      equipment: "",
      background: "",
    };
    onCreated(character);
  };

  // ------------------------------------------------
  // RENDER
  // ------------------------------------------------

  return (
    <div className="min-h-screen w-full overflow-y-auto bg-[#100f0c] text-[#ead9b8]">
      <div className="mx-auto flex min-h-screen w-full max-w-7x1 flex-col px-5 py-6 sm:px-8">
        {/* TAB NAVIGATION */}
        <nav
          aria-label="Character creation sections"
          className="mb-6 overflow-x-auto border-b border-[#493b28] pb-3"
        >
          <div className="grid min-w-190 grid-cols-6 gap-2">
            {tabs.map((tab) => (
              <TabButton
                key={tab}
                label={tab}
                active={activeTab === tab}
                onClick={() => setActiveTab(tab)}
              />
            ))}
          </div>
        </nav>

        {/* TAB CONTENT */}
        <main className="flex-1">
          <section className="min-h-105 rounded-xl border border-[#493b28] bg-[#17150f] p-6 sm:p-8">
            {activeTab === "Character Options" && (
              <CharacterOptionsTab
                extraOptions={extraOptions}
                onChange={setExtraOptions}
              />
            )}

            {/* TODO: set up other tabs */}
            {activeTab !== "Character Options" && <div className="min-h-90" />}
          </section>
        </main>

        {/* FOOTER */}
        <footer className="mt-6 border-t border-[#493b28] pt-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
            {/* CHARACTER NAME */}
            <div className="min-w-0 flex-1">
              <label
                htmlFor="characterName"
                className="mb-2 block text-sm font-medium text-[#d8c39e]"
              >
                Character Name
              </label>
              <input
                id="characterName"
                type="text"
                placeholder="Enter your Character's name..."
                value={characterName}
                onChange={(event) => setCharacterName(event.target.value)}
                aria-invalid={nameError}
                aria-describedby={nameError ? "characterNameError" : undefined}
                className={`w-full rounded-lg border bg-[#191710] px-4 py-3 text-[#ead9b8] outline-none transition placeholder:text-stone-600 focus:ring-1 ${nameError ? "border-red-600 focus:border-red-500 focus:ring-red-500" : "border-[#57452e] focus:border-amber-600 focus:ring-amber-600"}`}
              />

              {/* NAME ERROR */}
              {nameError && (
                <p
                  id="characterNameError"
                  role="alert"
                  className="mt-2 text-sm text-red-400"
                >
                  Please enter a character name before continuing.
                </p>
              )}
            </div>

            {/* ACTION BUTTONS */}
            <div className="flex w-full flex-col gap-2 sm:w-48">
              {/* CREATE CHARACTER - TOP */}
              <Button
                type="button"
                onClick={handleCreate}
                className="w-full bg-amber-700 text-white hover:bg-amber-600"
              >
                <Shield className="mr-2 h-4 w-4" />
                Create Character
              </Button>

              {/* CANCEL - BOTTOM */}
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowBackDialog(true)}
                className="w-full border=[#665238] bg-transparent text-[#d8c39e] hover:bg-[#342719] hover:text=white"
              >
                Back
              </Button>
            </div>
          </div>
        </footer>
      </div>

      {/* BACK MESSAGE */}
      {showBackDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="backDialogTitle"
            className="w-full max-w-md rounded-xl border border-[#665238] bg-[#1b1811] p-6 shadow-2xl"
          >
            <h2
              id="backDialogTitle"
              className="font-serif text-2xl text-[#e8d5ad]"
            >
              Go Back
            </h2>
            <div className="mt-3 text-sm leading-relaxed text-stone-400">
              <p>Are you sure you want to go back to main menu?</p>
              <p>Any changes you have made will be lost.</p>
            </div>
            <div className="mt-6 flex justify-end gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowBackDialog(false)}
                className="border=[#665238] bg-transparent text-[#d8c39e] hover:bg-[#342719]"
              >
                Continue Editing
              </Button>
              <Button
                type="button"
                onClick={onCancel}
                className="bg-red-800 text=white hover:bg-red-700"
              >
                Return to main menu
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
