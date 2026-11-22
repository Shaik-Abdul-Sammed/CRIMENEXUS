import React, { createContext, useContext, useState } from 'react';
import { ChevronDown, ChevronUp, X } from 'lucide-react';
import { cn } from '../../utils/cn';

interface CardContextType {
  isCollapsed: boolean;
  toggleCollapse: () => void;
  collapsible: boolean;
  closable: boolean;
  isClosed: boolean;
  closeCard: () => void;
}

const CardContext = createContext<CardContextType | null>(null);

export function useCardContext() {
  return useContext(CardContext);
}

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  collapsible?: boolean;
  defaultCollapsed?: boolean;
  closable?: boolean;
  onToggleCollapse?: (collapsed: boolean) => void;
  onClose?: () => void;
}

export function Card({
  className,
  collapsible = true,
  defaultCollapsed = false,
  closable = false,
  onToggleCollapse,
  onClose,
  children,
  ...props
}: CardProps) {
  const [isCollapsed, setIsCollapsed] = useState(defaultCollapsed);
  const [isClosed, setIsClosed] = useState(false);

  const toggleCollapse = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      if (onToggleCollapse) onToggleCollapse(next);
      return next;
    });
  };

  const closeCard = () => {
    setIsClosed(true);
    if (onClose) onClose();
  };

  if (isClosed) return null;

  return (
    <CardContext.Provider
      value={{
        isCollapsed,
        toggleCollapse,
        collapsible,
        closable,
        isClosed,
        closeCard,
      }}
    >
      <div
        className={cn(
          'rounded-xl border border-border bg-card text-card-foreground shadow-sm transition-all',
          className
        )}
        {...props}
      >
        {children}
      </div>
    </CardContext.Provider>
  );
}

export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  collapsible?: boolean;
  collapseLabel?: string;
  hideToggle?: boolean;
}

export function CardHeader({
  className,
  children,
  collapsible: headerCollapsible,
  collapseLabel,
  hideToggle = false,
  ...props
}: CardHeaderProps) {
  const ctx = useCardContext();
  const canCollapse = !hideToggle && (headerCollapsible ?? ctx?.collapsible ?? true);

  return (
    <div
      className={cn(
        'flex flex-col space-y-1.5 p-5 border-b border-border/50 relative',
        className
      )}
      {...props}
    >
      <div className="flex items-center justify-between gap-2 w-full">
        <div className="flex-1 min-w-0">{children}</div>
        {canCollapse && ctx && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              ctx.toggleCollapse();
            }}
            className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded hover:bg-slate-800 transition-colors flex items-center gap-1 font-mono shrink-0 ml-2 select-none border border-slate-700/50 bg-slate-900/60"
            title={ctx.isCollapsed ? 'Expand Box' : 'Minimize Box'}
          >
            {ctx.isCollapsed ? (
              <>
                <ChevronDown className="h-3.5 w-3.5 text-cyan-400" />
                <span>{collapseLabel ? `▼ ${collapseLabel}` : '▼ Expand'}</span>
              </>
            ) : (
              <>
                <ChevronUp className="h-3.5 w-3.5 text-slate-400" />
                <span>{collapseLabel ? `▲ ${collapseLabel}` : '▲ Minimize'}</span>
              </>
            )}
          </button>
        )}
        {ctx?.closable && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              ctx.closeCard();
            }}
            className="p-1 rounded text-muted-foreground hover:text-red-400 hover:bg-red-950/30 transition-colors ml-1 select-none"
            title="Close Box"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}

export function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('font-semibold leading-none tracking-tight text-lg text-foreground', className)} {...props} />;
}

export function CardDescription({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-sm text-muted-foreground', className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = useCardContext();
  if (ctx?.isCollapsed) return null;
  return <div className={cn('p-5', className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const ctx = useCardContext();
  if (ctx?.isCollapsed) return null;
  return <div className={cn('flex items-center p-5 pt-0 border-t border-border/50 mt-4', className)} {...props} />;
}
