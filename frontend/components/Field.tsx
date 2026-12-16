import type { InputHTMLAttributes } from 'react';

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
    label: string;
}

function Field({ label, id, ...rest }: FieldProps) {
    return (
        <div>
            <label htmlFor={id} className="label mb-1 block">
                {label}
            </label>
            <input id={id} className="field" {...rest} />
        </div>
    );
}

export default Field;
