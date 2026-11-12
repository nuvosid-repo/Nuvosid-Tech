import SmartLink from "@/components/ui/SmartLink";
import "./LegalContent.scss";

/** Long-form legal copy with a sticky table of contents. */
export default function LegalContent({ updated, sections }) {
  return (
    <section className="legal section">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <nav className="legal__toc" aria-label="On this page">
              <p className="eyebrow">On this page</p>
              <ol>
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <SmartLink href={`#${s.id}`} className="link-underline">
                      {String(i + 1).padStart(2, "0")}. {s.title}
                    </SmartLink>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
          <div className="col-lg-8">
            <div className="legal__body">
              <p className="legal__notice mono">
                Template copy — to be reviewed and approved by NUVOSID TECH&apos;s legal advisor before launch.
              </p>
              <p className="legal__updated mono">Last updated: {updated}</p>
              {sections.map((s, i) => (
                <article key={s.id} id={s.id} className="legal__section">
                  <h2>
                    {String(i + 1).padStart(2, "0")}. {s.title}
                  </h2>
                  {s.body.map((p, j) =>
                    Array.isArray(p) ? (
                      <ul key={j}>
                        {p.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={j}>{p}</p>
                    )
                  )}
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
