import { getCurrentWindow } from "@tauri-apps/api/window";
import { Swords, ScrollText, LogOut, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import CharacterCreation from "@/pages/CharacterCreation";
import { useState } from "react";
import { CharacterBase } from "./types";

function App() {
  const [currentScreen, setCurrentScreen] = useState<
    "menu" | "creation" | "character"
  >("menu");
  const [createdCharacter, setCreatedCharacter] =
    useState<CharacterBase | null>(null);

  const handleLoadCharacter = () => {
    console.log("Load character selected");
  };

  const handleExit = async () => {
    try {
      await getCurrentWindow().close();
    } catch (error) {
      console.error("[ERROR] Failed to close application", error);
    }
  };

  if (currentScreen === "creation") {
    return (
      <CharacterCreation
        onCancel={() => setCurrentScreen("menu")}
        onCreated={(character) => {
          setCreatedCharacter(character);
          setCurrentScreen("character");
        }}
      />
    );
  }

  // TODO: temp code for character screen
  if (currentScreen === "character") {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#100f0c] text-[#ead9b8]">
        <h1 className="font-serif text-4xl">
          {createdCharacter?.name || "New Adventurer"}
        </h1>
        <p className="mt=3 text-stone-400">Your character has been created!</p>
        <div className="mt-6 space-y-2 text-center text-sm text-stone-400">
          <p>Level Up Style: {createdCharacter?.extraOptions.levelUpStyle}</p>
          <p>
            No Coin Weight:
            {createdCharacter?.extraOptions.noCoinWeight ? "Yes" : "No"}
          </p>
        </div>

        <button
          className="mt-8 bg-amber-700 hover:bg-amber-600"
          onClick={() => setCurrentScreen("menu")}
        >
          Return to Main Menu
        </button>
      </div>
    );
  }

  return (
    <main className="relative flex min-h-svh w-full items-center justify-center overflow-hidden bg-[#100e0b] text-[#e8dcc5]">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(130,88,43,0.20),transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/60" />

      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-700/5 blur-[120px]" />

      {/* Main content */}
      <div className="relative z-10 flex w-full max-w-xl flex-col items-center px-6 py-12 text-center">
        {/* Top Decoration */}
        <div className="mb-8 flex w-full max-w-xs items-center gap-4">
          <div className="h-px flex-1 bg-linear-to-r from-transparent to-amber-700/70" />
          <Sparkles className="h-5 w-5 text-amber-500" />
          <div className="h-px flex-1 bg-linear-to-l from-transparent to-amber-700/70" />
        </div>

        {/* Title */}
        <header className="mb-12 space-y-4">
          <div className="flex flex-col items-center text-center">
            <p className="mb-3 text-xs tracking-[0.5em] text-amber-600">
              THE ULTIMATE ADVENTURE COMPANION
            </p>
            <h1 className="whitespace-nowrap font-serif text-[clamp(2.95rem,8vw,5.5rem)] font-medium lending-tight tracking-[0.04em] text-[#e8d5ad] drop-shadow-[0_4px_15px_rgba(190,140,73,0.2)]">
              D&D Character Sheet
            </h1>
            <div className="my-5 h-px w-32 bg-linear-to-r from-transparent via-amber-600 to to-transparent" />
            <p className="mt-3 font-serif text-sm italic text-stone-400">
              Because i can do better than D&D Beyond. - Ling Ling 2k26
            </p>
          </div>
        </header>

        {/* Divider */}
        <div className="mb-10 flex w-full max-w-xs items-center gap-4">
          <div className="h-px flex-1 bg-linear-to-r from-transparent to-amber-800/60" />
          <span className="text-amber-600">✦</span>
          <div className="h-px flex-1 bg-linear-to-l from-transparent to-amber-800/60" />
        </div>

        {/* Menu buttons */}
        <nav
          className="flex w-full flex-col items-center gap-4"
          aria-label="Main menu"
        >
          <Button
            variant="outline"
            size="lg"
            onClick={() => setCurrentScreen("creation")}
            className="group h-14 w-full max-w-sm justify-start gap-4 rounded-sm border-amber-600/60 bg-amber-950/30 px-5 text-base font-normal tracking-wide text-[#e8dcc5] shadow-lg transition-all duration-200 hover:translate-x-1 hover:border-amber-400 hover:bg-amber-900/50 hover:text-amber-100"
          >
            <Swords className="h-5 w-5 text-amber-500" />
            <span>New Character</span>
            <ArrowRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleLoadCharacter}
            className="group h-14 w-full max-w-sm justify-start gap-4 rounded-sm border-amber-800/40 bg-[#211a14]/80 px-5 text-base font-normal tracking-wide text-[#cfc1a8] shadow-lg transition-all duration-200 hover:translate-x-1 hover:border-amber-500/70 hover:bg-amber-950/60 hover:text-amber-100"
          >
            <ScrollText className="h-5 w-5 text-amber-600" />
            <span>Load Character</span>
            <ArrowRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={handleExit}
            className="group mt-4 h-12 w-full max-w-sm justify-start gap-4 rounded-sm border-stone-800/60 bg-transparent px-5 text-sm font-normal tracking-wide text-stone-500 transition-all duration-200 hover:border-red-900/70 hover:bg-red-950/20 hover:text-red-300"
          >
            <LogOut className="h-4 w-4" />
            <span>Exit Game</span>
            <ArrowRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" />
          </Button>
        </nav>
      </div>

      {/* Version */}
      <div className="absolute bottom-4 right-5 text-[9px] tracking-widest text-stone-700">
        VERSION 0.1.0 · EARLY DEVELOPMENT
      </div>
    </main>
  );
}

export default App;
