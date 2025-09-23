import React from 'react';
import { Trophy, RotateCcw, Star, BookOpen } from 'lucide-react';

interface GameOverProps {
  score: number;
  bestStreak: number;
  totalWords: number;
  onRestart: () => void;
}

const GameOver: React.FC<GameOverProps> = ({ score, bestStreak, totalWords, onRestart }) => {
  const getScoreMessage = () => {
    if (score >= 1000) return "Outstanding! You're a word master! 🏆";
    if (score >= 500) return "Excellent vocabulary skills! 🌟";
    if (score >= 200) return "Great job! Keep building that chain! 💪";
    if (score >= 50) return "Nice effort! Practice makes perfect! 👍";
    return "Good start! Every expert was once a beginner! 🌱";
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="game-card p-8 text-center">
        <div className="mb-6">
          <Trophy className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Game Over!</h2>
          <p className="text-gray-600">{getScoreMessage()}</p>
        </div>

        <div className="space-y-4 mb-6">
          <div className="flex items-center justify-between p-3 bg-indigo-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-indigo-600" />
              <span className="font-medium text-indigo-800">Final Score</span>
            </div>
            <span className="text-xl font-bold text-indigo-600">{score.toLocaleString()}</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-purple-600" />
              <span className="font-medium text-purple-800">Best Streak</span>
            </div>
            <span className="text-xl font-bold text-purple-600">{bestStreak}</span>
          </div>

          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <div className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-green-600" />
              <span className="font-medium text-green-800">Words Used</span>
            </div>
            <span className="text-xl font-bold text-green-600">{totalWords}</span>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="btn-primary w-full flex items-center justify-center gap-2 text-lg py-4"
        >
          <RotateCcw className="w-5 h-5" />
          Play Again
        </button>

        <div className="mt-6 text-sm text-gray-500">
          <p>💡 <strong>Pro tip:</strong> Try to think of longer words and maintain your streak for higher scores!</p>
        </div>
      </div>
    </div>
  );
};

export default GameOver;