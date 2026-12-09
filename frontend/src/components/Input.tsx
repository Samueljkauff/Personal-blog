
import type { ChangeEventHandler } from "react";

interface InputProps {
    value: string,
    label: string,
    placeholder: string,
    type: "textarea" | "text" | "password",
    onChange: ChangeEventHandler<HTMLInputElement>;
}

export function Input({ value, label, placeholder, type, onChange }: InputProps) {
    return (
        <div>
            <label>{label}</label>
            <input type={type} value={value} placeholder={placeholder} onChange={onChange} />
        </div>
    );
}