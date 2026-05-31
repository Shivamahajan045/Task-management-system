import { useCallback, useEffect, useState } from "react";
import { Container, Button, Alert } from "react-bootstrap";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import KanbanBoard from "../components/KanbanBoard";
import TaskModal from "../components/TaskModal";
import StatsBar from "../components/StatsBar";
import LoadingBoard from "../components/LoadingBoard";
import { formatRelativeTime } from "../utils/formatTime";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [saving, setSaving] = useState(false);
  const [modalError, setModalError] = useState("");
  const [busyId, setBusyId] = useState(null);
  const [lastSync, setLastSync] = useState("");

  const fetchTasks = useCallback(async () => {
    setError("");
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
      setLastSync("just now");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load tasks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const openCreate = () => {
    setEditingTask(null);
    setModalError("");
    setModalOpen(true);
  };

  const openEdit = (task) => {
    setEditingTask(task);
    setModalError("");
    setModalOpen(true);
  };

  const handleSave = async (payload) => {
    setSaving(true);
    setModalError("");
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/${editingTask._id}`, payload);
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      } else {
        const { data } = await api.post("/tasks", payload);
        setTasks((prev) => [data, ...prev]);
      }
      setLastSync("just now");
      setModalOpen(false);
    } catch (err) {
      setModalError(err.response?.data?.message || "Failed to save task");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    setBusyId(task._id);
    try {
      await api.delete(`/tasks/${task._id}`);
      setTasks((prev) => prev.filter((t) => t._id !== task._id));
      setLastSync("just now");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete task");
    } finally {
      setBusyId(null);
    }
  };

  const handleStageChange = async (task, stage) => {
    setBusyId(task._id);
    try {
      const { data } = await api.put(`/tasks/${task._id}`, { stage });
      setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
      setLastSync("just now");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update stage");
    } finally {
      setBusyId(null);
    }
  };

  const syncLabel = lastSync === "just now" ? "just now" : formatRelativeTime(lastSync);

  return (
    <div className="app-shell">
      <div className="app-bg">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
        <div className="grid-overlay" />
      </div>

      <Navbar lastSync={lastSync ? syncLabel : null} />

      <Container className="dashboard-content">
        <div className="dashboard-header d-flex flex-wrap justify-content-between align-items-end gap-3 animate-in">
          <div>
            <h1>Your workspace</h1>
            <p>Drag ideas forward — update stages in one click</p>
          </div>
          <Button className="btn-glow" onClick={openCreate}>
            + New task
          </Button>
        </div>

        {error && (
          <Alert className="alert-glass mb-4" dismissible onClose={() => setError("")}>
            {error}
          </Alert>
        )}

        {!loading && <StatsBar tasks={tasks} />}

        {loading ? (
          <LoadingBoard />
        ) : (
          <KanbanBoard
            tasks={tasks}
            onEdit={openEdit}
            onDelete={handleDelete}
            onStageChange={handleStageChange}
            busyId={busyId}
          />
        )}
      </Container>

      <TaskModal
        show={modalOpen}
        onHide={() => setModalOpen(false)}
        onSave={handleSave}
        task={editingTask}
        saving={saving}
        error={modalError}
      />
    </div>
  );
}
