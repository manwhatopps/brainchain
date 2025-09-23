import React from 'react';
import { Send, Loader2, AlertCircle, CheckCircle } from 'lucide-react';

interface GameInputProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
  isValidating: boolean;
  validationMessage: string;
  requiredLetter: string;
}

const GameInput: React.FC<GameInputProps> = ({
  value,
  onChange,
  onSubmit,
  onKeyPress,
  isValidating,
  validationMessage,
  requiredLetter
}) => {
  const getValidationIcon = () => {
    if (isValidating) return <Loader2 className="w-5 h-5 animate-spin" />;
    if (validationMessage.includes('points')) return <CheckCircle className="w-5 h-5 text-green-500" />;
    if (validationMessage) return <AlertCircle className="w-5 h-5 text-red-500" />;
    return null;
  };

  const getValidationColor = () => {
    if (validationMessage.includes('points')) return 'text-green-600';
    if (validationMessage) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="game-card p-6">
      <div className="space-y-4">
        {requiredLetter && (
          <div className="text-center p-3 bg-indigo-50 rounded-xl border border-indigo-200">
            <span className="text-indigo-800 font-medium">
              Your word must start with: 
              <span className="font-bold text-2xl ml-2 text-indigo-600">
                {requiredLetter.toUpperCase()}
              </span>
            </span>
          </div>
        )}
        
        <div className="flex gap-3">
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyPress={onKeyPress}
            placeholder={requiredLetter ? `Enter a word starting with "${requiredLetter.toUpperCase()}"...` : "Enter your first word..."}
            className="word-input flex-1"
            disabled={isValidating}
            autoFocus
          />
          <button
            onClick={onSubmit}
            disabled={!value.trim() || isValidating}
            className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 min-w-[100px] justify-center"
          >
            {isValidating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                Submit
              </>
            )}
          </button>
        </div>
        
        {(validationMessage || isValidating) && (
          <div className={`flex items-center gap-2 text-sm font-medium ${getValidationColor()} animate-fade-in`}>
            {getValidationIcon()}
            <span>{isValidating ? 'Validating word...' : validationMessage}</span>
          </div>
        )}
        
        <div className="text-xs text-gray-500 space-y-1">
          <p>💡 <strong>How to play:</strong></p>
          <ul className="list-disc list-inside space-y-1 ml-4">
            <li>Each word must start with the last letter of the previous word</li>
            <li>Words must be valid English dictionary words</li>
            <li>You can't reuse words you've already played</li>
            <li>Longer words give more points!</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GameInput;