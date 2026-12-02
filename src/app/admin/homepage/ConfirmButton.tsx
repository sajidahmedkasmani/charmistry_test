'use client';

export default function ConfirmButton({ action, label, message, className = '' }: {
  action: (formData: FormData) => void | Promise<void>;
  label: string;
  message: string;
  className?: string;
}) {
  return <button type="submit" formAction={action} formNoValidate className={className} onClick={event => {
    if (!window.confirm(message)) event.preventDefault();
  }}>{label}</button>;
}
