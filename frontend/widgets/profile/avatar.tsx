import { cn } from "@/lib/cn";
import { cva, VariantProps } from "class-variance-authority";

const avatarVariants = cva("rounded-full bg-white", {
  variants: {
    size: {
      base: "size-12",
      sm: "size-10",
    },
  },
});

interface Props extends VariantProps<typeof avatarVariants> {
  imageUrl?: string;
}

export default function Avatar({ size }: Props) {
  return <div className={cn(avatarVariants({ size }))}></div>;
}
