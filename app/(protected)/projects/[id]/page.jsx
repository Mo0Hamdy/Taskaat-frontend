"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchProjectById, deleteProject } from "@/lib/features/ProjectSlice";
import {
  fetchTasks,
  updateTaskStatus,
  deleteTask,
} from "@/lib/features/TaskSlice";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import TaskFormModal from "@/components/TaskFormModal";
import MembersSection from "@/components/MembersSection";
const STATUS_LABELS = {
  todo: "To Do",
  "in-progress": "In Progress",
  done: "Done",
};

export default function ProjectDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [priorityFilter, setPriorityFilter] = useState("");
  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [editingTask, setEditingTask] = useState(null);
  const { currentProject, isLoadingCurrent } = useAppSelector(
    (state) => state.projects,
  );
  const {
    items: tasks,
    isLoading: tasksLoading,
    error: tasksError,
  } = useAppSelector((state) => state.tasks);
  const { user } = useAppSelector((state) => state.user);

  useEffect(() => {
    dispatch(fetchProjectById(id));
    dispatch(fetchTasks(id));
  }, [dispatch, id]);

  if (isLoadingCurrent || !currentProject) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <CircularProgress />
      </div>
    );
  }

  const isOwner = currentProject.owner._id === user._id;

  const filteredTasks = tasks.filter((task) => {
    const matchesPriority = !priorityFilter || task.priority === priorityFilter;
    const matchesAssignee =
      !assigneeFilter || task.assignee?._id === assigneeFilter;
    return matchesPriority && matchesAssignee;
  });

  const handleStatusChange = (taskId, newStatus) => {
    dispatch(updateTaskStatus({ id: taskId, status: newStatus }));
  };
  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this project? This cannot be undone.",
    );
    if (!confirmed) return;

    try {
      await dispatch(deleteProject(id)).unwrap();
      router.push("/projects");
    } catch (err) {
      alert(err || "Failed to delete project");
    }
  };

  const handleDeleteTask = (taskId) => {
    const confirmed = window.confirm("Delete this task?");
    if (!confirmed) return;
    dispatch(deleteTask(taskId));
  };

  return (
    <div className="p-8 max-w-5xl mx-auto bg-surface rounded-xl md:mt-40 mt-10">
      <button
        onClick={() => router.push("/projects")}
        className="text-sm mb-4 cursor-pointer border border-border text-primary hover:text-primary-hover font-semibold rounded-md px-3 py-1"
      >
        ← go back to projects
      </button>

      <div className="mb-6">
        <div className="flex justify-between">
          <h1 className="text-2xl font-semibold text-text-primary">
            {currentProject.title}
          </h1>
          {isOwner && (
            <button
              onClick={handleDelete}
              className="text-sm text-red-500 border hover:text-red-700 font-semibold cursor-pointer border-red-300 rounded-md px-3 py-1 mt-2"
            >
              Delete project
            </button>
          )}
        </div>

        <p className="text-text-secondary mt-1">{currentProject.description}</p>
        <p className="text-xs text-success mt-2">
          {currentProject.members.length} members ·{" "}
          {isOwner ? "You're the owner" : "Memeber"}
        </p>
      </div>
      <MembersSection
        project={currentProject}
        isOwner={isOwner}
        currentUserId={user._id}
      />

      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <div className="flex gap-2">
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border cursor-pointer rounded-md px-3 py-1 text-sm text-text-secondary font-medium bg-background"
          >
            <option className="text-text-secondary" value="">All priorities</option>
            <option className="text-text-secondary" value="low">Low</option>
            <option className="text-text-secondary" value="medium">Medium</option>
            <option className="text-text-secondary" value="high">High</option>
          </select>

          <select
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="border cursor-pointer rounded-md px-3 py-1 text-sm text-text-secondary font-medium bg-background"
          >
            <option value="">All Assignees</option>
            {currentProject.members.map((m) => (
              <option className="text-text-secondary capitalize" key={m._id} value={m._id}>
                {m.userName}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setShowTaskForm(true)}
          className="bg-primary hover:bg-primary-hover cursor-pointer font-semibold text-white rounded-md px-4 py-2 text-sm"
        >
          + New Task
        </button>
      </div>

      {tasksLoading && <CircularProgress size={24} />}
      {tasksError && <Alert severity="error">{tasksError}</Alert>}

      {!tasksLoading && filteredTasks.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-10">
          No tasks match the current filter
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {["todo", "in-progress", "done"].map((statusKey) => (
          <div key={statusKey} className="bg-gray-50 rounded-xl p-3">
            <p className="text-xs font-bold text-gray-500 uppercase mb-3">
              {STATUS_LABELS[statusKey]}
            </p>
            {filteredTasks
              .filter((t) => t.status === statusKey)
              .map((task) => (
                <div
                  key={task._id}
                  className="bg-white border rounded-lg p-3 mb-2"
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-medium text-sm">{task.title}</p>
                    <div className="flex gap-1">
                      <button
                        onClick={() => setEditingTask(task)}
                        className="text-xs text-gray-400 hover:text-blue-500"
                        aria-label="Edit task"
                      >
                        ✎
                      </button>
                      <button
                        onClick={() => handleDeleteTask(task._id)}
                        className="text-xs text-gray-400 hover:text-red-500"
                        aria-label="Delete task"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mb-1">{task.priority}</p>
                  {task.assignee && (
                    <p className="text-xs text-gray-400 mb-2">
                      👤 {task.assignee.userName}
                    </p>
                  )}
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task._id, e.target.value)
                    }
                    className="text-xs border rounded px-2 py-1 w-full"
                  >
                    <option value="todo">To Do</option>
                    <option value="in-progress">In Progress</option>
                    <option value="done">Done</option>
                  </select>
                </div>
              ))}
          </div>
        ))}
      </div>

      {(showTaskForm || editingTask) && (
        <TaskFormModal
          projectId={id}
          members={currentProject.members}
          task={editingTask}
          onClose={() => {
            setShowTaskForm(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}
