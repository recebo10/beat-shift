import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
  className?: string;
}

export function Layout({ children, className = "" }: LayoutProps) {
  return (
    <div
      className={`min-h-screen w-full overflow-hidden bg-background text-foreground ${className}`}
      style={{ fontFamily: "'Courier New', 'GeneralSans', monospace" }}
    >
      {children}
    </div>
  );
}
