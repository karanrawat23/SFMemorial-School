import { cn } from '../../lib/cn';

export function FieldLabel({ children, htmlFor }) {
  return (
    <label
      htmlFor={htmlFor}
      className="mb-2 block text-sm font-semibold text-slate-600"
    >
      {children}
    </label>
  );
}

export function TextInput({ className = '', ...props }) {
  return (
    <input
      className={cn(
        'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition focus:border-saffron focus:outline-none focus:ring-4 focus:ring-saffron/15',
        className
      )}
      {...props}
    />
  );
}

export function SelectInput({ className = '', children, ...props }) {
  return (
    <select
      className={cn(
        'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition focus:border-saffron focus:outline-none focus:ring-4 focus:ring-saffron/15',
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

export function TextAreaInput({ className = '', ...props }) {
  return (
    <textarea
      className={cn(
        'w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 shadow-sm transition focus:border-saffron focus:outline-none focus:ring-4 focus:ring-saffron/15',
        className
      )}
      {...props}
    />
  );
}

export function FieldHint({ children }) {
  return <p className="mt-2 text-xs text-slate-500">{children}</p>;
}
