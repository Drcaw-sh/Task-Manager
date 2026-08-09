import type { TextareaHTMLAttributes } from "react"

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>{
    label?: string;
    error?: string;
}

const Textarea = ({error, label, ...textareaProps}: TextareaProps) => {
  return (
    <div>
        {label && <label>{label}</label>}

        <textarea
           {...textareaProps}
           className="border border-gray-200 text-sm mt-2
           outline-none placeholder:text-gray-400 rounded-md w-full py-0.5 px-2"
        />

        {error && <p>{error}</p>}
    </div>
  )
}

export default Textarea