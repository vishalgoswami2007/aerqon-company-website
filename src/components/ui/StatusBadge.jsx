function StatusBadge({ children }) {
  return (
    <span className="inline-flex rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs font-medium text-violet-200">
      {children}
    </span>
  );
}

export default StatusBadge;