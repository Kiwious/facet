import { cn } from "@/lib/cn";
import { ComponentProps } from "react";
import { useController, useFormContext } from "react-hook-form";

interface Props extends ComponentProps<"input"> {
  label?: string;
}

export default function Input({ name, label, placeholder, ...props }: Props) {
  const { control } = useFormContext();
  const {
    field,
    fieldState: { error, invalid },
  } = useController({ control, name: name ?? "" });

  return (
    <div className="">
      {label && <div className="text-sm mb-1">{label}</div>}
      <input
        {...props}
        {...field}
        className={cn(
          "rounded-2xl border-2 p-3 outline-none transition-colors duration-150 placeholder:text-lg w-full",
          invalid
            ? "border-red-400 focus:border-red-300"
            : "border-white/30 focus:border-white",
        )}
        placeholder={placeholder}
      />
      {invalid && (
        <div className="text-sm mt-1 text-red-400 animate-slide-down">
          Ohne das gehts nicht
        </div>
      )}
    </div>
  );
}
