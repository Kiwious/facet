import { cn } from "@/lib/cn";
import { ComponentProps } from "react";

export default function Divider({ className }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn("bg-white opacity-20 w-full h-px", className)}
    />
  );
}
