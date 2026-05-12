import { LayoutDashboard } from "lucide-react";

function Header({ setShowModal, handleUndo }) {
 return (
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">

    {/* Left Section */}
    <div className="flex items-center gap-3">

      <LayoutDashboard
        size={38}
        className="text-blue-500 drop-shadow-lg"
      />

      <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
        Mini Jira Board
      </h1>

    </div>

    {/* Right Section */}
    <div className="flex flex-wrap gap-3">

      <button
        onClick={handleUndo}
        className="bg-gray-700 hover:bg-gray-800 px-5 py-2 rounded-lg text-white font-medium transition duration-300 hover:scale-105"
      >
        Undo
      </button>

      <button
        onClick={() => setShowModal(true)}
        className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg text-white font-medium transition duration-300 hover:scale-105"
      >
        Add Task
      </button>

    </div>

  </div>
);
}

export default Header;