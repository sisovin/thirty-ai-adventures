import { ChallengeCard } from "./ChallengeCard";

interface Tool {
  name: string;
  day?: number;
  completed?: boolean;
}

interface CategorySectionProps {
  title: string;
  categoryKey: "discovery" | "creation" | "productivity" | "wellness" | "promptlab";
  tools: Tool[];
  onToolToggle?: (toolName: string) => void;
}

const categoryInfo = {
  discovery: {
    description: "Explore AI tools for research, search, and discovering new information",
    gradient: "bg-gradient-to-br from-discovery to-discovery/80"
  },
  creation: {
    description: "Unleash creativity with AI-powered content and media generation tools",
    gradient: "bg-gradient-to-br from-creation to-creation/80"
  },
  productivity: {
    description: "Boost efficiency with AI tools for writing, automation, and organization",
    gradient: "bg-gradient-to-br from-productivity to-productivity/80"
  },
  wellness: {
    description: "Enhance well-being with AI tools for mindfulness and personal care",
    gradient: "bg-gradient-to-br from-wellness to-wellness/80"
  },
  promptlab: {
    description: "Master advanced prompting techniques with ChatGPT",
    gradient: "bg-gradient-to-br from-promptlab to-promptlab/80"
  }
};

export const CategorySection = ({ 
  title, 
  categoryKey, 
  tools, 
  onToolToggle 
}: CategorySectionProps) => {
  const info = categoryInfo[categoryKey];

  return (
    <section className="mb-12">
      {/* Category Header */}
      <div className={`${info.gradient} rounded-2xl p-6 mb-6 text-white`}>
        <h2 className="text-2xl md:text-3xl font-bold mb-2">{title}</h2>
        <p className="text-white/90 text-sm md:text-base">{info.description}</p>
      </div>

      {/* Tools Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {tools.map((tool, index) => (
          <ChallengeCard
            key={`${categoryKey}-${tool.name}`}
            title={tool.name}
            category={categoryKey}
            day={tool.day}
            completed={tool.completed}
            onToggle={() => onToolToggle?.(tool.name)}
          />
        ))}
      </div>
    </section>
  );
};