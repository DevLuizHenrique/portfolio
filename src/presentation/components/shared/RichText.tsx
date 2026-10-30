interface RichTextProps {
  readonly text: string;
}

/** Renderiza um texto com trechos em **negrito**. */
export default function RichText({ text }: RichTextProps) {
  return text.split("**").map((chunk, i) => (i % 2 === 1 ? <strong key={i}>{chunk}</strong> : chunk));
}
