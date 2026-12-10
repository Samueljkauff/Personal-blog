import type { MouseEventHandler } from "react"

interface ButtonProps {
    label: string,
    type: "button" | "submit" | "reset",
    onClick?: MouseEventHandler<HTMLButtonElement>
}

export function Button({ label, type, onClick }: ButtonProps) {
    return (
        <button type={type} onClick={onClick} className="bg-(--accent-border) py-2 px-4 rounded-lg hover:bg-(--accent) hover:cursor-pointer hover:text-(--bg-t)">{label}</button>
    )
}