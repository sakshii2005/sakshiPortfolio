export default function Work() {
  return (
    <section id="work">
      <h2>
        Things I’ve <em>built.</em>
      </h2>

      <div className="grid">

        {/* Project 01 - EduVault */}

        <details className="proj">
          <summary>
            <div
              className="cover"
              style={{ background: "#e8dcc5" }}
            >
              <small>Vol. 01</small>

              <svg viewBox="0 0 120 95" aria-hidden="true">
                <path d="M20 25q20-10 40 0q20-10 40 0v45q-20-10-40 0q-20-10-40 0zM60 25v45" />
              </svg>

              <small>Web platform</small>
            </div>

            <h3>EduVault</h3>

            <p>Making academic resources more accessible.</p>

            <p className="tag">
              HTML · CSS · JavaScript
            </p>
          </summary>

          <div>
            <img
              src="images/img04.jpg"
              alt="EduVault branch selection page"
              style={{
                width: "100%",
                marginBottom: "14px"
              }}
            />

            <p>
              <a
                href="https://eduvaultforstudents.netlify.app/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit EduVault
              </a>
            </p>

            <p>
              I started building EduVault in my second semester
              to make academic resources easier to find. The
              platform provides syllabus-aligned notes organised
              by subject and semester for students across four
              engineering colleges in Hyderabad.
            </p>

            <p>
              It brings together 50+ resources across 40+
              technical subjects. Building it taught me how to
              organise information around students’ needs and
              improve a product through user feedback.
            </p>

            <img
              src="images/img05.jpg"
              alt="EduVault semester resources page"
              style={{
                width: "100%",
                marginBottom: "14px"
              }}
            />
          </div>
        </details>

        {/* Project 02 - CliniqAI */}

        <details className="proj">
          <summary>
            <div
              className="cover"
              style={{ background: "#c9d3c6" }}
            >
              <small>Vol. 02</small>

              <svg viewBox="0 0 120 95" aria-hidden="true">
                <path d="M60 15a12 32 0 1 0 .1 0M28 47a32 12 30 1 0 64 0a32 12 30 1 0-64 0M57 47h6" />
              </svg>

              <small>AI &amp; retrieval</small>
            </div>

            <h3>CliniqAI</h3>

            <p>
              Answers to biomedical questions, with references.
            </p>

            <p className="tag">
              RAG · React · FastAPI · LLMs
            </p>
          </summary>

          <div>
            <p>
              It retrieves papers from PubMed and Europe PMC,
              ranks them and passes the top three to a language
              model, which returns cited answers with confidence
              scores.
            </p>

            <p>
              Provider fallback and a 12-hour cache support
              availability. I learned that staying available and
              showing an answer is supported by evidence are
              separate challenges.
            </p>
          </div>
        </details>

        {/* Project 03 - AI Resume Analyzer */}

        <details className="proj">
          <summary>
            <div
              className="cover"
              style={{ background: "#E4B5B8" }}
            >
              <small>Vol. 03</small>

              <svg viewBox="0 0 120 95" aria-hidden="true">
                <path d="M35 15h40v60H35zM43 30h24M43 40h24M43 50h12M74 56a11 11 0 1 0 .1 0M82 74l10 10" />
              </svg>

              <small>Natural language</small>
            </div>

            <h3>AI Resume Analyzer</h3>

            <p>Résumé feedback using NLP.</p>

            <p className="tag">
              React · Tailwind · FastAPI · Hugging Face
            </p>
          </summary>

          <div>
            <p>
              A full-stack platform that has analysed 100+
              résumés, with sentiment detection, keyword
              extraction, tone analysis and an ATS score from
              0 to 100, shown in real time.
            </p>
          </div>
        </details>

        {/* Project 04 - Pebble */}

        <details className="proj">
          <summary>
            <div
              className="cover"
              style={{ background: "#C9D6DB" }}
            >
              <small>Vol. 04</small>

              <svg viewBox="0 0 120 95" aria-hidden="true">
                <path d="M22 69C22 51 97 46 98 69C98 86 22 86 22 69ZM34 46C31 31 84 25 86 43C88 58 37 62 34 46ZM47 25C45 12 73 7 75 21C77 34 48 37 47 25Z" />
              </svg>

              <small>Productivity</small>
            </div>

            <h3>Pebble</h3>

            <p>
              A personal workspace for notes, tasks and
              focused study.
            </p>

            <p className="tag">
              Next.js · TypeScript · Tiptap · SQLite
            </p>
          </summary>

          <div>
            <p>
              I built Pebble to keep my study notes and
              deadlines together. Each space has its own notes
              and tasks, while the calendar brings due dates
              into one view.
            </p>

            <p>
              A focus timer keeps running through page
              refreshes, so I can pick up where I left off.
            </p>
          </div>
        </details>

        {/* Project 05 - Lunelle */}

        <details className="proj">
          <summary>
            <div
              className="cover"
              style={{ background: "#DDD2E6" }}
            >
              <small>Vol. 05</small>

              <svg viewBox="0 0 120 95" aria-hidden="true">
                <path d="M65 15A32 32 0 1 0 93 59A34 34 0 0 1 65 15ZM83 16Q84 29 96 30Q84 31 83 44Q82 31 70 30Q82 29 83 16ZM48 45v14M41 52h14" />
              </svg>

              <small>Guided journaling</small>
            </div>

            <h3>Lunelle</h3>

            <p>
              A daily journal for gratitude, mood and
              manifestation.
            </p>

            <p className="tag">
              Next.js · TypeScript · Firebase · SQLite
            </p>
          </summary>

          <div>
            <p>
              I designed Lunelle around a simple question.
              What’s one step I can take today towards
              something I want?
            </p>

            <p>
              Six guided exercises help users put their goals
              into words. They can revisit a day through the
              calendar or search for a thought they remember
              writing down.
            </p>
          </div>
        </details>

      </div>
    </section>
  );
}
