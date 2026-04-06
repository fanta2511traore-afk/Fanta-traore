import { useMemo } from 'react';

interface CalendarProps {
  mode?: 'single';
  selected?: Date;
  onSelect: (date: Date) => void;
  disabled?: (date: Date) => boolean;
  initialFocus?: boolean;
}

function padDate(value: number) {
  return value.toString().padStart(2, '0');
}

export function Calendar({ selected, onSelect, disabled }: CalendarProps) {
  const minDate = useMemo(() => {
    const today = new Date();
    return `${today.getFullYear()}-${padDate(today.getMonth() + 1)}-${padDate(today.getDate())}`;
  }, []);

  return (
    <input
      type="date"
      value={selected ? `${selected.getFullYear()}-${padDate(selected.getMonth() + 1)}-${padDate(selected.getDate())}` : ''}
      min={minDate}
      onChange={(event) => {
        const value = event.target.value;
        const date = new Date(value);
        if (!Number.isNaN(date.getTime()) && (!disabled || !disabled(date))) {
          onSelect(date);
        }
      }}
      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-200"
    />
  );
}
