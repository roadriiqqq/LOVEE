import { lazy, Suspense } from 'react';

const ChristmasTreeCanvas = lazy(() => import('./ChristmasTreeCanvas').then((module) => ({ default: module.ChristmasTreeCanvas })));

export function ChristmasTree({ className }: { className?: string }) {
  return (
    <Suspense fallback={<div className={className} role="img" aria-label="شجرة عيد الميلاد" />}>
      <ChristmasTreeCanvas className={className} />
    </Suspense>
  );
}
