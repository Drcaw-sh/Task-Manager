import type { InputHTMLAttributes } from "react"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = ({error, label, ...inputProps}: InputProps) => {
  return (
    <div>
      {label && <label>{label}</label>}

      <input 
      {...inputProps}
      className="border border-gray-200 text-sm mt-2
      outline-none placeholder:text-gray-400 rounded-md w-full py-0.5 px-2"/>

      {error && <p>{error}</p>}
    </div>
  )
}

export default Input