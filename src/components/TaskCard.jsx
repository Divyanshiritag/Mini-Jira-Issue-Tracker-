import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {Pencil,Trash2,} from "lucide-react";

function TaskCard({task,tasks,setTasks,setShowModal,setEditTask,setLastTasks}) {

  const {attributes,listeners,setNodeRef,transform,transition} = useSortable({id: task.id});
  const style = {
  transform: CSS.Transform.toString(transform),
  transition: transition || "transform 250ms ease",
};

  const priorityColors = {
    High: "bg-red-200 text-red-700",
    Medium: "bg-yellow-200 text-yellow-700",
    Low: "bg-green-200 text-green-700",
  };

  const handleDelete = () => {
  setLastTasks(tasks);
    const updatedTasks = tasks.filter(
      (t) => t.id !== task.id
    );

    setTasks(updatedTasks);
  };

  const handleEdit = () => {
    setEditTask(task);
    setShowModal(true);
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}
    className="bg-gray-800 rounded-lg wrap-break-word p-4 shadow-sm hover:shadow-lg hover:-translate-y-1 hover:scale-[1.02] transition duration-300 cursor-grab active:cursor-grabbing">

    <div {...listeners} className="cursor-grab active:cursor-grabbing bg-gray-700 text-gray-300 px-3 py-1 rounded mb-3 inline-block">
    Drag Task
    </div>

      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">

        <h3 className="text-lg font-semibold text-white">
          {task.title}
        </h3>

        <div className="flex flex-wrap gap-3">

          <button
          onClick={handleEdit}
          className="text-blue-400 hover:text-blue-600 hover:scale-110 duration-200 transition"
          >
          <Pencil size={18} />
          </button>

          <button
          onClick={handleDelete}
          className="text-red-400 hover:text-red-600 hover:scale-110 duration-200 transition"
          >
          <Trash2 size={18} />
          </button>

        </div>

      </div>

      <p className="text-sm text-gray-300 mt-2">
        Assignee: {task.assignee}
      </p>

      <span
        className={`inline-block mt-3 px-3 py-1 rounded-full text-sm ${priorityColors[task.priority]}`}
      >
        {task.priority}
      </span>

    </div>
  );
}

export default TaskCard;