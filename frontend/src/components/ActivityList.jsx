import ActivityCard from "./ActivityCard";

function ActivityList({ activities = [] }) {
  if (activities.length === 0) {
    return (
      <p className="py-4 text-sm text-gray-500">
        No recent activity.
      </p>
    );
  }

  return (
    <div className="mt-5">
      {activities.slice(0, 4).map((activity) => (
        <ActivityCard
          key={activity._id}
          name={
            activity.user?.name ||
            activity.user?.email ||
            "Unknown user"
          }
          description={activity.description}
          time={new Date(activity.createdAt).toLocaleString()}
        />
      ))}
    </div>
  );
}

export default ActivityList;