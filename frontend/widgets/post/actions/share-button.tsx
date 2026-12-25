import { Forward } from "lucide-react";

export default function ShareButton() {
  return (
    <div className="mt-8 flex cursor-pointer items-center opacity-40 transition-opacity duration-150 hover:opacity-70">
      <Forward className="transition-colors duration-150" />
    </div>
  );
}
