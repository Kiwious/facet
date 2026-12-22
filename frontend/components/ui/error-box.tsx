import { CircleExclamationPoint } from "lucide-react";
import type { PropsWithChildren } from "react";

export default function ErrorBox({ children }: PropsWithChildren) {
  return (
    <div className="p-4 rounded-2xl flex gap-x-4 bg-red-400/30">
      <CircleExclamationPoint />
      {children}
    </div>
  );
}
