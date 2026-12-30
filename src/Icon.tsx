const monitor = <g>
  <path fill="#ddd" d="M1 1h12v10H9v2h4v2H1v-2h4v-2H1z"/>
  <path fill="#008888" d="M3 3h8v6H3z"/>
  <path stroke="cyan" d="M4 5h4"/>
</g>

const symbols = [
  <g><path fill="white" d="M3 1h17v21H3z"/><path fill="#164ab7" d="M5 3h13v4H5zM6 18v-4h6v4z"/><circle fill="#ffd28e" cx="9" cy="12" r="2.5"/><path d="M14 11h4m-4 3h4m-4 3h3"/></g>,
  <g><path fill="#b76322" d="M2 7h20v14H2z"/><path fill="#ea9942" d="M2 7h20v7H2z"/><path fill="none" strokeWidth="2" d="M8 7V4h8v3"/><path fill="gold" d="M10 12h4v4h-4z"/></g>,
  <g>{monitor}<path stroke="yellow" fill="none" d="M3 17v4h6M16 4h5v4"/><g transform="translate(9 8)">{monitor}</g></g>,
  <g><path fill="#edac13" d="M1 4h8l3 3h9v13H1z"/><path fill="#fff277" d="M1 20l3-11h19l-3 11z"/><path stroke="white" d="M5 10h17"/></g>,
  <g><path fill="#aaa" d="M16 2l-5 5v4L2 19l3 3 9-9h4l4-5V5l-5 4-2-2 4-5z"/><path fill="#eee" d="M2 2l4 1 10 11-2 2L3 6z"/><path fill="#f54" d="M11 15l4-4 8 8-4 4z"/></g>,
  <g><path fill="#fff9cc" d="M1 5h22v15H1z"/><path fill="#ffe79f" d="M1 20l11-9 11 9z"/><path fill="white" d="M1 5l11 10L23 5z"/></g>,
  monitor,
]

export function Icon({ index }: { index: number }) {
  return <svg aria-hidden="true" viewBox={index === 6 ? '0 0 15 16' : '0 0 24 24'}
    stroke="#101323" shapeRendering="crispEdges">{symbols[index]}</svg>
}
