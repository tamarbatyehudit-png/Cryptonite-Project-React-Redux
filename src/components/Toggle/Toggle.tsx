import './Toggle.css';

interface ToggleProps {
    checked: boolean;
    onChange: () => void;
    id: string;
}

export default function Toggle({ checked, onChange, id }: ToggleProps) {
    return (
        <label className="toggle" htmlFor={id}>
            <input
                type="checkbox"
                id={id}
                checked={checked}
                onChange={onChange}
                className="toggle-input"
            />
            <span className="toggle-track">
                <span className="toggle-thumb" />
            </span>
        </label>
    );
}
