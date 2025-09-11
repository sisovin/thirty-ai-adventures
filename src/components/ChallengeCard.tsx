import { useState } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChallengeCardProps {
  title: string;
  category: "discovery" | "creation" | "productivity" | "wellness" | "promptlab";
  day?: number;
  completed?: boolean;
  onToggle?: () => void;
}

const categoryStyles = {
  discovery: "bg-discovery text-discovery-foreground border-discovery/20",
  creation: "bg-creation text-creation-foreground border-creation/20",
  productivity: "bg-productivity text-productivity-foreground border-productivity/20",
  wellness: "bg-wellness text-wellness-foreground border-wellness/20",
  promptlab: "bg-promptlab text-promptlab-foreground border-promptlab/20",
};

export const ChallengeCard = ({ 
  title, 
  category, 
  day, 
  completed = false, 
  onToggle 
}: ChallengeCardProps) => {
  const [isCompleted, setIsCompleted] = useState(completed);

  const handleClick = () => {
    setIsCompleted(!isCompleted);
    onToggle?.();
  };

  return (
    <div
      onClick={handleClick}
      className={cn(
        "relative p-4 rounded-xl border-2 cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-lg",
        categoryStyles[category],
        isCompleted && "opacity-80"
      )}
    >
      {/* Completion indicator */}
      <div className={cn(
        "absolute top-2 right-2 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all",
        isCompleted 
          ? "bg-white/20 border-white/40" 
          : "border-white/40 hover:border-white/60"
      )}>
        {isCompleted && <Check className="w-4 h-4" />}
      </div>

      {/* Day indicator */}
      {day && (
        <div className="text-xs font-medium opacity-75 mb-1">
          Day {day}
        </div>
      )}

      {/* Title */}
      <h3 className="font-semibold text-sm md:text-base leading-tight">
        {title}
      </h3>
    </div>
  );
};