import type { ReactNode } from "react";

interface SectionHeadProps {
  readonly id: string;
  readonly overline: string;
  readonly title: ReactNode;
  readonly lead?: string;
  readonly note?: string;
}

export default function SectionHead({ id, overline, title, lead, note }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div>
        <span className="overline">{overline}</span>
        <h2 id={`${id}-title`}>{title}</h2>
        {lead ? <p className="section-lead">{lead}</p> : null}
      </div>
      {note ? (
        <span className="small-note" aria-hidden="true">
          {note}
        </span>
      ) : null}
    </div>
  );
}
