export function ChallengeOptions({ label, choices, value, onChange, disabled }) {
  return (
    <div className="cg-options" role="tablist" aria-label={label}>
      {choices.map(([key, text]) => (
        <button
          type="button"
          role="tab"
          aria-selected={key === value}
          disabled={key === disabled}
          key={text}
          onClick={() => onChange(key)}
        >
          {text}
        </button>
      ))}
    </div>
  )
}
