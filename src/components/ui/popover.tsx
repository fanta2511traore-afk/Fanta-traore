import { Children, cloneElement, createContext, type ReactNode, type ReactElement, useContext, useState } from 'react';

interface PopoverContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const PopoverContext = createContext<PopoverContextValue | null>(null);

interface PopoverProps {
  children: ReactNode;
  className?: string;
}

interface PopoverTriggerProps {
  asChild?: boolean;
  children: ReactNode;
}

export function Popover({ children }: PopoverProps) {
  const [open, setOpen] = useState(false);
  return <PopoverContext.Provider value={{ open, setOpen }}>{children}</PopoverContext.Provider>;
}

export function PopoverTrigger({ children }: PopoverTriggerProps) {
  const context = useContext(PopoverContext);
  if (!context) {
    return <>{children}</>;
  }

  const child = Children.only(children) as ReactElement<{ onClick?: () => void }>;
  return cloneElement(child, {
    onClick: () => context.setOpen(!context.open),
  });
}

export function PopoverContent({ children, className = '' }: PopoverProps) {
  const context = useContext(PopoverContext);
  if (!context || !context.open) {
    return null;
  }

  return <div className={className}>{children}</div>;
}
