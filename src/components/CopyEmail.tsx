'use client';
// src/components/CopyEmail.tsx — shows the booking address and copies it on click (no mailto pop-up)
import { useState } from 'react';

const ADDRESS = 'booking@erniesavage.com';

export default function CopyEmail() {
  const [done, setDone] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(ADDRESS);
      setDone(true);
      setTimeout(() => setDone(false), 2500);
    } catch {
      window.prompt('Copy this address:', ADDRESS);
    }
  }
  return (
    <>
      <button type="button" className="cn-copy" onClick={copy} aria-label="Copy booking email address">{ADDRESS}</button>
      {done ? <span className="cn-copy-note" role="status">Copied</span> : null}
    </>
  );
}
