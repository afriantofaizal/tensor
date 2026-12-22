import { Fragment } from "react"

/**
 * Keeps hyphenated words such as "Real-Time" or "EO/IR" on one line, so a wrapping title
 * never ends a line on "Real-" or "EO/". Everything else wraps normally.
 */
export function KeepHyphenated({ children }: { children: string }) {
  return children.split(/(\S*[-/]\S*)/).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  )
}
