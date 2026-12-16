export default function ErrorMessage({ message, type = "err" }) {
  if (!message) return null;
  return <div className={`msg ${type}`}>{message}</div>;
}
