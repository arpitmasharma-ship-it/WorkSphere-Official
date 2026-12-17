

import { useState } from "react";
import TaskComments from "./TaskComments";

function TaskCard({
  taskId,
  title,
  project,
  priority,
  dueDate,
  onDelete,
  completed,
  onToggle,
  onSave
}) {


  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(title);


  // new Date() =>  Current date aur current time deta hai.
  // setHours(hours, minutes, seconds, milliseconds) => setHours(0, 0, 0, 0) = > Matlab current date ka time reset karke midnight kar do.
  const isOverdue =
    dueDate !== "No deadline" &&
    new Date(dueDate) < new Date(new Date().setHours(0, 0, 0, 0)) && // => ye duedate and time ko aaaj raat ke 12:00 baja se comapre krata hai .
    !completed;


  return (
    <div className="rounded-lg border border-border bg-white p-4">

    

      {/* Task title */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          <input
            type="checkbox"
            checked={completed}
            onChange={onToggle}
            className="mt-1"
          />

          {/* Edit the Task Main Logic */}
          {isEditing ? (
            <input
              type="text"
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              className="w-full rounded-md border border-border px-2 py-1 text-sm"
            />
          ) : (
            <h4
              className={`text-sm font-semibold ${completed ? "line-through text-[#747686]" : ""
                }`}
            >
              {title}
            </h4>
          )}
        </div>

        {/* Edit and Save Logic for Task Editing  */}
        {isEditing ? (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setIsEditing(false);
              }}
              className="text-sm text-[#747686]"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => {
                if (!editedTitle.trim()) return;

                onSave(editedTitle.trim());
                setIsEditing(false);
              }}
              className="text-sm font-medium text-primary"
            >
              Save
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setEditedTitle(title); // this is imp ki jb mena edit pe click kiya fir kuch change kiya fir bina save kiya sacel kr diya tn fir se edit pe click kiya tho jo phele edit pe chora tha bhi aa rah atha usse solve krna ka liya .
              setIsEditing(true);
            }}
            className="text-sm text-primary"
          >
            Edit
          </button>
        )}

        {/* Delete button */}
        <button
          type="button"
          onClick={onDelete}
          className="text-sm text-[#BA1A1A] hover:text-red-800"
        >
          Delete
        </button>


      </div>

      {/* Project name */}
      <p className="mt-2 text-xs text-[#747686]">
        {project}
      </p>

      {/* Task information */}
      <div className="mt-4 flex items-center justify-between gap-3">
        {/* Priority */}
        <span className="rounded bg-[#FFF4E5] px-2 py-1 text-xs font-medium text-[#B45309]">
          {priority}
        </span>

        {/* Due date */}
        <span className="font-mono text-xs text-[#747686]">
          {dueDate}
        </span>

        {isOverdue && (
          <span className="rounded bg-red-100 px-2 py-1 text-xs font-medium text-[#BA1A1A]">
            Overdue
          </span>
        )}
      </div>
       
        {/* Task Comment  */}
        <TaskComments taskId={taskId} />
    </div>
  );
}

export default TaskCard;
