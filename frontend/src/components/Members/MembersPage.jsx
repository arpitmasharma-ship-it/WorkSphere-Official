
import { useState } from "react";
import { useOutletContext } from "react-router-dom";

import {
    addWorkspaceMember,
    getWorkspaces,
    updateMemberRole,
    removeWorkspaceMember,
} from "../../../api/workspaceApi.js";

function MembersPage() {
    const {
        selectedWorkspace,
        setSelectedWorkspace,
        setWorkspaces,
        currentUser,
    } = useOutletContext();

    const isOwner =
        selectedWorkspace?.owner === currentUser?._id ||
        selectedWorkspace?.owner?._id === currentUser?._id;

    const currentMember = selectedWorkspace?.members?.find(
        (member) =>
            member.user?._id === currentUser?._id ||
            member.user === currentUser?._id
    );

    const isAdmin = currentMember?.role === "Admin";
    const canAddMembers = isOwner || isAdmin;



    const [search, setSearch] = useState("");
    const [showInviteForm, setShowInviteForm] = useState(false);
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("Member");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const members = selectedWorkspace?.members || [];

    const filteredMembers = members.filter((member) => {
        const name = member.user?.name || "";
        const memberEmail = member.user?.email || "";

        return (
            name.toLowerCase().includes(search.toLowerCase()) ||
            memberEmail.toLowerCase().includes(search.toLowerCase())
        );
    });

    async function handleAddMember(e) {
        e.preventDefault();

        if (!selectedWorkspace) return;

        setLoading(true);
        setError("");
        setMessage("");

        try {
            await addWorkspaceMember(selectedWorkspace._id, {
                email: email.trim(),
                role,
            });

            const response = await getWorkspaces();

            setWorkspaces(response.data);

            const updatedWorkspace = response.data.find(
                (workspace) => workspace._id === selectedWorkspace._id
            );

            if (updatedWorkspace) {
                setSelectedWorkspace(updatedWorkspace);
            }
            /* 
            Maan lo:

Purana selectedWorkspace:
{
    _id: "101",
    name: "WorkSphere",
    members: [
        { name: "Rahul" }
    ]
}
    


2. Ab maan lo database mein new member add ho gaya


API se latest data aaya:
{
    _id: "101",
    name: "WorkSphere",
    members: [
        { name: "Rahul" },
        { name: "Arpit" }
    ]
}
    

if (updatedWorkspace) {
    setSelectedWorkspace(updatedWorkspace);
}

Ab hum purane selected workspace object ko replace karke latest workspace object store kar rahe hain.*/


            setEmail("");
            setRole("Member");
            setShowInviteForm(false);
            setMessage("Member added successfully!");
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add member."
            );
        } finally {
            setLoading(false);
        }
    }

    if (!selectedWorkspace) {
        return (
            <div className="p-6">
                Please select a workspace first.
            </div>
        );
    }



    async function handleRoleChange(memberId, newRole) {
        try {
            await updateMemberRole(
                selectedWorkspace._id,
                memberId,
                newRole
            );

            const response = await getWorkspaces();
            setWorkspaces(response.data);

            const updatedWorkspace = response.data.find(
                (workspace) => workspace._id === selectedWorkspace._id
            );

            if (updatedWorkspace) {
                setSelectedWorkspace(updatedWorkspace);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Role update failed");
        }
    }

    async function handleRemoveMember(memberId) {
        if (!window.confirm("Are you sure you want to remove this member?")) {
            return;
        }

        try {
            await removeWorkspaceMember(
                selectedWorkspace._id,
                memberId
            );

            const response = await getWorkspaces();
            setWorkspaces(response.data);

            const updatedWorkspace = response.data.find(
                (workspace) => workspace._id === selectedWorkspace._id
            );

            if (updatedWorkspace) {
                setSelectedWorkspace(updatedWorkspace);
            }
        } catch (error) {
            setError(error.response?.data?.message || "Member removal failed");
        }
    }




    return (
        <div className="min-h-screen bg-background p-6">

            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-semibold">
                        Team Members
                    </h1>

                    <p className="mt-2 text-sm text-[#747686]">
                        Manage members of {selectedWorkspace.name}.
                    </p>
                </div>

                {canAddMembers && (
                    <button
                        onClick={() => {
                            setShowInviteForm(true);
                            setError("");
                            setMessage("");
                        }}
                        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white"
                    >
                        + Invite Member
                    </button>
                )}
            </div>

            {message && (
                <p className="mt-4 text-sm text-green-600">{message}</p>
            )}

            {error && (
                <p className="mt-4 text-sm text-red-600">{error}</p>
            )}

            {showInviteForm && (
                <form
                    onSubmit={handleAddMember}
                    className="mt-6 rounded-xl border border-gray-200 bg-white p-6"
                >
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold">
                            Add New Member
                        </h2>

                        <button
                            type="button"
                            onClick={() => setShowInviteForm(false)}
                            className="text-gray-500 hover:text-gray-900"
                        >
                            ✕
                        </button>
                    </div>

                    <div className="mt-5 space-y-4">
                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Email Address
                            </label>

                            <input
                                type="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter registered user email"
                                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
                            />
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-medium">
                                Select Role
                            </label>

                            <select
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
                            >
                                <option value="Member">Member</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                            {loading ? "Adding..." : "Add Member"}
                        </button>
                    </div>
                </form>
            )}

            <div className="mt-8 overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="border-b border-gray-200 p-6">
                    <h2 className="text-lg font-semibold">
                        All Members ({members.length})
                    </h2>

                    <input
                        type="text"
                        placeholder="Search members..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="mt-4 w-full rounded-lg border border-gray-200 px-4 py-2 text-sm outline-none focus:border-blue-500"
                    />
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 text-sm text-gray-500">
                            <tr>
                                <th className="px-6 py-4 font-medium">Member</th>
                                <th className="px-6 py-4 font-medium">Role</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Actions</th>
                            </tr>
                        </thead>


                        <tbody className="divide-y divide-gray-100 text-sm">
                            {filteredMembers.length > 0 ? (
                                filteredMembers.map((member) => (
                                    <tr key={member.user?._id}>
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-gray-900">
                                                {member.user?.name || "Unknown"}
                                            </div>

                                            <div className="mt-1 text-gray-500">
                                                {member.user?.email || "No email"}
                                            </div>
                                        </td>

                                        <td className="px-6 py-4">
                                            {member.role}
                                        </td>

                                        <td className="px-6 py-4">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                                                Active
                                            </span>
                                        </td>

                                        {/* Actions column */}
                                        <td className="px-6 py-4">
                                            {isOwner && (
                                                <>
                                                    <select
                                                        value={member.role}
                                                        onChange={(e) =>
                                                            handleRoleChange(member.user._id, e.target.value)
                                                        }
                                                        className="rounded border px-2 py-1"
                                                    >
                                                        <option value="Member">Member</option>
                                                        <option value="Admin">Admin</option>
                                                    </select>

                                                    <button
                                                        onClick={() => handleRemoveMember(member.user._id)}
                                                        className="ml-3 text-red-600"
                                                    >
                                                        Remove
                                                    </button>
                                                </>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="px-6 py-10 text-center text-gray-500">
                                        No members found.
                                    </td>
                                </tr>
                            )}
                        </tbody>

                    </table>
                </div>
            </div>
        </div>
    );
}

export default MembersPage;
