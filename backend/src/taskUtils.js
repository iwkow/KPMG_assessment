
const tasks = [
  { id: 1, title: "Fix login bug", status: "completed", priority: "high" },
  { id: 2, title: "Build dashboard", status: "pending", priority: "medium" },
  { id: 3, title: "Update API", status: "completed", priority: "high" },
  { id: 4, title: "Write tests", status: "pending", priority: "low" },
];

export const getCompletedTasks = (list) =>
  // === compares status; = would overwrite the original task status.
  list.filter((t) => t.status === "completed");

export const countPendingTasks = (list) =>
  list.filter((t) => t.status === "pending").length;

export const getHighPriorityTasks = (list) =>
  list.filter((t) => t.priority === "high");

export const sortTasksByTitle = (list) =>
  [...list].sort((a, b) => a.title.localeCompare(b.title));

export const getTaskSummary = (list) => ({
  total: list.length,
  completed: getCompletedTasks(list).length,
  pending: countPendingTasks(list),
});
