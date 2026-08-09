import type { SelectHTMLAttributes } from "react"

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

const Select = ({error, label, ...selectProps}: SelectProps) => {
  return (
    <div>
      {label && <label>{label}</label>}

      <select
      {...selectProps}
      className="border border-gray-200 text-sm
      outline-none rounded-md w-full py-0.5 px-2"/>

      {error && <p>{error}</p>}
    </div>
  )
}

export default Select