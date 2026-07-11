import { useRef, useState } from "react";
import { PALETTE } from "../palette";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";

export default function Composer({ onAdd }) {
  const [text, setText] = useState("");
  const [color, setColor] = useState(PALETTE[0]);
  const textareaRef = useRef(null);

  const { isListening, isSupported, toggleListening } = useSpeechRecognition({
    onResult: (transcript) => {
      setText((prev) => (prev ? `${prev} ${transcript}` : transcript));
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = text.trim();
    if (!trimmed) return;
    onAdd(trimmed, color);
    setText("");
    textareaRef.current?.focus();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-xl mx-auto bg-white/[0.06] backdrop-blur-sm border border-white/10 rounded-2xl p-4 sm:p-5"
    >
      <textarea
        ref={textareaRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={isListening ? "Listening… speak your note" : "Jot something down…"}
        rows={2}
        className="w-full bg-transparent resize-none outline-none font-hand text-2xl text-paper-lemon placeholder:text-white/30 placeholder:font-body placeholder:text-base"
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
      />

      <div className="flex items-center justify-between mt-3 gap-3">
        <div className="flex items-center gap-2">
          {PALETTE.map((entry) => (
            <button
              key={entry.name}
              type="button"
              onClick={() => setColor(entry)}
              aria-label={`Use ${entry.name} paper`}
              className={`w-6 h-6 rounded-full transition-transform duration-150 ${
                color.name === entry.name ? "scale-110 ring-2 ring-white/70" : "hover:scale-105"
              }`}
              style={{ backgroundColor: entry.paper }}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          {isSupported && (
            <button
              type="button"
              onClick={toggleListening}
              aria-label={isListening ? "Stop voice input" : "Start voice input"}
              className={`w-9 h-9 rounded-full flex items-center justify-center border transition-colors duration-150 ${
                isListening
                  ? "bg-red-500/90 border-red-400 mic-active"
                  : "bg-white/10 border-white/15 hover:bg-white/20"
              }`}
            >
              <MicIcon active={isListening} />
            </button>
          )}
          <button
            type="submit"
            disabled={!text.trim()}
            className="font-body font-medium text-sm px-4 py-2 rounded-full bg-paper-lemon text-ink disabled:opacity-30 disabled:cursor-not-allowed hover:brightness-95 transition-all duration-150"
          >
            Pin it
          </button>
        </div>
      </div>
    </form>
  );
}

function MicIcon({ active }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Z"
        stroke={active ? "#fff" : "#F3D96B"}
        strokeWidth="1.7"
      />
      <path
        d="M18.5 11a6.5 6.5 0 0 1-13 0M12 17.5V21"
        stroke={active ? "#fff" : "#F3D96B"}
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}
