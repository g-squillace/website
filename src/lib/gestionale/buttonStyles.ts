export const controlBase =
  'inline-flex h-11 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-md border-2 px-4 text-sm font-semibold transition-soft';

export const primaryButton = `${controlBase} border-fg bg-blue text-yellow hover:-translate-y-0.5 motion-reduce:transform-none`;

export const quietButton = `${controlBase} border-fg bg-bg hover:bg-fg hover:text-bg`;

export const dangerButton = `${controlBase} border-orange bg-bg hover:bg-orange hover:text-black`;
