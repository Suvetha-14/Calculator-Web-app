# Scientific Calculator

A professional scientific calculator application built with React.js.

## Features

- ✅ 50+ mathematical operations
- ✅ Basic operations: +, −, ×, ÷, %
- ✅ Scientific: x², x³, x^y, √, ∛, n!, 1/x
- ✅ Trigonometric: sin, cos, tan
- ✅ Logarithmic: log, ln
- ✅ Memory operations: MC, MR, M+, M−
- ✅ DEG/RAD toggle
- ✅ Calculation history
- ✅ Keyboard support
- ✅ Dark/Light theme
- ✅ Responsive design

## Quick Start

```bash
npm install
npm run dev
```

## Technologies

- React 18.2.0
- Vite 5.0
- JavaScript ES6+
- CSS3

## Project Structure

```
src/
├── App.jsx
├── App.css
├── main.jsx
├── index.css
├── components/
│   ├── Display.jsx
│   ├── CalculatorButtons.jsx
│   └── History.jsx
└── hooks/
    └── useCalculator.js
```

## All Operations

### Basic
- Addition: +
- Subtraction: −
- Multiplication: ×
- Division: ÷
- Percentage: %
- Decimal: .

### Scientific
- Square: x²
- Cube: x³
- Power: x^y
- Square Root: √
- Cube Root: ∛
- Factorial: n!
- Reciprocal: 1/x
- Toggle Sign: ±

### Trigonometric (DEG/RAD)
- Sine: sin
- Cosine: cos
- Tangent: tan

### Logarithmic
- Logarithm base 10: log
- Natural logarithm: ln

### Constants
- Pi: π
- Euler's number: e

### Memory
- Memory Clear: MC
- Memory Recall: MR
- Memory Add: M+
- Memory Subtract: M−

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| 0-9 | Numbers |
| + - * / | Operations |
| . | Decimal |
| Enter | Calculate |
| Backspace | Delete |
| Escape | Clear |

## Build

```bash
npm run build
```

Creates optimized `dist/` folder.

---

Built with React.js
