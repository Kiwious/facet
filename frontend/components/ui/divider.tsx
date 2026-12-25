import { cn } from "@/lib/cn";
import { ComponentProps } from "react";

export default function Divider({ className }: ComponentProps<"div">) {
  return (
    <div
      aria-hidden
      className={cn(
        "mx-4 my-4 h-0.5 rounded-full bg-white opacity-10",
        className,
      )}
    />
  );
}
