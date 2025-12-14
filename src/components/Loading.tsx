interface LoadingProps {
  label?: string;
}

export default function Loading({ label }: LoadingProps) {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <div className="animate-bounce text-5xl">🐱</div>
        <p className="text-sm text-neutral-500">{label && label}</p>
      </div>
    </div>
  );
}
