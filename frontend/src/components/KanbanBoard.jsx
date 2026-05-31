import TaskCard from "./TaskCard";

const COLUMNS = [
  { stage: "Todo", className: "todo", empty: "Drop your next big idea here" },
  { stage: "In Progress", className: "in-progress", empty: "Tasks you're actively crushing" },
  { stage: "Done", className: "done", empty: "Victories live here 🎉" },
];

export default function KanbanBoard({
  tasks,
  onEdit,
  onDelete,
  onStageChange,
  busyId,
}) {
  return (
    <div className="kanban-board">
      {COLUMNS.map(({ stage, className, empty }) => {
        const columnTasks = tasks.filter((t) => t.stage === stage);
        return (
          <div key={stage} className="stage-column glass-panel">
            <div className={`stage-header ${className}`}>
              <div className="stage-title-wrap">
                <span className="stage-dot" />
                {stage}
              </div>
              <span className="stage-count">{columnTasks.length}</span>
            </div>
            <div className="stage-body">
              {columnTasks.length === 0 ? (
                <div className="empty-stage">
                  <span className="empty-icon">◇</span>
                  {empty}
                </div>
              ) : (
                columnTasks.map((task, i) => (
                  <div key={task._id} style={{ animationDelay: `${i * 0.05}s` }}>
                    <TaskCard
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onStageChange={onStageChange}
                      busy={busyId === task._id}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
