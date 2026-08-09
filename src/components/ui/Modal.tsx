import type { ReactNode } from "react";
import {X} from "lucide-react"

type ModalProps = {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  title?:string;
}

const Modal = ({isOpen, onClose, children, title}: ModalProps) => {

  if(!isOpen) return null

  return (
    <div className="fixed inset-0 flex items-center justify-center
    bg-black/40 z-50">
      <div className="bg-white rounded-xl p-6 w-[80%] md:w-100 shadow-lg"
      onClick={(e) => e.stopPropagation()}>

        <div className="flex items-center justify-between mb-4">
          {title && (
            <h1 className="text-lg font-semibold">
              {title}
            </h1>
          )}

          <button onClick={onClose}
          className="text-gray-500 hover:text-gray-800 text-lg">
            <X />
          </button>
        </div>

        <div>
          {children}
        </div>

      </div>
    </div>
  )
}

export default Modal