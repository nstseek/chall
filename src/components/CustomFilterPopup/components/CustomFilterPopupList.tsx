import { FilterOption } from '../index';

interface CustomFilterPopupListProps<T extends string> {
  options: FilterOption<T>[];
  value: T;
  onChange: (value: T) => void;
  onClose: () => void;
}

export const CustomFilterPopupList = <T extends string>({
  options,
  value,
  onChange,
  onClose
}: CustomFilterPopupListProps<T>) => {
  return (
    <div className="absolute right-0 z-10 mt-2 w-56 origin-top-right rounded-md bg-white dark:bg-gray-800 shadow-lg ring-1 ring-black ring-opacity-5 dark:ring-gray-700 focus:outline-none max-h-60 overflow-y-auto">
      <div className="py-1">
        {options.map(({ val, label }) => (
          <button
            key={val}
            onClick={() => {
              onChange(val);
              onClose();
            }}
            className={`block w-full text-left px-4 py-2 text-sm cursor-pointer ${
              value === val 
                ? 'bg-blue-50 dark:bg-indigo-900/50 text-blue-700 dark:text-indigo-400 font-bold' 
                : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-gray-100'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};
