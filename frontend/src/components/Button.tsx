import type { MouseEventHandler } from "react"

interface ButtonProps {
    label: string,
    type: "button" | "submit" | "reset",
    onClick?: MouseEventHandler<HTMLButtonElement>
}

export function Button({ label, type, onClick }: ButtonProps) {
    return (
        <button type={type} onClick={onClick}>{label}</button>
    )
}