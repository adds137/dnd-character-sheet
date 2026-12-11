import { Button } from "@base-ui/react/button";

interface TabButtonProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export default function TabButton({ label, active, onClick }: TabButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex items-center justify-center rounded-lg border px-3 py-3 text-sm font-medium transition ${active ? "border-amber-600 bg-[#342719] text-[#f3d49a]" : "border-transparent bg-[#191710] text-stone-400 hover:border-[#57452e] hover:text-[#ead9b8]"}`}
    >
      {label}
    </Button>
  );
}
