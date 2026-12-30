import { useEffect, useState } from 'react';
import { encode } from './snapshot-code.js';

// Copies the ticks as a code, for SILKSONG_SNAPSHOT in .env.
export default function CopyCode({ found }) {
  const [copied, setCopied] = useState(false);

  // Newer ticks need a new copy, so the message goes away after a tick too.
  useEffect(() => setCopied(false), [found]);
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copy = async () => {
    const code = encode(found);
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
    } catch {
      // The browser said no, so show the code to copy by hand.
      window.prompt('Copy this code:', code);
    }
  };

  return (
    <button className="copy" onClick={copy}>
      <span aria-live="polite">{copied ? 'Copied' : 'Copy tick code'}</span>
    </button>
  );
}
