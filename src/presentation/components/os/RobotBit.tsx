"use client";

import { useRef, useState } from "react";

const MESSAGES = [
  "psst... clique aqui! →",
  "olá, humano! 👋",
  "Zero quests obrigatórias. Prometo.",
  "Pressione Ctrl+K para navegar.",
  "Feito com código e café ☕",
  "Minhas skills não são loot boxes.",
  "Obrigado pela visita!",
];

export default function RobotBit() {
  const [index, setIndex] = useState(0);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const next = () => {
    // pula a mensagem inicial ao dar a volta
    setIndex((i) => (i + 1 < MESSAGES.length ? i + 1 : 1));
    const el = buttonRef.current;
    if (!el) return;
    el.classList.remove("wiggle");
    void el.offsetWidth;
    el.classList.add("wiggle");
  };

  return (
    <>
      <div className="robot-label" aria-live="polite">
        {MESSAGES[index]}
      </div>
      <button ref={buttonRef} type="button" aria-label="Interagir com o mascote Bit" className="robot" onClick={next}>
        <svg shapeRendering="crispEdges" viewBox="0 0 72 88" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M30 4h12v7H30zM34 0h4v5h-4zM18 18h36v7H18z" fill="#27251f" />
          <path d="M22 12h28v7H22z" fill="#e79a71" stroke="#27251f" strokeWidth="3" />
          <path d="M14 24h44v40H14z" fill="#27251f" />
          <path d="M18 28h36v32H18z" fill="#b8eacc" />
          <path d="M23 37h8v10h-8zM42 37h8v10h-8z" fill="#27251f" />
          <path d="M27 37h3v4h-3zM46 37h3v4h-3z" fill="#fff" />
          <path d="M30 50h12v4H30z" fill="#27251f" />
          <path d="M8 35h8v18H8zM56 35h8v18h-8z" fill="#ef9a72" stroke="#27251f" strokeWidth="3" />
          <path d="M22 64h28v14H22z" fill="#27251f" />
          <path d="M27 64h18v10H27z" fill="#f0a270" />
          <path d="M24 78h9v6h-9zM39 78h9v6h-9z" fill="#27251f" />
          <path d="M30 68h12v3H30z" fill="#a75e45" />
        </svg>
      </button>
    </>
  );
}
