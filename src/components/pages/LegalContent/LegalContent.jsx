import { site } from "@/data/site";
import { LEGAL_REVIEWED } from "@/data/legal";
import { mailto } from "@/lib/utils";
import SmartLink from "@/components/ui/SmartLink";
import "./LegalContent.scss";

/**
 * Long-form legal copy with a sticky table of contents.
 * Until the copy is approved (LEGAL_REVIEWED in src/data/legal.js), production builds
 * show a short holding notice and only `next dev` shows the draft.
 */
export default function LegalContent({ updated, sections, title }) {
  const draft = !LEGAL_REVIEWED;
  if (draft && process.env.NODE_ENV === "production") {
    return (
      <section className="legal section">
        <div className="container">
          <div className="legal__body legal__holding">
            <p>
              Our {title} is being finalised and will be published here soon. If you have any questions in the
              meantime, please email us at{" "}
              <a href={mailto(site.contact.email)} className="link-underline">
                {site.contact.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    );
  }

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
              {draft && (
                <p className="legal__notice mono">
                  Draft for review — visible only in development. Production shows a holding notice until this copy
                  is approved (see src/data/legal.js).
                </p>
              )}
              {updated && <p className="legal__updated mono">Last updated: {updated}</p>}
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
