import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function TaskDetail() {
  const { id } = useParams();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const res = await fetch(
          `https://jsonplaceholder.typicode.com/todos/${id}`
        );
        const data = await res.json();
        setTask(data);
      } catch (error) {
        console.error("Error fetching task:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTask();
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading task...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 text-center">
      <h1 className="text-3xl font-bold mb-6">Task Detail</h1>

      <div className="bg-white shadow-lg rounded-2xl p-6">
        <h2 className="text-xl font-semibold mb-4">{task.title}</h2>

        <p className="mb-4">
          Status:{" "}
          <span className="font-bold">
            {task.completed ? "Completed ✅" : "Pending ❌"}
          </span>
        </p>

        <Link
          to="/tasks"
          className="inline-block bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
        >
          ← Back to Tasks
        </Link>
      </div>
    </div>
  );
}

export default TaskDetail;