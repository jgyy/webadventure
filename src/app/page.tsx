'use client';

import { useState, useEffect, useRef } from 'react';
import { GameEngine, GameState } from '@/lib/game-engine';

export default function Home() {
  const [gameEngine] = useState(() => new GameEngine());
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [inputValue, setInputValue] = useState('');
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setGameState(gameEngine.getState());
    gameEngine.processCommand('look');
    setGameState(gameEngine.getState());
  }, [gameEngine]);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [gameState?.gameOutput]);

  const handleChoiceClick = (choiceIndex: number) => {
    gameEngine.executeChoice(choiceIndex);
    setGameState(gameEngine.getState());
    
    // Force scroll to bottom after state update
    setTimeout(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    }, 50);
  };

  const handleRestart = () => {
    gameEngine.resetGame();
    setGameState(gameEngine.getState());
    gameEngine.processCommand('look');
    setGameState(gameEngine.getState());
  };

  if (!gameState) return <div>Loading...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-5xl mx-auto p-6">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600 mb-3">
            Mystery Cave Adventure
          </h1>
          <p className="text-slate-300 text-lg font-light">An Interactive Visual Novel</p>
        </header>

        <div className="space-y-6">
          <div className="bg-slate-800/90 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl">
            <div 
              ref={outputRef}
              className="p-8 h-[400px] overflow-y-auto custom-scrollbar"
            >
              {gameState.gameOutput.map((line, index) => (
                <div key={index}>
                  {line.startsWith('>') ? (
                    <div className="text-amber-400 font-medium mb-4 pl-4 border-l-2 border-amber-400/30">
                      {line.substring(2)}
                    </div>
                  ) : (
                    <p className="text-slate-200 mb-6 leading-relaxed text-lg font-light">
                      {line}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-slate-800/90 backdrop-blur-sm border border-slate-700 rounded-2xl shadow-2xl p-8">
{gameEngine.getAvailableChoices().length > 0 ? (
              <>
                <h3 className="text-slate-300 text-lg font-light mb-6 text-center">What do you choose?</h3>
                <div className="grid grid-cols-1 gap-4">
                  {gameEngine.getAvailableChoices().map((choice, index) => (
                    <button 
                      key={index}
                      onClick={() => handleChoiceClick(index)}
                      className="group bg-gradient-to-r from-slate-700 to-slate-600 hover:from-purple-600 hover:to-pink-600 border border-slate-600 hover:border-purple-400 rounded-2xl px-8 py-6 text-left transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl"
                    >
                      <div className="flex items-start">
                        <div className="bg-purple-500 group-hover:bg-white text-white group-hover:text-purple-600 rounded-full w-10 h-10 flex items-center justify-center text-base font-bold mr-6 transition-colors duration-300 flex-shrink-0 mt-1">
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span className="text-slate-200 group-hover:text-white text-lg font-light leading-relaxed transition-colors duration-300">
                          {choice}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-8">
                <p className="text-slate-400 text-lg mb-4">Continue reading...</p>
                <p className="text-slate-500 text-sm">The story continues to unfold</p>
              </div>
            )}
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <div className="bg-slate-800/70 border border-slate-600 rounded-xl px-4 py-2">
              <span className="text-slate-400 text-sm">Location:</span>
              <span className="text-purple-300 font-medium ml-2">{gameState.rooms[gameState.currentRoom].name}</span>
            </div>
            
            <div className="bg-slate-800/70 border border-slate-600 rounded-xl px-4 py-2">
              <span className="text-slate-400 text-sm">Items:</span>
              <span className="text-purple-300 font-medium ml-2">
                {gameState.inventory.length === 0 ? 'None' : gameState.inventory.map(item => item.name).join(', ')}
              </span>
            </div>

            <button
              onClick={handleRestart}
              className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-6 py-2 rounded-xl font-medium transition-all duration-300 transform hover:scale-105"
            >
              New Game
            </button>
          </div>

          {gameState.gameWon && (
            <div className="bg-gradient-to-r from-yellow-600 to-amber-600 border border-yellow-400 rounded-2xl p-6 text-center shadow-2xl">
              <h3 className="text-white text-2xl font-bold mb-2">🏆 Congratulations!</h3>
              <p className="text-yellow-100 text-lg">You have completed the Mystery Cave Adventure!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
