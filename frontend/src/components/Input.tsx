
import type { ChangeEventHandler } from "react";

interface InputProps {
    value: string,
    label: string,
    placeholder: string,
    type: "textarea" | "text" | "password",
    onChange: ChangeEventHandler<HTMLInputElement>,
    className?: string,
}

export function Input({ value, label, placeholder, type, onChange }: InputProps) {
    return (
        <div className="flex flex-col text-var(--text) w-full">
            <label className="text-sm">{label}</label>
            <input type={type} value={value} placeholder={placeholder} onChange={onChange} className="border-b w-full p-1 focus:border-(--accent) focus:outline-none" />
        </div>
    );
}