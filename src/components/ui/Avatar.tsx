import type React from "react"

interface AvatarProps {
    children: React.ReactNode;
}

const Avatar = ({children}: AvatarProps) => {
  return (
    <div className="w-fit h-fit rounded-[50%]">
        {children}
    </div>
  )
}

export default Avatar