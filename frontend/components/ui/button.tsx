import { cn } from "@/lib/cn";
import { cva, VariantProps } from "class-variance-authority";
import { ComponentProps, PropsWithChildren } from "react";

type Props = VariantProps<typeof buttonVariants> & ComponentProps<"button">;

export const buttonVariants = cva(
  "rounded-2xl py-3 px-4 w-full cursor-pointer disabled:cursor-not-allowed font-medium flex items-center justify-center gap-x-4",
  {
    variants: {
      variant: {
        primary:
          "bg-[#EFF1F3] text-black not-disabled:hover:opacity-95 transition-opacity duration-150 disabled:opacity-40 border-2 border-transparent",
        secondary:
          "bg-[#212023] text-white border-2 border-[#3f3e43] not-disabled:hover:bg-[#2d2c30] not-disabled:hover:border-[#55545a] transition-colors duration-150 disabled:opacity-40",
        ghost: "not-disabled:hover:bg-[#2d2c30]",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export default function Button({
  children,
  variant,
  className,
  ...props
}: PropsWithChildren<Props>) {
  return (
    <button
      type="button"
      className={cn(buttonVariants({ variant }), className)}
      {...props}
    >
      {children}
    </button>
  );
}
