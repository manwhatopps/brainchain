import React from 'react';
import { Heart, Trophy, Zap, Target } from 'lucide-react';

interface GameStatsProps {
  score: number;
  lives: number;
  streak: number;
  bestStreak: number;
}

const GameStats: React.FC<GameStatsProps> = ({ score, lives, streak, bestStreak }) => {
  return (
    <div className="space-y-4">
      {/* Score */}
      <div className="game-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-yellow-500" />
            <span className="font-semibold text-gray-700">Score</span>
          </div>
          <span className="text-2xl font-bold text-indigo-600">{score.toLocaleString()}</span>
        </div>
      </div>

      {/* Lives */}
      <div className="game-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-red-500" />
            <span className="font-semibold text-gray-700">Lives</span>
          </div>
          <div className="flex gap-1">
            {Array.from({ length: 3 }, (_, i) => (
              <Heart
                key={i}
                className={`w-6 h-6 ${
                  i < lives 
                    ? 'text-red-500 fill-current' 
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Current Streak */}
      <div className="game-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Zap className="w-6 h-6 text-orange-500" />
            <span className="font-semibold text-gray-700">Streak</span>
          </div>
          <span className="text-xl font-bold text-orange-600">{streak}</span>
        </div>
        {streak > 0 && (
          <div className="mt-2 text-xs text-gray-500">
            +{streak * 5} bonus points per word!
          </div>
        )}
      </div>

      {/* Best Streak */}
      <div className="game-card p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Target className="w-6 h-6 text-purple-500" />
            <span className="font-semibold text-gray-700">Best</span>
          </div>
          <span className="text-xl font-bold text-purple-600">{bestStreak}</span>
        </div>
      </div>

      {/* Scoring Guide */}
      <div className="game-card p-4">
        <h4 className="font-semibold text-gray-700 mb-3">Scoring</h4>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Base points:</span>
            <span className="font-medium">10 × word length</span>
          </div>
          <div className="flex justify-between">
            <span>Streak bonus:</span>
            <span className="font-medium">5 × current streak</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameStats;