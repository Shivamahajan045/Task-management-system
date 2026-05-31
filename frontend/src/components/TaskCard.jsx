import { Card, Button, Dropdown } from "react-bootstrap";
import { formatRelativeTime } from "../utils/formatTime";

const STAGES = ["Todo", "In Progress", "Done"];

export default function TaskCard({ task, onEdit, onDelete, onStageChange, busy }) {
  return (
    <Card className={`task-card ${busy ? "busy" : ""}`}>
      <Card.Body>
        <Card.Title className="h6">{task.title}</Card.Title>
        {task.description && (
          <Card.Text className="task-desc">{task.description}</Card.Text>
        )}
        <div className="task-meta">
          <span className="task-meta-dot" />
          Updated {formatRelativeTime(task.updatedAt || task.createdAt)}
        </div>
        <div className="task-actions">
          <Dropdown>
            <Dropdown.Toggle className="move-btn" size="sm" disabled={busy}>
              → Move
            </Dropdown.Toggle>
            <Dropdown.Menu className="dropdown-menu-dark">
              {STAGES.filter((s) => s !== task.stage).map((s) => (
                <Dropdown.Item key={s} onClick={() => onStageChange(task, s)}>
                  {s}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>
          <div className="d-flex gap-1">
            <Button
              className="btn-ghost btn-icon"
              size="sm"
              onClick={() => onEdit(task)}
              disabled={busy}
              title="Edit"
            >
              ✎
            </Button>
            <Button
              className="btn-ghost btn-icon"
              size="sm"
              onClick={() => onDelete(task)}
              disabled={busy}
              title="Delete"
              style={{ color: "var(--danger) !important" }}
            >
              ×
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
