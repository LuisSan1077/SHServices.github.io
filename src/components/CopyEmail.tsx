import { useEffect, useRef, useState } from "react";

const RESET_MS = 2500;

const copyWithFallback = async (text: string) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.style.position = "fixed";
  area.style.opacity = "0";
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand("copy");
  area.remove();
  if (!ok) throw new Error("copy failed");
};

// Copies the address and confirms on the button; opens the email app if copying is blocked.
export const CopyEmail = ({ email }: { email: string }) => {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    try {
      await copyWithFallback(email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), RESET_MS);
    } catch {
      location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button type="button" className={`btn btn-ghost copy-email${copied ? " copied" : ""}`} onClick={onCopy}>
        <svg className="ce-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="9" y="9" width="13" height="13" rx="2" />
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
        <span className="ce-label">{copied ? "Email copied" : "Copy email"}</span>
      </button>
      <span className="ce-status" role="status" aria-live="polite">
        {copied ? `Email address copied: ${email}` : ""}
      </span>
    </>
  );
};
