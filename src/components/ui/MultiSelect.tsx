import { useState } from "react";
import Input from "./Input";

interface Option {
    id: string;
    title: string;
}

interface MultiSelectProps {
    options: Option[];
    value: string[];
    onChange: (value: string[]) => void;
    placeholder?: string;
}

const MultiSelect = ({options, value,
  onChange, placeholder}: MultiSelectProps) => {

    const [search, setSearch] = useState("");

    const [open, setOpen] = useState(false);

    const chosenOptions = options.filter((op) => 
      op.title.toLowerCase().includes(search.toLowerCase())
    )

    const toggleOption = (id: string) => {
      if(value.includes(id)) {
        onChange(value.filter((item) => item !== id))
      } else {
        onChange([...value, id])
      }

      setSearch("")
      setOpen(false)
    }

    const removeOption = (id: string) => {
      onChange(value.filter((item) => item !== id))
    }

    const selectedOptions = options.filter((op) => 
      value.includes(op.id)
    )

  return (
    <div className="relative text-gray-900">
      <div className="mb-2 flex flex-wrap gap-2">
       {selectedOptions.map((op) => (
        <span key={op.id}
        className="rounded-full bg-gray-100 px-2 py-1 text-sm">
          {op.title}

          <button
          type="button"
          onClick={() => removeOption(op.id)}
          className="ml-1">
            x
          </button>
        </span>
       ))}
      </div>

      <Input
      value={search}
      onChange={(e) => {setSearch(e.target.value);
        setOpen(true);
      }}
      onFocus={() => setOpen(true)}
      placeholder={placeholder}/>

      <button type="button"
      onClick={() => setOpen(prev => !prev)}>
        {open ? "^" : ""}
      </button>

      {open && (
        <div className="absolute left-0  top-full z-50 text-gray-900
        mt-1 w-full rounded-lg border bg-white shadow-md
        overflow-y-auto max-h-28">
          {chosenOptions.length > 0 ? (
            chosenOptions.map((op) => (
              <button
              key={op.id}
              type="button"
              onClick={() => toggleOption(op.id)}
              className={`w-full px-3 py-1 text-left hover:bg-gray-100 
               ${value.includes(op.id) ? "bg-gray-100" : ""}`}>

                {op.title}

              </button>
            ))
          ) : (
            <p className="px-3 py-2 text-sm text-gray-500">
              No results
            </p>
          )}
        </div>
      )}
    </div>
  )
}

export default MultiSelect