// Selection summary + bulk actions shown above ledger tables.
export default function BulkActionBar({ count, total, noun = 'record', onSelectAll, onClear, onDelete }) {
  if (!count) {
    return (
      <div className="flex items-center justify-end mb-2">
        <button
          type="button"
          onClick={onSelectAll}
          className="btn-ghost"
          title="Select every row that matches the current filters"
        >
          <i className="fa-solid fa-check-double" />
          <span>Select all ({total})</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 mb-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2">
      <span className="text-xs font-semibold text-emerald-800">
        <i className="fa-solid fa-square-check mr-1.5" />
        {count} {noun}
        {count === 1 ? '' : 's'} selected
      </span>
      <div className="flex items-center gap-2">
        <button type="button" onClick={onSelectAll} className="btn-ghost" title="Select every row that matches the current filters">
          <i className="fa-solid fa-check-double" />
          <span>All ({total})</span>
        </button>
        <button type="button" onClick={onClear} className="btn-ghost">
          <i className="fa-solid fa-xmark" />
          <span>Clear</span>
        </button>
        <button
          type="button"
          onClick={onDelete}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-600 transition hover:bg-rose-100"
        >
          <i className="fa-solid fa-trash-can" />
          <span>Delete selected</span>
        </button>
      </div>
    </div>
  );
}
