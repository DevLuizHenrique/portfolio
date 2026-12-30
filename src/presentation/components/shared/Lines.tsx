import { Fragment } from "react";

interface LinesProps {
  readonly text: string;
}

/** Renderiza cada "\n" como quebra de linha. */
export default function Lines({ text }: LinesProps) {
  return text.split("\n").map((line, i) => (
    <Fragment key={line}>
      {i > 0 ? <br /> : null}
      {line}
    </Fragment>
  ));
}
