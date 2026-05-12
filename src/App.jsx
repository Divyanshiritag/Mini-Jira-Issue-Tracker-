import { useEffect, useState } from "react";
import Board from "./components/Board";
import Header from "./components/Header";
import TaskModal from "./components/TaskModal";
import Filters from "./components/Filters";

function App(){

  const [showModal, setShowModal]= useState(false);
  const [editTask, setEditTask] = useState(null);

  const [priorityFilter, setPriorityFilter] = useState("All");

  const [assigneeFilter, setAssigneeFilter] = useState("");
  const [lastTasks, setLastTasks] = useState(null);

  const [tasks, setTasks] = useState(() => {

  const savedTasks =
    localStorage.getItem("tasks");

  return savedTasks
    ? JSON.parse(savedTasks)
    : [
        {
          id: 1,
          title: "Fix Login Page",
          priority: "High",
          assignee: "Divyanshi",
          status: "todo",
        },

        {
          id: 2,
          title: "API Integration",
          priority: "Medium",
          assignee: "Himanshi",
          status: "inprogress",
        },

        {
          id: 3,
          title: "Deploy Website",
          priority: "Low",
          assignee: "Rahul",
          status: "done",
        },
      ];      
  });

      useEffect(() => {

      localStorage.setItem(
      "tasks",
      JSON.stringify(tasks)
      );

      }, [tasks]);

      const filteredTasks = tasks.filter((task) => {

      const priorityMatch =
      priorityFilter === "All" ||
      task.priority === priorityFilter;


      const assigneeMatch =
      task.assignee
      .toLowerCase()
      .includes(
        assigneeFilter.toLowerCase()
      );

      return (
      priorityMatch &&
      assigneeMatch
  );
});

const handleUndo = () => {

      if (lastTasks) {
      setTasks(lastTasks);
       setLastTasks(null);
  }
};

    return(
        <div className="min-h-screen bg-gray-900 p-4 md:p-6">
            <Header setShowModal={setShowModal} handleUndo={handleUndo} />
            <Filters
            priorityFilter={priorityFilter}
            setPriorityFilter={setPriorityFilter}
            assigneeFilter={assigneeFilter}
            setAssigneeFilter={setAssigneeFilter}
            />
                
            <Board
            tasks={filteredTasks}
            setTasks={setTasks}
            setShowModal={setShowModal}
            setEditTask={setEditTask}
            setLastTasks={setLastTasks}
            />
            {showModal && (
            <TaskModal
            setShowModal={setShowModal}
            tasks={tasks}
            setTasks={setTasks}
            editTask={editTask}
            setEditTask={setEditTask}
            setLastTasks={setLastTasks}
            />
           
      )}
        </div>
    )
}

export default App;