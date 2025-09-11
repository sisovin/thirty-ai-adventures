import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Brain, 
  Mail, 
  Twitter, 
  Github, 
  Linkedin, 
  ArrowRight,
  Sparkles,
  Heart
} from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-slate-900 border-t border-white/10">
      {/* Newsletter Section */}
      <div className="bg-gradient-to-r from-discovery/10 via-creation/10 to-wellness/10 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Sparkles className="w-6 h-6 text-discovery" />
              <h3 className="text-2xl font-bold text-white">Stay Updated</h3>
            </div>
            <p className="text-white/80 mb-6">
              Get weekly AI tool recommendations and challenge updates delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
              />
              <Button className="bg-gradient-to-r from-discovery to-creation hover:from-discovery/90 hover:to-creation/90 text-white border-0">
                Subscribe
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-discovery via-creation to-wellness rounded-xl flex items-center justify-center">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">AI Challenge</h3>
                <p className="text-xs text-white/70">30-Day Exploration</p>
              </div>
            </div>
            <p className="text-white/70 text-sm mb-6 leading-relaxed">
              Transform your workflow and creativity by exploring cutting-edge AI tools 
              across 5 essential categories over 30 days.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: Twitter, href: "#", label: "Twitter" },
                { icon: Github, href: "#", label: "GitHub" },
                { icon: Linkedin, href: "#", label: "LinkedIn" },
                { icon: Mail, href: "#", label: "Email" }
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  className="w-9 h-9 bg-white/10 hover:bg-white/20 rounded-lg flex items-center justify-center text-white/70 hover:text-white transition-all duration-200"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Challenge Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Challenge</h4>
            <ul className="space-y-3 text-sm">
              {[
                "How It Works",
                "Categories Overview", 
                "Progress Tracking",
                "Success Stories",
                "Community Guidelines"
              ].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* AI Categories */}
          <div>
            <h4 className="text-white font-semibold mb-4">Categories</h4>
            <ul className="space-y-3 text-sm">
              {[
                { name: "Discovery Tools", color: "text-discovery" },
                { name: "Creation Tools", color: "text-creation" },
                { name: "Productivity Tools", color: "text-productivity" },
                { name: "Wellness Tools", color: "text-wellness" },
                { name: "PromptLab", color: "text-promptlab" }
              ].map(({ name, color }) => (
                <li key={name}>
                  <a 
                    href="#" 
                    className={`${color} hover:text-white transition-colors duration-200 flex items-center gap-2`}
                  >
                    <span className={`w-2 h-2 ${color.replace('text-', 'bg-')} rounded-full`}></span>
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3 text-sm">
              {[
                "Getting Started Guide",
                "AI Tool Reviews",
                "Video Tutorials",
                "FAQ",
                "Support"
              ].map((link) => (
                <li key={link}>
                  <a 
                    href="#" 
                    className="text-white/70 hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-400" />
              <span>for AI enthusiasts</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-white/70">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <span>© 2024 AI Challenge</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};