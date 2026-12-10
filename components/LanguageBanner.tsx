'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function LanguageBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (navigator.language.startsWith('pt')) setShow(true);
  }, []);

  if (!show) return null;

  return (
    <div className="bg-brown-light/20 border-b border-brown-light/30 py-2 text-center font-body text-sm text-blue-deep">
      Prefere ver em Português?{' '}
      <Link href="/" className="font-semibold underline hover:text-blue-accent">
        Acessar site em Português →
      </Link>
    </div>
  );
}
