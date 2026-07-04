import React, { useState, useEffect } from 'react';
import { useCalculator } from './hooks/useCalculator';
import Display from './components/Display';
import CalculatorButtons from './components/CalculatorButtons';
import History from './components/History';
import './App.css';

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  const calculator = useCalculator();

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <div className="logo">+−×÷</div>
          <h1>Scientific Calculator</h1>
        </div>
        <div className="header-right">
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="main">
        {/* Calculator Section */}
        <div className="calculator-container">
          <Display
            display={calculator.display}
            isDegree={calculator.isDegree}
            onToggleDegree={() => calculator.setIsDegree(!calculator.isDegree)}
          />
          <CalculatorButtons
            onNumber={calculator.handleNumber}
            onDecimal={calculator.handleDecimal}
            onOperation={calculator.handleOperation}
            onEquals={calculator.handleEquals}
            onClear={calculator.handleClear}
            onBackspace={calculator.handleBackspace}
            onSquare={calculator.handleSquare}
            onCube={calculator.handleCube}
            onSquareRoot={calculator.handleSquareRoot}
            onCubeRoot={calculator.handleCubeRoot}
            onReciprocal={calculator.handleReciprocal}
            onFactorial={calculator.handleFactorial}
            onSin={calculator.handleSin}
            onCos={calculator.handleCos}
            onTan={calculator.handleTan}
            onLog={calculator.handleLog}
            onLn={calculator.handleLn}
            onPi={calculator.handlePi}
            onEuler={calculator.handleEuler}
            onToggleSign={calculator.handleToggleSign}
            onMemoryClear={calculator.handleMemoryClear}
            onMemoryRecall={calculator.handleMemoryRecall}
            onMemoryAdd={calculator.handleMemoryAdd}
            onMemorySubtract={calculator.handleMemorySubtract}
          />
        </div>

        {/* History Panel */}
        <History
          history={calculator.history}
          onClearHistory={calculator.clearHistory}
        />
      </main>
    </div>
  );
}

export default App;
