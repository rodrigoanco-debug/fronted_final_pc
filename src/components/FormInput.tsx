interface FormInputProps {
  label: string
  name: string
  value: string
  type?: string
  placeholder?: string
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}

function FormInput({
  label,
  name,
  value,
  type = 'text',
  placeholder,
  onChange,
}: FormInputProps) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-700">
      {label}
      <input
        name={name}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
        className="rounded border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none focus:border-blue-500"
      />
    </label>
  )
}

export default FormInput
