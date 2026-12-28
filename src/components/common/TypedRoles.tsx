'use client';

import { useEffect, useState } from 'react';

const ROLES = [
  'students',
  'lecturers',
  'researchers',
  'editors',
  'administrators',
  'designers',
  'developers',
  'consultants',
  'business owners',
  'writers',
  'accountants',
  'marketers',
  'freelancers',
];

const TYPE_MS = 90;
const DELETE_MS = 45;
const HOLD_MS = 1400;

/** "Built for <role>", where the role is typed and erased in a loop. */
export function TypedRoles() {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false);
  }, []);

  useEffect(() => {
    const word = ROLES[index];
    const next = () => setIndex((i) => (i + 1) % ROLES.length);

    // Reduced motion: swap whole words, no typing.
    if (reducedMotion) {
      const timer = setTimeout(next, 2500);
      return () => clearTimeout(timer);
    }

    const full = !deleting && length === word.length;
    const timer = setTimeout(
      () => {
        if (full) setDeleting(true);
        else if (deleting && length === 0) {
          setDeleting(false);
          next();
        } else setLength((n) => n + (deleting ? -1 : 1));
      },
      full ? HOLD_MS : deleting ? DELETE_MS : TYPE_MS
    );
    return () => clearTimeout(timer);
  }, [index, length, deleting, reducedMotion]);

  return (
    <span className="t-typed-line mt-1 pb-2">
      <span className="sr-only">Built for {ROLES.join(', ')}</span>
      <span aria-hidden="true">
        <span className="text-[hsl(var(--color-card-foreground))]">Built for </span>
        <span className="t-typed">{reducedMotion ? ROLES[index] : ROLES[index].slice(0, length)}</span>
      </span>
    </span>
  );
}
