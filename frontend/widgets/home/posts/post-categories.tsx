import { cn } from "@/lib/cn";

interface Props {
  category: string;
  categories: string[];
  setCategory: (c: string) => void;
}

export default function PostCategories({
  category,
  categories,
  setCategory,
}: Props) {
  return (
    <div className="flex gap-2">
      {categories.map((c, i) => (
        <span
          key={`${c}-${i}`}
          onClick={() => setCategory(c)}
          className={cn(
            "px-3 py-1 hover:bg-hover cursor-pointer rounded-md text-sm",
            category === c && "bg-hover",
          )}
        >
          {c}
        </span>
      ))}
    </div>
  );
}
