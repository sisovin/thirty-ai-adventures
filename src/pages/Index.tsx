import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CategorySection } from "@/components/CategorySection";
import { ProgressTracker } from "@/components/ProgressTracker";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight, Sparkles, Brain, Rocket } from "lucide-react";

const challengeData = {
  discovery: [
    { name: "Perplexity", day: 1 },
    { name: "Gemini", day: 2 },
    { name: "Poe", day: 3 },
    { name: "Art Insights", day: 4 }
  ],
  creation: [
    { name: "Munch", day: 5 },
    { name: "Midjourney", day: 6 },
    { name: "DALL-E 2", day: 7 },
    { name: "Runway", day: 8 },
    { name: "Canva Magic", day: 9 },
    { name: "Eleven Labs", day: 10 },
    { name: "Pictory", day: 11 }
  ],
  productivity: [
    { name: "Jasper", day: 12 },
    { name: "Copy.ai", day: 13 },
    { name: "Zapier", day: 14 },
    { name: "Notion", day: 15 },
    { name: "Otter", day: 16 }
  ],
  wellness: [
    { name: "Headspace", day: 17 },
    { name: "Remini", day: 18 },
    { name: "Lensa", day: 19 }
  ],
  promptlab: [
    { name: "ChatGPT Day21", day: 21 },
    { name: "ChatGPT Day22", day: 22 },
    { name: "ChatGPT Day23", day: 23 },
    { name: "ChatGPT Day24", day: 24 },
    { name: "ChatGPT Day25", day: 25 },
    { name: "ChatGPT Day26", day: 26 },
    { name: "ChatGPT Day27", day: 27 }
  ]
};

const Index = () => {
  const [completedTools, setCompletedTools] = useState(0);
  
  const totalTools = Object.values(challengeData).reduce((sum, tools) => sum + tools.length, 0);
  const currentDay = Math.min(completedTools + 1, 30);

  const handleToolToggle = (toolName: string) => {
    // In a real app, you'd track individual tool completion
    // For now, we'll just increment/decrement the total
  };

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 pt-16">
        {/* Hero Section */}
        <section id="challenge" className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMiIvPjwvZz48L2c+PC9zdmc+')] opacity-40"></div>
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="max-w-4xl mx-auto text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Sparkles className="w-4 h-4 text-yellow-400" />
              <span className="text-sm font-medium text-white">30 Days • 5 Categories • Endless Possibilities</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              30-Day AI
              <span className="bg-gradient-to-r from-discovery via-creation to-wellness bg-clip-text text-transparent"> Exploration</span>
              <br />Challenge
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Transform your workflow and creativity by exploring a carefully curated collection of 
              cutting-edge AI tools across 5 essential categories.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Button size="lg" className="bg-gradient-to-r from-discovery to-creation hover:from-discovery/90 hover:to-creation/90 text-white border-0 px-8 py-6 text-lg font-semibold">
                Start Challenge
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg">
                Learn More
              </Button>
            </div>

            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-6 mt-16">
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <Brain className="w-8 h-8 text-discovery mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-white mb-2">Discover</h3>
                <p className="text-white/70 text-sm">Explore AI research and search tools</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <Sparkles className="w-8 h-8 text-creation mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-white mb-2">Create</h3>
                <p className="text-white/70 text-sm">Generate content with AI creativity tools</p>
              </div>
              
              <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10">
                <Rocket className="w-8 h-8 text-productivity mb-4 mx-auto" />
                <h3 className="text-lg font-semibold text-white mb-2">Optimize</h3>
                <p className="text-white/70 text-sm">Boost productivity and wellness</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Progress Section */}
      <section className="container mx-auto px-4 py-8">
        <ProgressTracker 
          completedTools={completedTools}
          totalTools={totalTools}
          currentDay={currentDay}
        />
      </section>

      {/* Challenge Categories */}
      <section id="categories" className="container mx-auto px-4 py-8">
        <CategorySection
          title="01_Discovery"
          categoryKey="discovery"
          tools={challengeData.discovery}
          onToolToggle={handleToolToggle}
        />
        
        <CategorySection
          title="02_Creation"
          categoryKey="creation"
          tools={challengeData.creation}
          onToolToggle={handleToolToggle}
        />
        
        <CategorySection
          title="03_Productivity"
          categoryKey="productivity"
          tools={challengeData.productivity}
          onToolToggle={handleToolToggle}
        />
        
        <CategorySection
          title="04_Wellness"
          categoryKey="wellness"
          tools={challengeData.wellness}
          onToolToggle={handleToolToggle}
        />
        
        <CategorySection
          title="05_PromptLab"
          categoryKey="promptlab"
          tools={challengeData.promptlab}
          onToolToggle={handleToolToggle}
        />
      </section>

      {/* Footer CTA */}
      <section id="community" className="bg-gradient-to-r from-discovery via-creation to-wellness py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Transform Your AI Journey?
          </h2>
          <p className="text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of AI enthusiasts discovering new tools and unlocking their potential.
          </p>
          <Button size="lg" className="bg-white text-slate-900 hover:bg-white/90 px-8 py-6 text-lg font-semibold">
            Begin Your 30-Day Journey
            <Sparkles className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>
    </main>
    <Footer />
  </>
  );
};

export default Index;