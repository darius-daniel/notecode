interface OptionProps {
  textContent: string;
  value: string;
  onClick: () => void;
}

export default function Option({ textContent, value, onClick }: OptionProps) {
  return (
    <li
      value={value}
      className={`hover:bg-blue hover:text-white focus:bg-blue focus:text-white text-btn-sm transition-all duration-300 p-1.5`}
      role="option"
      onClick={() => onClick()}
    >
      {textContent}
    </li>
  );
}
