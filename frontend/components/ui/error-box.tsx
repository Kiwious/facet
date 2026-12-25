import { CircleExclamationPoint } from "lucide-react";
import type { PropsWithChildren } from "react";

export default function ErrorBox({ children }: PropsWithChildren) {
  return (
    <div className="flex gap-x-4 rounded-2xl bg-red-400/30 p-4">
      <CircleExclamationPoint />
      {children}
    </div>
  );
}
