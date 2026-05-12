import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";
import {SortableContext, verticalListSortingStrategy} from "@dnd-kit/sortable";
import {Circle,Loader,CheckCircle2} from "lucide-react";

function Column({ title, tasks, allTasks, setTasks, setShowModal, setEditTask, status, setLastTasks}) {

  const { setNodeRef } = useDroppable({
  id: status,
  });

  const statusIcons = {
  todo: (
    <Circle
      size={22}
      className="text-blue-400"
    />
  ),

  inprogress: (
    <Loader
      size={22}
      className="text-yellow-400"
    />
  ),

  done: (
    <CheckCircle2
      size={22}
      className="text-green-400"
    />
  ),
};

  return (

      <div ref={setNodeRef} className="bg-black rounded-xl p-4 shadow min-h-125">

      <div className="flex items-center gap-2 mb-4 border-b border-gray-700 pb-2">

      {statusIcons[status]}

      <h2 className="text-xl font-bold text-white">
      {title}
      </h2>

      </div>

      <SortableContext
      items={tasks}
      strategy={verticalListSortingStrategy}>

      <div className="space-y-4">

         {tasks.length === 0 ? (
          <p className="text-gray-400">
            No Tasks
          </p>
        ) : (
          tasks.map((task) => (
            <TaskCard
            key={task.id}
            task={task}
            tasks={allTasks}
            setTasks={setTasks}
            setShowModal={setShowModal}
            setEditTask={setEditTask}
            setLastTasks={setLastTasks}
            />
          ))
        )}

      </div>
    </SortableContext>
    </div>
  );
}

export default Column;