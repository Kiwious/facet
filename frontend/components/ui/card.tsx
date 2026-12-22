import { cn } from "@/lib/cn";
import { ComponentProps } from "react";

export default function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("p-8 rounded-4xl bg-[#212023]", className)} {...props} />
  );
}
