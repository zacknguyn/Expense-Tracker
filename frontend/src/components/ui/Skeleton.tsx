export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-skeleton bg-stone/20 rounded-[40px] ${className}`} />;
}
