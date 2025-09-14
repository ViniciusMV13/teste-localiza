import { IconSearch } from "@tabler/icons-react";
import { useState } from "react";

interface InputProps {
  label: string;
  search?: boolean;
}

export default function InputCustom(props: InputProps) {
  const [value, setValue] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const shouldShowLabel = !isFocused && value === "";

  return (
    <div className="flex items-center justify-between bg-white border border-gray-300 rounded-md px-3.5 w-full h-full">

      <input
        id="input"
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="flex-1 outline-none"
      />
      {shouldShowLabel && (
        <label htmlFor="input" className="text-gray-500 absolute pointer-events-none">
          {props.label}
        </label>
      )}

      {props.search && <IconSearch />}
    </div>
  )
}