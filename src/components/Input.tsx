import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";

interface InputProps {
  label: string;
  search?: boolean;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onSearchClick?: () => void;
}

export default function InputCustom(props: InputProps) {
  const [internalValue, setInternalValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const value = props.value !== undefined ? props.value : internalValue;
  const handleChange = props.onChange || ((e) => setInternalValue(e.target.value));

  const shouldShowLabel = !isFocused && value === "";

  return (
    <div className="relative flex items-center justify-between bg-white border border-gray-300 rounded-md px-3.5 w-full h-full min-w-0">

      <input
        id="input"
        type="text"
        value={value}
        onChange={handleChange}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        onKeyPress={props.onKeyPress}
        className="flex-1 outline-none min-w-0"
      />
      {shouldShowLabel && (
        <label htmlFor="input" className="text-gray-500 absolute pointer-events-none">
          {props.label}
        </label>
      )}

      {props.search && (
        <IconSearch
          className="cursor-pointer hover:text-primary-800 transition-colors"
          onClick={props.onSearchClick}
        />
      )}
    </div>
  )
}


