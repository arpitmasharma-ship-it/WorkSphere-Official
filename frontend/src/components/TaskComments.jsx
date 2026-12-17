import { useEffect, useState } from "react";
import { getComments, createComment } from "../../api/commentApi.js";

function TaskComments({ taskId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch comments when component loads
  useEffect(() => {
    const fetchComments = async () => {
      try {
        const response = await getComments(taskId);
        setComments(response.data);
      } catch (error) {
        console.log("Error fetching comments:", error.response?.data || error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchComments();
  }, [taskId]);

  // Add a comment
  const handleAddComment = async (e) => {
    e.preventDefault();

    if (!text.trim()) return;

    try {
      const response = await createComment(taskId, text.trim());

      setComments((prevComments) => [
        ...prevComments,
        response.data,
      ]);

      setText("");
    } catch (error) {
      console.log("Error adding comment:", error.response?.data || error.message);
    }
  };

  return (
    <div className="mt-4 border-t border-border pt-3">
      <h4 className="mb-3 text-sm font-semibold">
        Comments ({comments.length})
      </h4>

      {loading ? (
        <p className="text-xs text-gray-500">Loading comments...</p>
      ) : (
        <div className="mb-3 flex flex-col gap-3">
          {comments.map((comment) => (
            <div key={comment._id} className="rounded-md bg-slate-50 p-3">
              <p className="text-sm font-medium">
                {comment.user?.name || "Unknown User"}
              </p>

              <p className="mt-1 text-sm text-gray-700">
                {comment.text}
              </p>

              <p className="mt-1 text-xs text-gray-400">
                {new Date(comment.createdAt).toLocaleString()}
              </p>
            </div>
          ))}

          {comments.length === 0 && (
            <p className="text-xs text-gray-500">No comments yet.</p>
          )}
        </div>
      )}

      <form onSubmit={handleAddComment} className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write a comment..."
          className="min-w-0 flex-1 rounded-md border border-border px-3 py-2 text-sm"
        />

        <button
          type="submit"
          className="rounded-md bg-primary px-3 py-2 text-sm text-white"
        >
          Send
        </button>
      </form>
    </div>
  );
}

export default TaskComments;