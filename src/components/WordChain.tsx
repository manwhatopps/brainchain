import React from 'react';
import { Word } from '../types';
import { ArrowRight, Check } from 'lucide-react';

interface WordChainProps {
  words: Word[];
}

const WordChain: React.FC<WordChainProps> = ({ words }) => {
  if (words.length === 0) {
    return (
      <div className="game-card p-8 text-center">
        <div className="text-gray-400 text-lg">
          Your word chain will appear here...
        </div>
        <p className="text-gray-500 mt-2">Start by typing any word to begin!</p>
      </div>
    );
  }

  return (
    <div className="game-card p-6">
      <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
        <Check className="w-5 h-5 text-green-500 mr-2" />
        Your Word Chain ({words.length} words)
      </h3>
      
      <div className="flex flex-wrap items-center gap-2">
        {words.map((word, index) => (
          <React.Fragment key={word.id}>
            <div className="group relative">
              <div className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg shadow-md transform hover:scale-105 transition-all duration-200">
                <span className="font-medium">{word.text}</span>
              </div>
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                +{word.text.length * 10} points
              </div>
            </div>
            
            {index < words.length - 1 && (
              <ArrowRight className="w-4 h-4 text-gray-400 animate-pulse" />
            )}
          </React.Fragment>
        ))}
      </div>
      
      {words.length > 0 && (
        <div className="mt-4 text-sm text-gray-600 bg-gray-50 rounded-lg p-3">
          <span className="font-medium">Next word must start with: </span>
          <span className="font-bold text-indigo-600 text-lg">
            {words[words.length - 1].text[words[words.length - 1].text.length - 1].toUpperCase()}
          </span>
        </div>
      )}
    </div>
  );
};

export default WordChain;