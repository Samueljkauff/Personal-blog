import { Input } from "./Input";
import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from "./Button";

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
        <dialog className="flex flex-col items-center fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 m-0 w-1/2 h-1/2 dialog" open>
            <form onSubmit={handleSubmit} className="w-3/4 h-full flex flex-col justify-between">
                <h1 className="text-center font-bold text-xl">Create a New Post</h1>
                <hr />

                {inputs.map((input) => (
                    <div key={input.name}>
                        {input.type === 'textarea' ? (
                            <div className="h-full">
                                <label>{input.label}</label>
                                <textarea
                                    value={formData[input.name]}
                                    placeholder={input.placeholder}
                                    onChange={(e) =>
                                        handleChange(input.name, e.target.value)
                                    }
                                    className="block w-full border p-1 focus:border-(--accent) resize-none h-32"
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
                <div className="flex justify-between">
                    <Button label="Close" type="button" onClick={onClose}/>
                    <Button label="Post" type="submit" />
                </div>
            </form>
        </dialog>
    );
}

export default Dialog;