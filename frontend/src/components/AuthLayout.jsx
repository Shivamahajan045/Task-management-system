import "./AuthLayout.css";

const FEATURES = [
  {
    icon: "⚡",
    title: "Live sync",
    desc: "Board updates the moment you act",
  },
  {
    icon: "◫",
    title: "3 stages",
    desc: "Todo → In Progress → Done",
  },
  {
    icon: "🔒",
    title: "Secure",
    desc: "JWT auth & encrypted passwords",
  },
];

const PREVIEW = {
  todo: ["Plan sprint goals", "Review designs"],
  active: ["Build dashboard UI"],
  done: ["Setup database"],
};

function AuthBackground() {
  return (
    <div className="auth-bg" aria-hidden="true">
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <div className="auth-grid" />
      <div className="auth-noise" />
      <div className="auth-particles">
        {[...Array(6)].map((_, i) => (
          <span key={i} className="auth-particle" />
        ))}
      </div>
    </div>
  );
}

function AuthPreview() {
  return (
    <div className="auth-preview">
      <div className="auth-preview-label">Live workspace preview</div>
      <div className="auth-preview-cols">
        <div className="auth-preview-col todo">
          <div className="auth-preview-col-head">To Do</div>
          {PREVIEW.todo.map((t) => (
            <div key={t} className="auth-preview-task">
              {t}
            </div>
          ))}
        </div>
        <div className="auth-preview-col active">
          <div className="auth-preview-col-head">In Progress</div>
          {PREVIEW.active.map((t) => (
            <div key={t} className="auth-preview-task">
              {t}
            </div>
          ))}
        </div>
        <div className="auth-preview-col done">
          <div className="auth-preview-col-head">Done</div>
          {PREVIEW.done.map((t) => (
            <div key={t} className="auth-preview-task done-task">
              {t}
            </div>
          ))}
        </div>
      </div>
      <div className="auth-stats">
        <div className="auth-stat">
          <strong>3</strong>
          <span>Stages</span>
        </div>
        <div className="auth-stat">
          <strong>∞</strong>
          <span>Tasks</span>
        </div>
        <div className="auth-stat">
          <strong>24/7</strong>
          <span>Access</span>
        </div>
      </div>
    </div>
  );
}

function AuthBrand() {
  return (
    <div className="auth-brand d-none d-lg-flex">
      <div className="auth-logo-row">
        <div className="auth-logo-mark" aria-hidden="true">
          ⚡
        </div>
        <span className="auth-logo-text">FlowBoard</span>
      </div>

      <div className="auth-tagline">
        <span className="auth-tagline-dot" />
        Real-time task workspace
      </div>

      <h1>
        Organize work that <span>moves forward</span>
      </h1>
      <p className="auth-brand-desc">
        A beautiful Kanban board for teams and solo builders. Create tasks, track
        progress, and ship faster — all in one focused workspace.
      </p>

      <div className="auth-features">
        {FEATURES.map((f) => (
          <div key={f.title} className="auth-feature-card">
            <span className="auth-feature-icon">{f.icon}</span>
            <p className="auth-feature-title">{f.title}</p>
            <p className="auth-feature-desc">{f.desc}</p>
          </div>
        ))}
      </div>

      <AuthPreview />
    </div>
  );
}

export default function AuthLayout({ children, title, subtitle, badge = "Secure" }) {
  return (
    <div className="auth-page">
      <AuthBackground />

      <div className="auth-container">
        <AuthBrand />

        <div className="auth-panel-wrap">
          <div className="auth-panel-glow">
            <div className="auth-panel">
              <div className="auth-panel-top d-lg-none">
                <div className="auth-panel-mobile-brand">
                  <div className="auth-logo-mark">⚡</div>
                  <span>FlowBoard</span>
                </div>
                <span className="auth-panel-badge">{badge}</span>
              </div>

              <div className="auth-panel-top d-none d-lg-flex">
                <div />
                <span className="auth-panel-badge">{badge}</span>
              </div>

              <h2>{title}</h2>
              <p className="auth-subtitle">{subtitle}</p>
              <div className="auth-divider" />
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
