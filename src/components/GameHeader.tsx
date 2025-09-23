import React from 'react';
import { Brain, Zap } from 'lucide-react';

const GameHeader: React.FC = () => {
  return (
    <div className="text-center mb-8">
      <div className="flex items-center justify-center mb-4">
        <div className="relative">
          <Brain className="w-12 h-12 text-indigo-600 mr-3" />
          <Zap className="w-6 h-6 text-yellow-400 absolute -top-1 -right-1 animate-pulse" />
        </div>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          BrainChain
        </h1>
      </div>
      <p className="text-gray-600 max-w-2xl mx-auto text-lg">
        Create a chain of words where each word starts with the last letter of the previous word.
        Build the longest chain possible and challenge your vocabulary!
      </p>
    </div>
  );
};

export default GameHeader;