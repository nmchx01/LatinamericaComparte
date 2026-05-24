"use client";

const BRAND = "#790d7f";

const CSS = `
  @keyframes drawCircle {
    from { stroke-dashoffset: 283; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes drawCheck {
    from { stroke-dashoffset: 80; }
    to   { stroke-dashoffset: 0; }
  }
  @keyframes popIn {
    0%   { transform: scale(0.6); opacity: 0; }
    70%  { transform: scale(1.08); }
    100% { transform: scale(1); opacity: 1; }
  }
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .sa-circle { animation: drawCircle 0.7s cubic-bezier(.4,0,.2,1) 0.1s both; }
  .sa-check  { animation: drawCheck  0.4s cubic-bezier(.4,0,.2,1) 0.75s both; }
  .sa-pop    { animation: popIn 0.5s cubic-bezier(.4,0,.2,1) 0.05s both; }
  .sa-text   { animation: fadeUp 0.5s ease 1.1s both; }
  .sa-action { animation: fadeUp 0.5s ease 1.3s both; }
`;

/**
 * SuccessAnimation — animated checkmark with title, subtitle and optional action.
 *
 * Props:
 *   title    – main heading
 *   subtitle – secondary line
 *   children – optional button / link rendered below the text
 */
export default function SuccessAnimation({ title, subtitle, children }) {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-6">
      <style>{CSS}</style>

      <div className="sa-pop">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
          <circle cx="50" cy="50" r="45" fill={`${BRAND}18`} />
          <circle
            cx="50" cy="50" r="45"
            stroke={BRAND}
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
            strokeDasharray="283"
            className="sa-circle"
            style={{ transformOrigin: "50% 50%", transform: "rotate(-90deg)" }}
          />
          <polyline
            points="28,52 44,67 72,36"
            stroke={BRAND}
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            strokeDasharray="80"
            className="sa-check"
          />
        </svg>
      </div>

      <div className="sa-text text-center">
        <p className="text-2xl font-black" style={{ color: BRAND }}>{title}</p>
        {subtitle && (
          <p className="text-gray-500 text-sm mt-2 max-w-xs mx-auto">{subtitle}</p>
        )}
      </div>

      {children && <div className="sa-action">{children}</div>}
    </div>
  );
}
