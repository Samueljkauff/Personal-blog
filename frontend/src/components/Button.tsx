import type { MouseEventHandler } from "react";
import { Trash2, Pencil } from "lucide-react";

interface ButtonProps {
    label?: string;
    icon?: "delete" | "edit";
    type: "button" | "submit" | "reset";
    onClick?: MouseEventHandler<HTMLButtonElement>;
    className?: string;
}

import { IconTrash, IconPencil } from "@tabler/icons-react";

interface ButtonProps {
    label?: string;
    icon?: "delete" | "edit";
    type: "button" | "submit" | "reset";
    onClick?: MouseEventHandler<HTMLButtonElement>;
    className?: string;
}

const icons = {
    delete: IconTrash,
    edit: IconPencil
};

export function Button({ label, icon, type, onClick, className }: ButtonProps) {
    const Icon = icon ? icons[icon] : null;

    return (
        <button
            type={type}
            onClick={onClick}
            aria-label={label ?? icon}
            className={`hover:cursor-pointer transition-all duration-200 rounded-lg ${
                className ?? "bg-(--accent-border) py-2 px-4 hover:bg-(--accent) hover:text-(--bg-t)"
            }`}
        >
            {Icon ? <Icon size={18} stroke={1.8} /> : label}
        </button>
    );
}