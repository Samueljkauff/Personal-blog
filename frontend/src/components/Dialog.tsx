import { Input } from "./Input";
import { useState } from 'react';
import type { SubmitEvent } from 'react';

interface InputConfig {
    name: string;
    type: 'text' | 'textarea';
    label: string;
    placeholder: string;
}

interface DialogProps {
    inputs: InputConfig[];
    onSubmit: (data: Record<string, string>) => void;
    onClose: () => void;

}

function Dialog({ inputs, onSubmit, onClose }: DialogProps) {

    const [formData, setFormData] = useState<Record<string, string>>(() =>
        inputs.reduce((acc, field) => ({
            ...acc,
            [field.name]: ''
        }), {})
    );

    const handleChange = (field: string, value: string) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
        }));
    };

    const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <dialog className=" flex flex-col justify-center items-center fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 m-0 w-1/2 h-1/2" open>
            <form onSubmit={handleSubmit} className="w-3/4 h-full">
                <h1>Create a New Post</h1>
                <hr />

                {inputs.map((input) => (
                    <div key={input.name}>
                        {input.type === 'textarea' ? (
                            <div>
                                <label>{input.label}</label>
                                <textarea
                                    value={formData[input.name]}
                                    placeholder={input.placeholder}
                                    onChange={(e) =>
                                        handleChange(input.name, e.target.value)
                                    }
                                />
                            </div>
                        ) : (
                            <Input
                                value={formData[input.name]}
                                placeholder={input.placeholder}
                                type="text"
                                label={input.label}
                                onChange={(e) =>
                                    handleChange(input.name, e.target.value)
                                }
                            />
                        )}
                    </div>
                ))}
                <button type="button" onClick={onClose}>
                    Cancel
                </button>
                <button type="submit">Create Post</button>
            </form>
        </dialog>
    );
}

export default Dialog;