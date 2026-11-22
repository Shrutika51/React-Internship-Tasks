
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

function Input({ label, error, id, ...props }: InputProps) {
  const inputId = id || label.toLowerCase().replace(/\s+/g, '-');

  return (
    <div style={{ marginBottom: '15px' }}>
      <label
        htmlFor={inputId}
        style={{ display: 'block', marginBottom: '6px' }}
      >
        {label}
      </label>

      <input
        id={inputId}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
        style={{
          width: '100%',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '5px',
          boxSizing: 'border-box',
        }}
      />

      {error && (
        <p
          id={`${inputId}-error`}
          role="alert"
          style={{ color: 'red', fontSize: '13px' }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Input;