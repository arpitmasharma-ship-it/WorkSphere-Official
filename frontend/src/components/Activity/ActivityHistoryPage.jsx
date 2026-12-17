import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { getActivities } from "../../../api/activityApi.js";

function ActivityHistoryPage() {
    const { selectedWorkspace } = useOutletContext();

    const [activities, setActivities] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchActivities = async () => {
            if (!selectedWorkspace?._id) return;

            try {
                setLoading(true);
                setError("");

                const response = await getActivities(selectedWorkspace._id);
                setActivities(response.data);
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load activity history"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchActivities();
    }, [selectedWorkspace]);

    if (!selectedWorkspace) {
        return <p className="p-6">Please select a workspace.</p>;
    }

    return (
        <main className="mx-auto w-full max-w-[1440px] p-6">
            <h1 className="text-2xl font-semibold">Activity History</h1>
            <p className="mt-2 text-sm text-gray-500">
                Recent activities in your workspace.
            </p>

            {loading ? (
                <p className="mt-6">Loading activities...</p>
            ) : error ? (
                <p className="mt-6 text-red-500">{error}</p>
            ) : activities.length === 0 ? (
                <p className="mt-6 text-gray-500">No activities found.</p>
            ) : (
                <div className="mt-6 space-y-4">
                    {activities.map((activity) => (
                        <div
                            key={activity._id}
                            className="rounded-lg border border-border bg-white p-4"
                        >
                            <p className="font-medium">
                                {activity.description}
                            </p>

                            <p className="mt-1 text-sm text-gray-500">
                                By: {activity.user?.name || activity.user?.email || "Unknown user"}
                            </p>

                            <p className="mt-1 text-xs text-gray-400">
                                {new Date(activity.createdAt).toLocaleString()}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}

export default ActivityHistoryPage;