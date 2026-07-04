import React from 'react';

const CalculatorButtons = ({
  onNumber,
  onDecimal,
  onOperation,
  onEquals,
  onClear,
  onBackspace,
  onSquare,
  onCube,
  onSquareRoot,
  onCubeRoot,
  onReciprocal,
  onFactorial,
  onSin,
  onCos,
  onTan,
  onLog,
  onLn,
  onPi,
  onEuler,
  onToggleSign,
  onMemoryClear,
  onMemoryRecall,
  onMemoryAdd,
  onMemorySubtract,
}) => {
  return (
    <div className="buttons-container">
      {/* Memory Row */}
      <div className="button-row memory-row">
        <button className="btn btn-memory" onClick={onMemoryClear}>MC</button>
        <button className="btn btn-memory" onClick={onMemoryRecall}>MR</button>
        <button className="btn btn-memory" onClick={onMemoryAdd}>M+</button>
        <button className="btn btn-memory" onClick={onMemorySubtract}>M−</button>
      </div>

      {/* Row 1: Clear, Backspace, %, Division */}
      <div className="button-row">
        <button className="btn btn-clear" onClick={onClear}>C</button>
        <button className="btn btn-clear" onClick={onBackspace}>⌫</button>
        <button className="btn btn-func" onClick={() => onOperation('%')}>%</button>
        <button className="btn btn-operator" onClick={() => onOperation('÷')}>÷</button>
      </div>

      {/* Row 2: 7, 8, 9, x², Multiply */}
      <div className="button-row">
        <button className="btn btn-number" onClick={() => onNumber(7)}>7</button>
        <button className="btn btn-number" onClick={() => onNumber(8)}>8</button>
        <button className="btn btn-number" onClick={() => onNumber(9)}>9</button>
        <button className="btn btn-func" onClick={onSquare}>x²</button>
        <button className="btn btn-operator" onClick={() => onOperation('×')}>×</button>
      </div>

      {/* Row 3: 4, 5, 6, x³, Minus */}
      <div className="button-row">
        <button className="btn btn-number" onClick={() => onNumber(4)}>4</button>
        <button className="btn btn-number" onClick={() => onNumber(5)}>5</button>
        <button className="btn btn-number" onClick={() => onNumber(6)}>6</button>
        <button className="btn btn-func" onClick={onCube}>x³</button>
        <button className="btn btn-operator" onClick={() => onOperation('-')}>−</button>
      </div>

      {/* Row 4: 1, 2, 3, √, Plus */}
      <div className="button-row">
        <button className="btn btn-number" onClick={() => onNumber(1)}>1</button>
        <button className="btn btn-number" onClick={() => onNumber(2)}>2</button>
        <button className="btn btn-number" onClick={() => onNumber(3)}>3</button>
        <button className="btn btn-func" onClick={onSquareRoot}>√</button>
        <button className="btn btn-operator" onClick={() => onOperation('+')}>+</button>
      </div>

      {/* Row 5: 0, ., ±, π, Equals */}
      <div className="button-row">
        <button className="btn btn-number btn-zero" onClick={() => onNumber(0)}>0</button>
        <button className="btn btn-number" onClick={onDecimal}>.</button>
        <button className="btn btn-func" onClick={onToggleSign}>±</button>
        <button className="btn btn-func" onClick={onPi}>π</button>
        <button className="btn btn-equals" onClick={onEquals}>=</button>
      </div>

      {/* Row 6: sin, cos, tan, log, ln */}
      <div className="button-row">
        <button className="btn btn-trig" onClick={onSin}>sin</button>
        <button className="btn btn-trig" onClick={onCos}>cos</button>
        <button className="btn btn-trig" onClick={onTan}>tan</button>
        <button className="btn btn-func" onClick={onLog}>log</button>
        <button className="btn btn-func" onClick={onLn}>ln</button>
      </div>

      {/* Row 7: ∛, 1/x, n!, x^y, e */}
      <div className="button-row">
        <button className="btn btn-func" onClick={onCubeRoot}>∛</button>
        <button className="btn btn-func" onClick={onReciprocal}>1/x</button>
        <button className="btn btn-func" onClick={onFactorial}>n!</button>
        <button className="btn btn-func" onClick={() => onOperation('^')}>x^y</button>
        <button className="btn btn-func" onClick={onEuler}>e</button>
      </div>
    </div>
  );
};

export default CalculatorButtons;
