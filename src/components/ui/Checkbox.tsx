import type { InputHTMLAttributes } from "react"

interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;  
}

const Checkbox = ({label, className, ...checkboxProps}: CheckboxProps) => {
  return (
    <label className="flex cursor-pointer items-center gap-2">
        <input {...checkboxProps}
        type="checkbox"
        className="peer hidden"
        />

        {label && <span className="rounded-full border px-3 py-1
        text-sm transition peer-checked:bg-black
        peer-checked:text-white">
          {label}
        </span>}
    </label>
  )
}

export default Checkbox