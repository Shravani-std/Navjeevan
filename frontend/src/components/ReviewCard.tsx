import { Quote } from "lucide-react";

interface ReviewCardProps {
  name: string;
  location: string;
  text: string;
}

export default function ReviewCard({ name, location, text }: ReviewCardProps) {
  return (
    <div className="flex flex-col h-full p-7 rounded-2xl bg-white border border-royal/10">
      <Quote size={26} style={{ color: "var(--color-ghee)" }} className="mb-4" />
      <p className="text-[15px] text-ink-soft leading-relaxed flex-1">"{text}"</p>
      <div className="mt-5 flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center font-display font-semibold text-white shrink-0"
          style={{ backgroundColor: "var(--color-royal)" }}
        >
          {name.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-semibold text-[var(--color-royal)]">{name}</p>
          <p className="text-xs text-ink-soft/70">{location}</p>
        </div>
      </div>
    </div>
  );
}
