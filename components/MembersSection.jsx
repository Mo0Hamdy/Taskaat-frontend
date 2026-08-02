"use client";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { addMember, removeMember } from "@/lib/features/ProjectSlice";
import { CircularProgress, Alert } from "@mui/material";

export default function MembersSection({ project, isOwner, currentUserId }) {
  const dispatch = useAppDispatch();
  const { isMemberLoading, memberError } = useAppSelector(
    (state) => state.projects,
  );
  const [email, setEmail] = useState("");

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await dispatch(addMember({ projectId: project._id, email })).unwrap();
      setEmail("");
    } catch (err) {}
  };

  const handleRemove = (userId) => {
    const confirmed = window.confirm("Remove this member from the project?");
    if (!confirmed) return;
    dispatch(removeMember({ projectId: project._id, userId }));
  };

  return (
    <div className="bg-card rounded-xl p-4 mb-6">
      <p className="text-xs font-bold text-text-primary uppercase mb-3">
        Members
      </p>
      <div className="flex flex-wrap gap-2 mb-3">
        {project.members.map((member) => (
          <div
            key={member._id}
            className="flex items-center gap-2 text-text-primary rounded-lg capitalize border px-3 py-1 text-sm"
          >
            <span>
              {member.userName}
              {member._id === project.owner._id && (
                <span className="text-xs text-success"> (Owner)</span>
              )}
            </span>
            {isOwner && member._id !== project.owner._id && (
              <button
                onClick={() => handleRemove(member._id)}
                className="text-red-400 hover:text-red-600 w-5 h-5 flex items-center justify-center"
                aria-label="Remove member"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      {isOwner && (
        <form onSubmit={handleAdd} className="flex gap-2">
          <input
            type="email"
            placeholder="Add member by email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-border rounded-md px-3 py-1 text-sm flex-1 placeholder:text-text-secondary outline-0 focus:border-white"
          />
          <button
            type="submit"
            disabled={isMemberLoading}
            className="bg-primary hover:bg-primary-hover text-white cursor-pointer rounded-md px-4 py-1 text-sm disabled:opacity-50"
          >
            {isMemberLoading ? (
              <CircularProgress size={16} sx={{ color: "white" }} />
            ) : (
              "Add"
            )}
          </button>
        </form>
      )}

      {memberError && (
        <Alert severity="error" sx={{ mt: 1 }}>
          {memberError}
        </Alert>
      )}
    </div>
  );
}
