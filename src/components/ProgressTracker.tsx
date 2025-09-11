import { Trophy, Target, Zap } from "lucide-react";

interface ProgressTrackerProps {
  completedTools: number;
  totalTools: number;
  currentDay: number;
}

export const ProgressTracker = ({ 
  completedTools, 
  totalTools, 
  currentDay 
}: ProgressTrackerProps) => {
  const progressPercentage = (completedTools / totalTools) * 100;

  return (
    <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
      <h3 className="text-xl font-semibold text-white mb-4">Your Progress</h3>
      
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-white/80 mb-2">
          <span>{completedTools} of {totalTools} tools explored</span>
          <span>{Math.round(progressPercentage)}%</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-discovery via-creation to-wellness h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-3 gap-6">
        <div className="text-center">
          <div className="bg-discovery/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
            <Target className="w-6 h-6 text-discovery" />
          </div>
          <div className="text-2xl font-bold text-white">{currentDay}</div>
          <div className="text-xs text-white/70">Current Day</div>
        </div>
        
        <div className="text-center">
          <div className="bg-creation/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
            <Zap className="w-6 h-6 text-creation" />
          </div>
          <div className="text-2xl font-bold text-white">{completedTools}</div>
          <div className="text-xs text-white/70">Completed</div>
        </div>
        
        <div className="text-center">
          <div className="bg-wellness/20 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2">
            <Trophy className="w-6 h-6 text-wellness" />
          </div>
          <div className="text-2xl font-bold text-white">{Math.round(progressPercentage)}%</div>
          <div className="text-xs text-white/70">Progress</div>
        </div>
      </div>
    </div>
  );
};