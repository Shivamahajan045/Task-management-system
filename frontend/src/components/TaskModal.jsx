import { useEffect, useState } from "react";
import { Modal, Form, Button, Alert } from "react-bootstrap";

const STAGES = ["Todo", "In Progress", "Done"];

export default function TaskModal({ show, onHide, onSave, task, saving, error }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [stage, setStage] = useState("Todo");

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
      setStage(task.stage);
    } else {
      setTitle("");
      setDescription("");
      setStage("Todo");
    }
  }, [task, show]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({ title, description, stage });
  };

  return (
    <Modal show={show} onHide={onHide} centered className="modal-dark">
      <Modal.Header closeButton>
        <Modal.Title>{task ? "Edit task" : "Create new task"}</Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmit}>
        <Modal.Body>
          {error && <Alert className="alert-glass">{error}</Alert>}
          <Form.Group className="mb-3">
            <Form.Label>Title</Form.Label>
            <Form.Control
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What needs to get done?"
              required
              maxLength={120}
              disabled={saving}
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add details, links, or notes…"
              disabled={saving}
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Stage</Form.Label>
            <Form.Select
              value={stage}
              onChange={(e) => setStage(e.target.value)}
              disabled={saving}
            >
              {STAGES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Modal.Body>
        <Modal.Footer>
          <Button className="btn-ghost" onClick={onHide} disabled={saving}>
            Cancel
          </Button>
          <Button type="submit" className="btn-glow" disabled={saving}>
            {saving ? "Saving…" : task ? "Save changes" : "Create task"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );
}
