import { useEffect, useState } from "react";

function TaskModal({setShowModal, tasks, setTasks, editTask, setEditTask, setLastTasks}) {

  const [title, setTitle] = useState("");
  const [assignee, setAssignee] = useState("");
  const [priority, setPriority] = useState("Low");

  useEffect(() => {

    if (editTask) {
      setTitle(editTask.title);
      setAssignee(editTask.assignee);
      setPriority(editTask.priority);
    }

  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) return;

    if (editTask) {

      const updatedTasks = tasks.map((task) =>
        task.id === editTask.id
          ? {
              ...task,
              title,
              assignee,
              priority,
            }
          : task
      );

      setLastTasks(tasks)
      setTasks(updatedTasks);
      setEditTask(null);

    } else {

      const newTask = {
        id: Date.now(),
        title,
        assignee,
        priority,
        status: "todo",
      };

      setTasks([...tasks, newTask]);
    }

    setShowModal(false);

    setTitle("");
    setAssignee("");
    setPriority("Low");
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white p-6 rounded-xl w-full max-w-md mx-4">

        <h2 className="text-2xl font-bold mb-4">

          {editTask
            ? "Edit Task"
            : "Create Task"}

        </h2>

        <form
          onSubmit={handleSubmit}
          className="space-y-4"
        >

          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) =>
              setTitle(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <input
            type="text"
            placeholder="Assignee"
            value={assignee}
            onChange={(e) =>
              setAssignee(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          />

          <select
            value={priority}
            onChange={(e) =>
              setPriority(e.target.value)
            }
            className="w-full border p-3 rounded-lg"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <div className="flex gap-3">

            <button
              type="submit"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >

              {editTask ? "Update" : "Add"}

            </button>

            <button
              type="button"
              onClick={() => {
                setShowModal(false);
                setEditTask(null);
              }}
              className="bg-gray-300 px-4 py-2 rounded-lg"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default TaskModal;