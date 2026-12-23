import { cn } from "@/lib/cn";
import { ComponentProps } from "react";

export default function Divider({ className }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "bg-white opacity-10 h-0.5 my-4 rounded-full mx-4",
        className,
      )}
    />
  );
}
