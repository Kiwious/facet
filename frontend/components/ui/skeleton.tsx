import { cn } from "@/lib/cn";

interface Props {
  className?: string;
}

export default function Skeleton({ className = "" }: Props) {
  return (
    <div
      aria-hidden
      className={cn(
        "size-full shrink-0 rounded-2xl bg-white/10 animate-pulse",
        className,
      )}
    />
  );
}
