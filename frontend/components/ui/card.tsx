import { cn } from "@/lib/cn";
import { ComponentProps } from "react";

export default function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("rounded-4xl bg-[#212023] p-8", className)} {...props} />
  );
}
