import { useState } from 'react';
import { useClickOutside } from '@mantine/hooks';
import { CustomFilterPopupList } from './components/CustomFilterPopupList';
import { CustomFilterPopupButton } from './components/CustomFilterPopupButton';

export interface FilterOption<T extends string> {
  label: string;
  val: T;
}

interface CustomFilterPopupProps<T extends string> {
  label?: string;
  value: T;
  options: FilterOption<T>[];
  onChange: (value: T) => void;
}

export const CustomFilterPopup = <T extends string>({ 
  label = "Filter", 
  value, 
  options, 
  onChange 
}: CustomFilterPopupProps<T>) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useClickOutside(() => setIsOpen(false));

  const { label: activeLabel } = options.find((o) => o.val === value) ?? {};

  return (
    <div className="relative inline-block text-left" ref={ref as any}>
      <CustomFilterPopupButton
        isOpen={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        label={label}
        activeLabel={activeLabel}
      />

      {isOpen && (
        <CustomFilterPopupList 
          options={options}
          value={value}
          onChange={onChange}
          onClose={() => setIsOpen(false)}
        />
      )}
    </div>
  );
};
