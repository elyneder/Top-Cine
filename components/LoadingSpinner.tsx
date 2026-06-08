interface LoadingSpinnerProps {
  label?: string;
}

export default function LoadingSpinner({
  label = "Carregando...",
}: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-gray-600">
      <div
        aria-hidden="true"
        className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-gray-900"
      />
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
