function ActivityCard({ name, description, time }) {
  return (
    <div className="flex items-start gap-3 border-b border-border py-4 last:border-b-0">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
        {name.charAt(0).toUpperCase()}
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-gray-800">
          {name}
        </p>

        <p className="mt-1 text-sm text-gray-600">
          {description}
        </p>

        <p className="mt-1 text-xs text-gray-400">
          {time}
        </p>
      </div>
    </div>
  );
}

export default ActivityCard;