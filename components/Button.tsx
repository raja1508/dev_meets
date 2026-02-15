import React from "react"

interface ButtonProps {
    children: React.ReactNode
    variant: Variant,
    className: String,
    onClick?: () => void

}

export enum Variant {
    PRIMARY =  "ring ring-gray-700",
    SECONDARY = "bg-[#171717]"
}

const Button = ({children, variant, className, onClick}: ButtonProps) => {
  return (
    <button
    className={`rounded-full cursor-pointer
    ${variant}
    ${className}`}
    onClick={onClick}>
        {children}
    </button>
  )
}

export default Button