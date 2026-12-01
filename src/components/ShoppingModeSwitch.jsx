import React from 'react';
import { Sparkles, Zap } from 'lucide-react';
import { SHOPPING_MODES, isShoppingMode } from '../utils/shoppingMode.js';
import './shoppingModeSwitch.css';

const LABELS = {
  ka: { group: 'შოპინგის რეჟიმი', discovery: 'აღმოჩენა', fast: 'სწრაფი შოპინგი' },
  en: { group: 'Shopping mode', discovery: 'Discovery', fast: 'Fast shopping' },
  ru: { group: 'Режим покупок', discovery: 'Открытия', fast: 'Быстрые покупки' },
};

export default function ShoppingModeSwitch({ mode, onChange, lang = 'ka' }) {
  if (!isShoppingMode(mode) || typeof onChange !== 'function') return null;
  const labels = LABELS[lang] || LABELS.ka;
  return (
    <div className="gs-shopping-mode-row">
      <div className="gs-shopping-mode-switch" role="group" aria-label={labels.group}>
        <button type="button" aria-pressed={mode === SHOPPING_MODES.DISCOVERY}
          onClick={() => onChange(SHOPPING_MODES.DISCOVERY)}>
          <Sparkles aria-hidden="true" /><span>{labels.discovery}</span>
        </button>
        <button type="button" aria-pressed={mode === SHOPPING_MODES.FAST}
          onClick={() => onChange(SHOPPING_MODES.FAST)}>
          <Zap aria-hidden="true" /><span>{labels.fast}</span>
        </button>
      </div>
    </div>
  );
}
