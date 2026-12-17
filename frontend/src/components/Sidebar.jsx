import { NavLink } from "react-router-dom";
import { useState } from "react";
import { createWorkspace } from "../../api/workspaceApi.js";

function Sidebar({
  menuOpen,
  onClose,
  workspaces,
  setWorkspaces,
  selectedWorkspace,
  setSelectedWorkspace,
}) {
  const [showForm, setShowForm] = useState(false);
  const [workspaceName, setWorkspaceName] = useState("");
  const [workspaceDescription, setWorkspaceDescription] = useState("");
  const [error, setError] = useState("");

  const handleCreateWorkspace = async (e) => {
    e.preventDefault();

    try {
      setError("");

      const response = await createWorkspace({
        name: workspaceName,
        description: workspaceDescription,
      });

      setWorkspaces((prevWorkspaces) => [
        ...prevWorkspaces,
        response.data.workspace,
      ]);

      setWorkspaceName("");
      setWorkspaceDescription("");
      setShowForm(false);

    } catch (error) {
      setError(
        error.response?.data?.message || "Failed to create workspace"
      );
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[248px] flex-col border-r border-border bg-white transition-transform duration-200 lg:static lg:translate-x-0 ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-14 items-center gap-3 border-b border-border px-5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary font-bold text-white">
            W
          </div>

          <span className="font-heading text-lg font-semibold">
            WorkSphere
          </span>
        </div>

        {/* Workspace List */}
        <div className="border-b border-border p-4">
          <p className="mb-3 px-1 text-xs font-semibold uppercase tracking-wide text-[#747686]">
            Your Workspaces
          </p>

          <button
            onClick={() => setShowForm(!showForm)}
            className="mb-3 w-full rounded-md border border-border px-3 py-2 text-left text-sm font-medium text-primary hover:bg-[#F4F2FF]"
          >
            + Create Workspace
          </button>

          {showForm && (
            <form onSubmit={handleCreateWorkspace} className="space-y-2">
              <input
                type="text"
                placeholder="Workspace name"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                required
                className="w-full rounded-md border border-border px-3 py-2 text-sm outline-none"
              />

              <textarea
                placeholder="Description (optional)"
                value={workspaceDescription}
                onChange={(e) => setWorkspaceDescription(e.target.value)}
                className="w-full rounded-md border border-border px-3 py-2 text-sm outline-none"
                rows={2}
              />

              {error && (
                <p className="text-xs text-red-500">{error}</p>
              )}

              <button
                type="submit"
                className="w-full rounded-md bg-primary px-3 py-2 text-sm font-medium text-white"
              >
                Create
              </button>
            </form>
          )}

          <div className="space-y-1">
            {workspaces.map((workspace) => (
              <button
                key={workspace._id}
                onClick={() => {
                  setSelectedWorkspace(workspace);
                  localStorage.setItem(
                    "selectedWorkspaceId",
                    workspace._id
                  );
                }}
                className={`w-full rounded-md px-3 py-2 text-left text-sm ${
                  selectedWorkspace?._id === workspace._id
                    ? "bg-[#E8EDFF] font-semibold text-primary"
                    : "text-[#444655] hover:bg-[#F4F2FF]"
                }`}
              >
                {workspace.name}
              </button>
            ))}

            {workspaces.length === 0 && (
              <p className="px-3 py-2 text-sm text-gray-400">
                No workspaces yet
              </p>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wide text-[#747686]">
            Workspace
          </p>

          <div className="space-y-1">
            {/* Dashboard */}
            <NavLink
              to="/dashboard"
              end
              onClick={onClose}
              className={({ isActive }) =>
                `block w-full rounded-md px-3 py-2 text-left text-sm ${
                  isActive
                    ? "bg-[#E8EDFF] font-semibold text-primary"
                    : "text-[#444655] hover:bg-[#F4F2FF]"
                }`
              }
            >
              Dashboard
            </NavLink>

            {/* Projects */}
            <NavLink
              to="/dashboard/projects"
              onClick={onClose}
              className={({ isActive }) =>
                `block w-full rounded-md px-3 py-2 text-left text-sm ${
                  isActive
                    ? "bg-[#E8EDFF] font-semibold text-primary"
                    : "text-[#444655] hover:bg-[#F4F2FF]"
                }`
              }
            >
              Projects
            </NavLink>

            {/* My Tasks */}
            <NavLink
              to="/dashboard/tasks"
              onClick={onClose}
              className={({ isActive }) =>
                `block w-full rounded-md px-3 py-2 text-left text-sm ${
                  isActive
                    ? "bg-[#E8EDFF] font-semibold text-primary"
                    : "text-[#444655] hover:bg-[#F4F2FF]"
                }`
              }
            >
              My Tasks
            </NavLink>

            {/* Members */}
            <NavLink
              to="/dashboard/members"
              onClick={onClose}
              className={({ isActive }) =>
                `block w-full rounded-md px-3 py-2 text-left text-sm ${
                  isActive
                    ? "bg-[#E8EDFF] font-semibold text-primary"
                    : "text-[#444655] hover:bg-[#F4F2FF]"
                }`
              }
            >
              Members
            </NavLink>

            {/* Activity History */}
            <NavLink
              to="/dashboard/activity"
              onClick={onClose}
              className={({ isActive }) =>
                `block w-full rounded-md px-3 py-2 text-left text-sm ${
                  isActive
                    ? "bg-[#E8EDFF] font-semibold text-primary"
                    : "text-[#444655] hover:bg-[#F4F2FF]"
                }`
              }
            >
              Activity History
            </NavLink>
          </div>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;