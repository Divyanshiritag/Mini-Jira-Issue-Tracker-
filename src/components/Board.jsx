import Column from "./Column";
import {DndContext,closestCorners} from "@dnd-kit/core";
import {arrayMove} from "@dnd-kit/sortable";

function Board({tasks,setTasks,setShowModal,setEditTask,setLastTasks}) {

  const handleDragEnd = (event) => {
    setLastTasks(tasks);

  const { active, over } = event;

  if (!over) return;

  const activeTaskId = active.id;
  const overId = over.id;

  // dragged task
  const activeTask = tasks.find(
    (task) =>
      String(task.id) ===
      String(activeTaskId)
  );

  // target task
  const overTask = tasks.find(
    (task) =>
      String(task.id) ===
      String(overId)
  );

  // COLUMN CHANGE
  if (
    overTask &&
    activeTask.status !== overTask.status
  ) {

    const updatedTasks = tasks.map((task) => {

      if (
        String(task.id) ===
        String(activeTaskId)
      ) {
        return {
          ...task,
          status: overTask.status,
        };
      }

      return task;
    });

    setTasks(updatedTasks);

    return;
  }

  // SAME COLUMN REORDER
  if (overTask) {

    const activeIndex = tasks.findIndex(
      (task) =>
        String(task.id) ===
        String(activeTaskId)
    );

    const overIndex = tasks.findIndex(
      (task) =>
        String(task.id) ===
        String(overId)
    );

    setTasks(
      arrayMove(
        tasks,
        activeIndex,
        overIndex
      )
    );

    return;
  }

  // DROP DIRECTLY INTO COLUMN
  const updatedTasks = tasks.map((task) => {

    if (
      String(task.id) ===
      String(activeTaskId)
    ) {

      return {
        ...task,
        status: overId,
      };
    }

    return task;
  });

  setTasks(updatedTasks);
};

  return (
  <DndContext
    collisionDetection={closestCorners}
    onDragEnd={handleDragEnd}
  >

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">

      <Column
        title="Todo"
        status="todo"
        tasks={tasks.filter(
          (task) => task.status === "todo"
        )}
        allTasks={tasks}
        setTasks={setTasks}
        setShowModal={setShowModal}
        setEditTask={setEditTask}
        setLastTasks={setLastTasks}
      />

      <Column
        title="In Progress"
        status="inprogress"
        tasks={tasks.filter(
          (task) => task.status === "inprogress"
        )}
        allTasks={tasks}
        setTasks={setTasks}
        setShowModal={setShowModal}
        setEditTask={setEditTask}
        setLastTasks={setLastTasks}
      />

      <Column
        title="Done"
        status="done"
        tasks={tasks.filter(
          (task) => task.status === "done"
        )}
        allTasks={tasks}
        setTasks={setTasks}
        setShowModal={setShowModal}
        setEditTask={setEditTask}
        setLastTasks={setLastTasks}
      />

    </div>

  </DndContext>
);
}

export default Board;