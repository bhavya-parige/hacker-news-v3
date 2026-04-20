type Props = {
  readonly onRetry: () => void;
};

export default function ErrorState({ onRetry }: Props) {
  return (
    <div className="status">
      <p>Something went wrong.</p>
      <button onClick={onRetry}>Retry</button>
    </div>
  );
}