export function FlowList({ steps }: { steps: readonly string[] }) {
  return (
    <ol className="mt-8 flex flex-col gap-3 md:flex-row md:items-center">
      {steps.map((step, index) => (
        <li key={step} className="flex items-center gap-3 md:contents">
          <span className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-primary/30 bg-card px-4 py-2 text-center text-sm text-foreground md:flex-none">
            {step}
          </span>
          {index < steps.length - 1 ? (
            <span aria-hidden="true" className="text-primary md:px-1">
              <span className="md:hidden">↓</span>
              <span className="hidden md:inline">→</span>
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
