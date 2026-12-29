import { useState, type ChangeEvent, type HTMLInputTypeAttribute } from 'react'
import { Eye, EyeOff } from 'lucide-react'

interface FormFieldProps {
  id: string
  label: string
  type?: HTMLInputTypeAttribute
  value: string
  onChange: (event: ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
  autoComplete?: string
  error?: string
  minLength?: number
}

export default function FormField({ id, label, type = 'text', value, onChange, placeholder, autoComplete, error, minLength }: FormFieldProps) {
  const [visible, setVisible] = useState(false)
  const password = type === 'password'
  const inputType = password && visible ? 'text' : type
  return (
    <div className="field-wrap">
      <label className="field-label" htmlFor={id}>{label}</label>
      <div className={`input-shell ${error ? 'input-error' : ''}`}>
        <input id={id} name={id} type={inputType} value={value} onChange={onChange} placeholder={placeholder}
          autoComplete={autoComplete} minLength={minLength} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : undefined} />
        {password && <button type="button" className="visibility-button" onClick={() => setVisible(v => !v)} aria-label={visible ? 'Hide password' : 'Show password'}>
          {visible ? <EyeOff size={17} /> : <Eye size={17} />}
        </button>}
      </div>
      {error && <p className="field-error" id={`${id}-error`}>{error}</p>}
    </div>
  )
}
