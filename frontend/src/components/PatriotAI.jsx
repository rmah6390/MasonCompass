import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { askPatriotAI } from "../api";
import "./PatriotAI.css";

const QUESTIONS = [
  { id: "fit", text: "Why was this opportunity recommended to me?" },
  { id: "skills", text: "What skills or qualifications am I missing?" },
  { id: "prepare", text: "How should I prepare to apply?" },
];

export default function PatriotAI({ opportunity, onClose }) {
  const dialog = useRef(null);
  const closeButton = useRef(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (dialog.current && !dialog.current.open) {
      dialog.current.showModal();
      closeButton.current?.focus();
    }
  }, []);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscape, true);

    return () =>
      window.removeEventListener("keydown", handleEscape, true);
  }, [onClose]);

  function handleBackdrop(event) {
    if (event.target !== event.currentTarget) return;

    const bounds = event.currentTarget.getBoundingClientRect();

    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    ) {
      onClose();
    }
  }

  async function handleQuestion(item) {
    setQuestion(item.text);
    setAnswer("");
    setError("");
    setLoading(true);

    try {
      const result = await askPatriotAI(opportunity.id, item.id);
      setAnswer(result.answer);
    } catch {
      setError("Could not reach Patriot AI. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return createPortal(
    <dialog
      ref={dialog}
      className="mc-ai__dialog"
      aria-labelledby="mc-ai-title"
      onClose={onClose}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={handleBackdrop}
    >
      <div className="mc-ai__header">
        <div>
          <h2 id="mc-ai-title">✦ Patriot AI</h2>
          <p>{opportunity.title}</p>
        </div>

        <button
          ref={closeButton}
          type="button"
          className="mc-ai__close"
          onClick={onClose}
          aria-label="Close Patriot AI"
        >
          ×
        </button>
      </div>

      <p className="mc-ai__intro">
        Get help understanding this opportunity and how it
        relates to your profile.
      </p>

      <div className="mc-ai__questions">
        {QUESTIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={
              question === item.text
                ? "mc-ai__question--selected"
                : ""
            }
            aria-pressed={question === item.text}
            disabled={loading}
            onClick={() => handleQuestion(item)}
          >
            {item.text}
          </button>
        ))}
      </div>

      {question && (
        <div className="mc-ai__response" aria-live="polite">
          <h3>{question}</h3>

          {loading && <p>Getting your response...</p>}

          {error && (
            <p role="alert" className="mc-ai__error">
              {error}
            </p>
          )}

          {answer && <p>{answer}</p>}
        </div>
      )}

      <p className="mc-ai__disclaimer">
        AI responses may contain mistakes. Check the original
        listing before applying.
      </p>
    </dialog>,
    document.body
  );
}