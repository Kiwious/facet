import { cn } from "@/lib/cn";
import { cva, VariantProps } from "class-variance-authority";
import { ComponentProps } from "react";
import { useController, useFormContext } from "react-hook-form";

type Props = {
  label?: string;
} & Omit<ComponentProps<"input">, "size"> &
  VariantProps<typeof inputVariants>;

const inputVariants = cva(
  "w-full rounded-2xl border-2 p-3 transition-colors duration-150 outline-none",
  {
    variants: {
      size: {
        base: "placeholder:text-lg",
        sm: "h-10 placeholder:text-base",
      },
    },
    defaultVariants: {
      size: "base",
    },
  },
);

export default function Input({
  name,
  label,
  placeholder,
  size,
  ...props
}: Props) {
  const { control } = useFormContext();
  const {
    field,
    fieldState: { error, invalid },
  } = useController({ control, name: name ?? "" });

  return (
    <div className="">
      {label && <div className="mb-1 text-sm">{label}</div>}
      <input
        {...props}
        {...field}
        className={cn(
          inputVariants({ size }),
          invalid
            ? "border-red-400 focus:border-red-300"
            : "border-white/30 focus:border-white",
        )}
        placeholder={placeholder}
      />
      {invalid && (
        <div className="mt-1 animate-slide-down text-sm text-red-400">
          {error?.message}
        </div>
      )}
    </div>
  );
}
