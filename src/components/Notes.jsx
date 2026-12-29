const stories = [
  {
    "url": "/writing/agent-swarms/",
    "label": "Minor project · Multi-agent systems",
    "title": "When should one AI agent trust another?"
  },
  {
    "url": "/writing/deployment-agent/",
    "label": "Engineering · Azure Networking",
    "title": "Building a deployment agent at Microsoft"
  },
  {
    "url": "/writing/microsoft-internship/",
    "label": "Career · Internship journey",
    "title": "My path to a Microsoft internship"
  }
];

export default function Notes() {
  return (
    <section id="notes" aria-labelledby="writing-heading">
      <style>{`
        #notes .story-link {display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:clamp(12px,3vw,44px);border-bottom:1px solid #c5a36b99;padding:25px 0;text-decoration:none;color:#f7ecd9}
        #notes .story-link:first-child {border-top:1px solid #c5a36b99}
        #notes .story-link small {display:block;color:#e4b5b8;font:12px/1.6 "Space Mono",monospace;letter-spacing:.06em;text-transform:uppercase}
        #notes .story-name {display:block;font:500 clamp(18px,2vw,25px)/1.35 "DM Sans",sans-serif;margin-bottom:8px}
        #notes .story-arrow {font:28px Georgia,serif;color:#e4b5b8}
        #notes .story-link:is(:hover,:focus-visible) .story-name {color:#e4b5b8;text-decoration:underline;text-underline-offset:5px}
        #notes #writing-heading em {color:#e4b5b8}
      `}</style>
      <h2 id="writing-heading">Selected <em>writing.</em></h2>
      <div>
        {stories.map(({url, label, title}, index) => (
          <a className="story-link" key={url} href={url}>
            <small aria-hidden="true">{String(index + 1).padStart(2, "0")}</small>
            <span>
              <span className="story-name">{title}</span>
              <small>{label}</small>
            </span>
            <span className="story-arrow" aria-hidden="true">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}
