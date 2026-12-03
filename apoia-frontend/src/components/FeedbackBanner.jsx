export function FeedbackBanner({ feedback, onClose }) {
  if (!feedback) return null;

  const isError = feedback.type === "error";

  return (
    <div
      role="alert"
      style={{
        padding: "12px 16px",
        borderRadius: "8px",
        marginBottom: "16px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        backgroundColor: isError ? "#fee2e2" : "#dcfce7",
        color: isError ? "#991b1b" : "#166534",
      }}
    >
      <span>{feedback.message}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Fechar aviso">
          ×
        </button>
      )}
    </div>
  );
}