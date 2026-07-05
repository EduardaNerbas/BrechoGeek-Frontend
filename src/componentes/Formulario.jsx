
export function InputText({ type, id, name, value, onChange, required }) {
    return (
        <input 
            type={type} id={id} name={name} value={value} onChange={onChange} required={required}
        />
    );
}