function Filters({priorityFilter,setPriorityFilter,assigneeFilter,setAssigneeFilter}) {

  return (
    <div className="flex flex-col md:flex-row gap-4 mb-6">

      <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}
      className="border p-2 rounded-lg w-full md:w-auto">

        <option value="All">
          All Priorities
        </option>

        <option value="High">
          High
        </option>

        <option value="Medium">
          Medium
        </option>

        <option value="Low">
          Low
        </option>

      </select>

      <input
        type="text"
        placeholder="Filter by assignee"
        value={assigneeFilter}
        onChange={(e) =>
          setAssigneeFilter(e.target.value)
        }
        className="border p-2 rounded-lg"
      />

    </div>
  );
}

export default Filters;