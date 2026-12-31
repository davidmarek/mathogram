import { useState } from 'react';
import { shuffle } from '../domain/shuffle';
import type { Messages } from '../i18n/en';

const orderedDigits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

/** Remount with a new `key` for each exercise to get a new shuffled order. */
export function Keypad({
  shuffled,
  disabled,
  canErase,
  onDigit,
  onErase,
  t,
}: {
  shuffled: boolean;
  disabled: boolean;
  canErase: boolean;
  onDigit: (digit: number) => void;
  onErase: () => void;
  t: Messages;
}) {
  const [shuffledDigits] = useState(() => shuffle(orderedDigits));
  const keys = (shuffled ? shuffledDigits : orderedDigits).map((digit) => (
    <button
      key={digit}
      type="button"
      disabled={disabled}
      onClick={() => onDigit(digit)}
    >
      {digit}
    </button>
  ));
  return (
    <div className="keypad">
      {keys.slice(0, 9)}
      <span className="keypad-decoration" aria-hidden="true">
        ✿
      </span>
      {keys[9]}
      <button
        type="button"
        className="erase-button"
        disabled={disabled || !canErase}
        aria-label={t.erase}
        onClick={onErase}
      >
        ⌫
      </button>
    </div>
  );
}
