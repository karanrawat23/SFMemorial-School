export default function LoadingState({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="text-center">
        <div className="mx-auto mb-4 h-14 w-14 rounded-full border-4 border-saffron/20 border-t-saffron animate-spin" />
        <p className="text-sm font-medium text-slate-500">{label}</p>
      </div>
    </div>
  );
}
