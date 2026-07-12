import {
  LoaderCircle,
  Search,
  X,
} from 'lucide-react';

export const Button = ({
  children,
  className = '',
  ...props
}) => {
  return (
    <button
      className={`btn-primary ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export const Card = ({
  children,
  className = '',
}) => {
  return (
    <section className={`panel ${className}`}>
      {children}
    </section>
  );
};

export const Loader = () => {
  return (
    <div className="grid place-items-center py-16 text-blue-600">
      <LoaderCircle className="animate-spin" />
    </div>
  );
};

export const Empty = ({
  text = 'No records found',
}) => {
  return (
    <p className="py-12 text-center text-slate-500">
      {text}
    </p>
  );
};

export const ErrorState = ({ error }) => {
  return (
    <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
      {error}
    </p>
  );
};

export const SearchBox = ({
  value,
  onChange,
}) => {
  return (
    <label className="relative block">
      <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />

      <input
        className="pl-9"
        placeholder="Search..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </label>
  );
};

export const Modal = ({
  open,
  onClose,
  title,
  children,
}) => {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/50 p-4">
      <div className="max-h-[90vh] w-full max-w-xl overflow-auto rounded-xl bg-white p-6 shadow-xl">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-lg font-bold">
            {title}
          </h2>

          <button onClick={onClose} type="button">
            <X />
          </button>
        </div>

        {children}
      </div>
    </div>
  );
};

export const Status = ({ value }) => {
  const isSuccess =
    value.includes('AVAILABLE') ||
    value === 'COMPLETED' ||
    value === 'CLOSED';

  const isWarning =
    value.includes('DRAFT') ||
    value.includes('SHOP');

  const color = isSuccess
    ? 'bg-green-100 text-green-700'
    : isWarning
      ? 'bg-orange-100 text-orange-700'
      : 'bg-blue-100 text-blue-700';

  return (
    <span className={`badge ${color}`}>
      {value.replaceAll('_', ' ')}
    </span>
  );
};
