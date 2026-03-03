interface CustomFilterPopupButtonProps {
  isOpen: boolean;
  onClick: () => void;
  label?: string;
  activeLabel?: string;
}

export const CustomFilterPopupButton = ({
  isOpen,
  onClick,
  label,
  activeLabel
}: CustomFilterPopupButtonProps) => {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        className="inline-flex w-full justify-center gap-x-1.5 rounded-md bg-white dark:bg-gray-800 px-4 py-2 text-sm font-semibold text-gray-900 dark:text-gray-100 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors cursor-pointer"
      >
        {label && <span className="text-gray-500 font-normal mr-1">{label}:</span>}
        {activeLabel}
        <svg className="-mr-1 h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  );
};
