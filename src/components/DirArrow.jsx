/** Directional arrow that mirrors correctly in RTL via CSS. */
export default function DirArrow({ kind = 'forward' }) {
  return (
    <span className={`dir-arrow dir-arrow--${kind}`} aria-hidden="true">
      {kind === 'back' ? '←' : '→'}
    </span>
  )
}
