import { Children, cloneElement, createContext, type ReactNode, type ReactElement, useContext, useState } from 'react';

interface SelectContextValue {
  value: string;
  onValueChange: (value: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
}

const SelectContext = createContext<SelectContextValue | null>(null);

interface SelectProps {
  value: string;
  onValueChange: (value: string) => void;
  children: ReactNode;
}

interface ChildProps {
  children: ReactNode;
}

export function Select({ value, onValueChange, children }: SelectProps) {
  const [open, setOpen] = useState(false);

  return (
    <SelectContext.Provider value={{ value, onValueChange, open, setOpen }}>
      <div className="relative inline-block w-full">{children}</div>
    </SelectContext.Provider>
  );
}

export function SelectTrigger({ children }: ChildProps) {
  const context = useContext(SelectContext);
  if (!context) {
    return <>{children}</>;
  }

  const child = Children.only(children) as ReactElement<{ onClick?: () => void }>;
  return cloneElement(child, {
    onClick: () => context.setOpen(!context.open),
  });
}

export function SelectValue() {
  const context = useContext(SelectContext);
  if (!context) {
    return null;
  }

  return <span>{context.value}</span>;
}

export function SelectContent({ children }: ChildProps) {
  const context = useContext(SelectContext);
  if (!context || !context.open) {
    return null;
  }

  return (
    <div className="absolute z-10 mt-2 max-h-60 w-full overflow-auto rounded-md border border-gray-300 bg-white shadow-lg">
      {children}
    </div>
  );
}

interface SelectItemProps {
  value: string;
  children: ReactNode;
}

export function SelectItem({ value, children }: SelectItemProps) {
  const context = useContext(SelectContext);
  if (!context) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={() => {
        context.onValueChange(value);
        context.setOpen(false);
      }}
      className="w-full px-4 py-2 text-left text-sm hover:bg-gray-100"
    >
      {children}
    </button>
  );
}
