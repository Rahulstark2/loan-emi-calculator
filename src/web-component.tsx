import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import type { Root } from 'react-dom/client';
import { LoanCalculator } from './features/loan-calculator/components/loan-calculator';
import styles from './index.css?inline';

export class EmiCalculatorElement extends HTMLElement {
  #root: Root | null = null;
  #mountNode: HTMLDivElement;

  constructor() {
    super();
    const shadow = this.attachShadow({ mode: 'open', delegatesFocus: true });

    const styleEl = document.createElement('style');
    styleEl.textContent = styles;

    this.#mountNode = document.createElement('div');
    shadow.append(styleEl, this.#mountNode);
  }

  connectedCallback() {
    if (this.#root) {
      return;
    }
    this.#root = createRoot(this.#mountNode);
    this.#root.render(
      <StrictMode>
        <LoanCalculator />
      </StrictMode>,
    );
  }

  disconnectedCallback() {
    this.#root?.unmount();
    this.#root = null;
  }
}

export function registerEmiCalculator(tagName = 'emi-calculator') {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, EmiCalculatorElement);
  }
}

registerEmiCalculator();
