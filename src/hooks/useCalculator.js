import { useState, useEffect } from 'react';

export const useCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForNewValue, setWaitingForNewValue] = useState(false);
  const [isDegree, setIsDegree] = useState(true);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('calcHistory');
    return saved ? JSON.parse(saved) : [];
  });
  const [memory, setMemory] = useState(() => {
    const saved = localStorage.getItem('calcMemory');
    return saved ? JSON.parse(saved) : 0;
  });

  // Save history to localStorage
  useEffect(() => {
    localStorage.setItem('calcHistory', JSON.stringify(history));
  }, [history]);

  // Save memory to localStorage
  useEffect(() => {
    localStorage.setItem('calcMemory', JSON.stringify(memory));
  }, [memory]);

  // Format number - PREVENTS NaN and Infinity
  const formatNumber = (num) => {
    if (num === null || num === undefined) return '0';
    if (!isFinite(num) || isNaN(num)) return '0';
    if (Number.isInteger(num)) return String(num);
    return String(parseFloat(num.toFixed(10)));
  };

  // Handle number input
  const handleNumber = (num) => {
    if (waitingForNewValue) {
      setDisplay(String(num));
      setWaitingForNewValue(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  // Handle decimal point
  const handleDecimal = () => {
    if (waitingForNewValue) {
      setDisplay('0.');
      setWaitingForNewValue(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };

  // FIXED: Perform calculation with error checking
  const performCalculation = (prev, current, op) => {
    // Validate inputs
    if (!isFinite(prev) || !isFinite(current)) {
      return null; // Error
    }

    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        if (current === 0) return null; // Error flag
        return prev / current;
      case '%':
        if (current === 0) return null;
        return prev % current;
      case '^':
        const result = Math.pow(prev, current);
        if (!isFinite(result)) return null;
        return result;
      default:
        return current;
    }
  };

  // Handle operation button
  const handleOperation = (op) => {
    const currentValue = parseFloat(display);

    // Validate current value
    if (!isFinite(currentValue)) {
      setDisplay('0');
      return;
    }

    // If there's a pending operation, calculate it first
    if (previousValue !== null && operation && !waitingForNewValue) {
      const result = performCalculation(previousValue, currentValue, operation);
      
      // Handle error from calculation
      if (result === null) {
        if (operation === '÷') {
          setDisplay('Cannot divide by 0');
        } else {
          setDisplay('0');
        }
        setPreviousValue(null);
        setOperation(null);
        return;
      }

      setDisplay(formatNumber(result));
      setPreviousValue(result);
    } else {
      setPreviousValue(currentValue);
    }

    setOperation(op);
    setWaitingForNewValue(true);
  };

  // FIXED: Handle equals with proper error checking
  const handleEquals = () => {
    if (!operation || previousValue === null) return;

    const currentValue = parseFloat(display);
    
    // Validate current value
    if (!isFinite(currentValue)) {
      setDisplay('0');
      setPreviousValue(null);
      setOperation(null);
      return;
    }

    // Perform calculation
    const result = performCalculation(previousValue, currentValue, operation);

    // Handle errors
    if (result === null) {
      if (operation === '÷') {
        setDisplay('Cannot divide by 0');
      } else if (operation === '%') {
        setDisplay('Cannot mod by 0');
      } else {
        setDisplay('Error');
      }
      setPreviousValue(null);
      setOperation(null);
      setWaitingForNewValue(false);
      return;
    }

    // Only add to history if valid
    const timestamp = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    setHistory([{
      expression: `${previousValue} ${operation} ${currentValue}`,
      result: formatNumber(result),
      timestamp
    }, ...history]);

    setDisplay(formatNumber(result));
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(true);
  };

  // Clear everything
  const handleClear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForNewValue(false);
  };

  // Delete last digit
  const handleBackspace = () => {
    if (display.length === 1 || display === '-') {
      setDisplay('0');
    } else {
      setDisplay(display.slice(0, -1));
    }
  };

  // Square: x²
  const handleSquare = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    const result = current * current;
    addToHistory(`${current}²`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Cube: x³
  const handleCube = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    const result = current * current * current;
    addToHistory(`${current}³`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Square root: √x
  const handleSquareRoot = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    if (current < 0) {
      setDisplay('Cannot sqrt negative');
      return;
    }
    const result = Math.sqrt(current);
    addToHistory(`√${current}`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Cube root: ∛x
  const handleCubeRoot = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    const result = Math.cbrt(current);
    addToHistory(`∛${current}`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Reciprocal: 1/x
  const handleReciprocal = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    if (current === 0) {
      setDisplay('Cannot divide by 0');
      return;
    }
    const result = 1 / current;
    addToHistory(`1/${current}`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Factorial: n!
  const handleFactorial = () => {
    const current = parseInt(display, 10);
    
    if (isNaN(current) || !Number.isInteger(parseFloat(display))) {
      setDisplay('Need integer');
      return;
    }
    if (current < 0) {
      setDisplay('No negative');
      return;
    }
    if (current > 170) {
      setDisplay('Too large');
      return;
    }

    let result = 1;
    for (let i = 2; i <= current; i++) {
      result *= i;
    }
    
    addToHistory(`${current}!`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Sine: sin(x)
  const handleSin = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    const rad = isDegree ? (current * Math.PI) / 180 : current;
    const result = Math.sin(rad);
    addToHistory(`sin(${current}°)`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Cosine: cos(x)
  const handleCos = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    const rad = isDegree ? (current * Math.PI) / 180 : current;
    const result = Math.cos(rad);
    addToHistory(`cos(${current}°)`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Tangent: tan(x)
  const handleTan = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    const rad = isDegree ? (current * Math.PI) / 180 : current;
    const result = Math.tan(rad);
    addToHistory(`tan(${current}°)`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Logarithm base 10: log(x)
  const handleLog = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    if (current <= 0) {
      setDisplay('Need positive');
      return;
    }
    const result = Math.log10(current);
    addToHistory(`log(${current})`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Natural logarithm: ln(x)
  const handleLn = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) {
      setDisplay('Invalid');
      return;
    }
    if (current <= 0) {
      setDisplay('Need positive');
      return;
    }
    const result = Math.log(current);
    addToHistory(`ln(${current})`, result);
    setDisplay(formatNumber(result));
    setWaitingForNewValue(true);
  };

  // Pi constant: π
  const handlePi = () => {
    const val = (Math.PI).toFixed(5);
    setDisplay(val);
    setWaitingForNewValue(true);
  };

  // Euler constant: e
  const handleEuler = () => {
    const val = (Math.E).toFixed(5);
    setDisplay(val);
    setWaitingForNewValue(true);
  };

  // Toggle sign: ±
  const handleToggleSign = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) return;
    setDisplay(formatNumber(current * -1));
  };

  // Memory clear: MC
  const handleMemoryClear = () => {
    setMemory(0);
  };

  // Memory recall: MR
  const handleMemoryRecall = () => {
    setDisplay(formatNumber(memory));
    setWaitingForNewValue(true);
  };

  // Memory add: M+
  const handleMemoryAdd = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) return;
    setMemory(memory + current);
  };

  // Memory subtract: M−
  const handleMemorySubtract = () => {
    const current = parseFloat(display);
    if (!isFinite(current)) return;
    setMemory(memory - current);
  };

  // Add to history - ONLY adds valid results
  const addToHistory = (expr, result) => {
    // CRITICAL: Don't add invalid results
    if (result === null || !isFinite(result) || isNaN(result)) {
      return;
    }

    const timestamp = new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    setHistory([{
      expression: expr,
      result: formatNumber(result),
      timestamp
    }, ...history]);
  };

  // Clear all history
  const clearHistory = () => {
    setHistory([]);
  };

  // Keyboard support
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleNumber(parseInt(e.key, 10));
      }
      if (e.key === '.') {
        e.preventDefault();
        handleDecimal();
      }
      if (e.key === '+') {
        e.preventDefault();
        handleOperation('+');
      }
      if (e.key === '-') {
        e.preventDefault();
        handleOperation('-');
      }
      if (e.key === '*') {
        e.preventDefault();
        handleOperation('×');
      }
      if (e.key === '/') {
        e.preventDefault();
        handleOperation('÷');
      }
      if (e.key === 'Enter') {
        e.preventDefault();
        handleEquals();
      }
      if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      }
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClear();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [display, previousValue, operation, waitingForNewValue, isDegree]);

  return {
    display,
    memory,
    isDegree,
    history,
    handleNumber,
    handleDecimal,
    handleOperation,
    handleEquals,
    handleClear,
    handleBackspace,
    handleSquare,
    handleCube,
    handleSquareRoot,
    handleCubeRoot,
    handleReciprocal,
    handleFactorial,
    handleSin,
    handleCos,
    handleTan,
    handleLog,
    handleLn,
    handlePi,
    handleEuler,
    handleToggleSign,
    handleMemoryClear,
    handleMemoryRecall,
    handleMemoryAdd,
    handleMemorySubtract,
    clearHistory,
    setIsDegree,
  };
};
