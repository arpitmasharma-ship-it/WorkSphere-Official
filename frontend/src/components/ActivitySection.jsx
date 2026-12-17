import { useOutletContext } from "react-router-dom";
import SectionHeading from "./SectionHeading";
import ActivityList from "./ActivityList";

function ActivitySection() {
  const { activities } = useOutletContext();

  return (
    <section className="mt-10">
      <SectionHeading
        title="Recent activity"
        description="Recent updates from your workspace."
      />

      <div className="mt-5 rounded-lg border border-border bg-white px-4">
        <ActivityList activities={activities} />
      </div>
    </section>
  );
}

export default ActivitySection;