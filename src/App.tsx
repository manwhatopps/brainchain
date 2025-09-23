import React, { useState, useEffect, useCallback } from 'react';
import { GameState, Word } from './types';
import { validateWord } from './utils/dictionary';
import GameHeader from './components/GameHeader';
import WordChain from './components/WordChain';
import GameInput from './components/GameInput';
import GameStats from './components/GameStats';
import GameOver from './components/GameOver';

function App() {
  const [gameState, setGameState] = useState<GameState>({
    words: [],
    currentInput: '',
    score: 0,
    lives: 3,
    isGameOver: false,
    streak: 0,
    bestStreak: 0,
    lastLetter: '',
    isValidating: false,
    validationMessage: ''
  });

  const resetGame = useCallback(() => {
    setGameState(prev => ({
      words: [],
      currentInput: '',
      score: 0,
      lives: 3,
      isGameOver: false,
      streak: 0,
      bestStreak: prev.bestStreak,
      lastLetter: '',
      isValidating: false,
      validationMessage: ''
    }));
  }, []);

  const handleInputChange = (value: string) => {
    setGameState(prev => ({
      ...prev,
      currentInput: value.toLowerCase(),
      validationMessage: ''
    }));
  };

  const submitWord = async () => {
    const word = gameState.currentInput.trim();
    
    if (!word) return;

    // Check if word starts with required letter (except for first word)
    if (gameState.lastLetter && !word.startsWith(gameState.lastLetter)) {
      setGameState(prev => ({
        ...prev,
        validationMessage: `Word must start with "${gameState.lastLetter.toUpperCase()}"`
      }));
      return;
    }

    // Check if word was already used
    if (gameState.words.some(w => w.text === word)) {
      setGameState(prev => ({
        ...prev,
        validationMessage: 'Word already used!'
      }));
      return;
    }

    setGameState(prev => ({ ...prev, isValidating: true }));

    try {
      const isValid = await validateWord(word);
      
      if (isValid) {
        const newWord: Word = {
          id: Date.now(),
          text: word,
          isValid: true
        };

        const points = word.length * 10 + (gameState.streak * 5);
        const newStreak = gameState.streak + 1;

        setGameState(prev => ({
          ...prev,
          words: [...prev.words, newWord],
          currentInput: '',
          score: prev.score + points,
          streak: newStreak,
          bestStreak: Math.max(prev.bestStreak, newStreak),
          lastLetter: word[word.length - 1],
          isValidating: false,
          validationMessage: `+${points} points!`
        }));
      } else {
        const newLives = gameState.lives - 1;
        
        setGameState(prev => ({
          ...prev,
          lives: newLives,
          streak: 0,
          currentInput: '',
          isValidating: false,
          validationMessage: 'Invalid word! -1 life',
          isGameOver: newLives === 0
        }));
      }
    } catch (error) {
      setGameState(prev => ({
        ...prev,
        isValidating: false,
        validationMessage: 'Error validating word'
      }));
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !gameState.isValidating && !gameState.isGameOver) {
      submitWord();
    }
  };

  return (
    <div className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        <GameHeader />
        
        {gameState.isGameOver ? (
          <GameOver 
            score={gameState.score}
            bestStreak={gameState.bestStreak}
            totalWords={gameState.words.length}
            onRestart={resetGame}
          />
        ) : (
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <GameInput
                value={gameState.currentInput}
                onChange={handleInputChange}
                onSubmit={submitWord}
                onKeyPress={handleKeyPress}
                isValidating={gameState.isValidating}
                validationMessage={gameState.validationMessage}
                requiredLetter={gameState.lastLetter}
              />
              
              <WordChain words={gameState.words} />
            </div>
            
            <div>
              <GameStats
                score={gameState.score}
                lives={gameState.lives}
                streak={gameState.streak}
                bestStreak={gameState.bestStreak}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;