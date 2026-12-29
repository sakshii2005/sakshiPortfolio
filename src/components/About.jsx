export default function About() {
  return (
    <section id="about" className="cream">
      <small className="eye">
        01 / A little introduction
      </small>

      <span className="spark" aria-hidden="true">
        ✧ ✦
      </span>

      <h2>
        About <em className="swash">me.</em>
      </h2>

      <div className="split" style={{ alignItems: "start" }}>
        <div style={{ maxWidth: "46ch" }}>
          <p>
            I’m Sakshi, a Computer Science &amp; AI student at
            IGDTUW, Delhi (CGPA 9.54/10). I have a soft spot
            for building useful things.
          </p>

          <p>
            I’m particularly drawn to AI, information retrieval
            and distributed systems.
          </p>

          <p>
            I’ve also mentored 80+ students in DSA and volunteered
            as a maths and science teacher.
          </p>
        </div>

        <div className="sticky tape note">
          <p className="now">Currently…</p>

          <dl>
            <dt>Building</dt>
            <dd>AI applications</dd>

            <dt>Learning</dt>
            <dd>Distributed systems</dd>
          </dl>

          <span className="heart" aria-hidden="true">
            ♡
          </span>
        </div>
      </div>

      <h2 style={{ marginTop: "44px" }}>
        Where I’ve <em>worked.</em>
      </h2>

      <details className="job">
        <summary>
          <img
            className="lg"
            src="images/img02.png"
            alt="Microsoft logo"
          />

          <span>
            <b>Microsoft</b>
            <br />
            Software Engineering Intern
          </span>

          <span className="tag">
            May – July 2026
          </span>
        </summary>

        <p>
          Azure Networking team. Built an AI deployment agent
          and custom tools to automate deployment tasks, using
          Azure AI Foundry, after comparing three agent
          architectures.
        </p>
      </details>

      <details className="job">
        <summary>
          <img
            className="lg round"
            src="images/img03.png"
            alt="DRDO logo"
          />

          <span>
            <b>DRDO</b>
            <br />
            Machine Learning Research Intern
          </span>

          <span className="tag">
            June – August 2025
          </span>
        </summary>

        <p>
          Scientific Analysis Group. Researched security threats
          to quantum communication systems and wrote technical
          reports with mitigation recommendations.
        </p>
      </details>
    </section>
  );
}
