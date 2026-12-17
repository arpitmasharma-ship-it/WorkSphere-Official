// We are receiving three values from another component using props.
function StatCard({ title, value, description }) {
  return (
    <div className="rounded-lg border border-border bg-white p-5">
      <p className="text-sm text-[#444655]">
        {title}
      </p>

      <h3 className="mt-2 font-heading text-2xl font-semibold tabular-nums">
        {value}
      </h3>

      <p className="mt-2 text-xs text-[#747686]">
        {description}
      </p>
    </div>
  );
}

export default StatCard;