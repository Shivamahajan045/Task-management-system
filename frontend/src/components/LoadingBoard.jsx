export default function LoadingBoard() {
  return (
    <div className="loading-board">
      {[1, 2, 3].map((col) => (
        <div key={col} className="stage-column glass-panel">
          <div className="shimmer stage-shimmer" />
          <div className="shimmer card-shimmer" />
          <div className="shimmer card-shimmer short" />
        </div>
      ))}
    </div>
  );
}
