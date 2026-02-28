import { Link } from "react-router-dom";

function TaskCard({ task }) {
  return (
    <div
      className={`p-4 rounded-2xl shadow-md border ${
        task.completed
          ? "bg-green-100 border-green-400"
          : "bg-red-100 border-red-400"
      }`}
    >
      <h3 className="text-lg font-semibold mb-2">{task.title}</h3>

      <p className="mb-3">
        Status:{" "}
        <span className="font-bold">
          {task.completed ? "Completed ✅" : "Pending ❌"}
        </span>
      </p>

      <Link
        to={`/tasks/${task.id}`}
        className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        View Details
      </Link>
    </div>
  );
}

export default TaskCard;