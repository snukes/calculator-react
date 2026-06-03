import { useState } from 'react';
import './style.css';
import { useHistory } from './useHistory';

type ButtonType = 'digit' | 'operator' | 'action';

type ButtonDef = {
  label: string;
  value: string;
  type: ButtonType;
  span?: number;
};

const BUTTONS: ButtonDef[] = [
  { label: '(', value: '(', type: 'operator' },
  { label: ')', value: ')', type: 'operator' },
  { label: '^', value: '^', type: 'operator' },
  { label: '/', value: '/', type: 'operator' },
  { label: '7', value: '7', type: 'digit' },
  { label: '8', value: '8', type: 'digit' },
  { label: '9', value: '9', type: 'digit' },
  { label: '*', value: '*', type: 'operator' },
  { label: '4', value: '4', type: 'digit' },
  { label: '5', value: '5', type: 'digit' },
  { label: '6', value: '6', type: 'digit' },
  { label: '-', value: '-', type: 'operator' },
  { label: '1', value: '1', type: 'digit' },
  { label: '2', value: '2', type: 'digit' },
  { label: '3', value: '3', type: 'digit' },
  { label: '+', value: '+', type: 'operator' },
  { label: '0', value: '0', type: 'digit' },
  { label: '.', value: '.', type: 'digit' },
  { label: 'Enter', value: 'enter', type: 'action' },
  { label: 'Clear', value: 'clear', type: 'action' },
];

function roundTo(value: number, places: number): number {
  return parseFloat(value.toFixed(places));
}

const SAFE_PATTERN = /^[0-9.\s+\-*/^()]+$/;

function evaluate(expr: string): number {
  const trimmed = expr.trim();
  if (!trimmed) throw new Error('Nothing to evaluate');
  if (!SAFE_PATTERN.test(trimmed)) throw new Error('Invalid characters');
  const normalized = trimmed.replace(/\^/g, '**');
  // Safe: input is whitelisted to digits, operators, parens, and decimal only
  const raw = new Function('return ' + normalized)() as unknown;
  if (typeof raw !== 'number' || !isFinite(raw)) throw new Error('Invalid result');
  return raw;
}

export default function App() {
  const [expression, setExpression] = useState<string>('');
  const [result, setResult] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { history, addEntry } = useHistory();

  function handleInput(value: string): void {
    setResult(null);
    setError(null);
    setExpression(prev => prev + value);
  }

  function handleClear(): void {
    setExpression('');
    setResult(null);
    setError(null);
  }

  function handleEnter(): void {
    try {
      const raw = evaluate(expression);
      const stored = roundTo(raw, 8);
      addEntry(expression, stored);
      setResult(stored);
      setError(null);
      setExpression('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error');
      setResult(null);
    }
  }

  return (
    <div id="app">
      <section id="display">
        <span className="expression">{expression || '0'}</span>
        <span className={`result-line${result !== null ? ' ok' : error !== null ? ' err' : ''}`}>
          {result !== null ? `= ${roundTo(result, 3)}` : error !== null ? error : ' '}
        </span>
      </section>

      <section id="keypad">
        {BUTTONS.map(btn => (
          <button
            key={btn.label}
            className={btn.value === 'clear' ? `${btn.type} clear` : btn.type}
            style={{ gridColumn: `span ${btn.span ?? 1}` }}
            onClick={btn.value === 'enter' ? handleEnter : btn.value === 'clear' ? handleClear : () => handleInput(btn.value)}
          >
            {btn.label}
          </button>
        ))}
      </section>

      <section id="history">
        <h2>History</h2>
        {history.length === 0 ? (
          <p className="empty">No calculations yet.</p>
        ) : (
          <ol>
            {history.map((entry, i) => (
              <li key={i}>
                <span className="expr">{entry.expression}</span>
                <span className="val">= {roundTo(entry.stored, 3)}</span>
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
