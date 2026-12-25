import { cn } from "@/lib/cn";
import { cva, VariantProps } from "class-variance-authority";
import { ComponentProps, PropsWithChildren } from "react";

type Props = VariantProps<typeof buttonVariants> & ComponentProps<"button">;

export const buttonVariants = cva(
  "flex w-full cursor-pointer items-center justify-center gap-x-4 rounded-2xl px-4 py-3 font-medium disabled:cursor-not-allowed",
  {
    variants: {
      variant: {
        primary:
          "border-2 border-transparent bg-[#EFF1F3] text-black transition-opacity duration-150 not-disabled:hover:opacity-95 disabled:opacity-40",
        secondary:
          "border-2 border-[#3f3e43] bg-[#212023] text-white transition-colors duration-150 not-disabled:hover:border-[#55545a] not-disabled:hover:bg-[#2d2c30] disabled:opacity-40",
        ghost: "not-disabled:hover:bg-[#2d2c30]",
      },
      size: {
        base: "",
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
