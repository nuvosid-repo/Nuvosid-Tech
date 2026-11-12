import { cx } from "@/lib/utils";
import FadeIn from "@/components/animations/FadeIn";
import Icon from "@/components/ui/Icon";
import "./ShowcaseRows.scss";

/**
 * Alternating visual / content rows used by the Our Work page.
 * items: [{ id, tone, visual (node), tags (node), title, description,
 *           highlights[], chips[], specs[{label,value}], action (node) }]
 */
export default function ShowcaseRows({ items }) {
  return (
    <div className="showcase">
      {items.map((item, i) => (
        <article key={item.id} id={item.id} className={cx("showcase__row", `is-${item.tone}`, i % 2 === 1 && "is-flipped")}>
          <FadeIn className="showcase__visual surface">{item.visual}</FadeIn>

          <FadeIn className="showcase__content" delay={0.1}>
            {item.tags && <p className="showcase__tags">{item.tags}</p>}
            <h2 className="showcase__title display-sm">{item.title}</h2>
            <p className="showcase__desc lead-c">{item.description}</p>

            {item.highlights?.length > 0 && (
              <ul className="showcase__list">
                {item.highlights.map((h) => (
                  <li key={h}>
                    <Icon name="check" />
                    {h}
                  </li>
                ))}
              </ul>
            )}

            {item.specs?.length > 0 && (
              <dl className="showcase__specs">
                {item.specs.map((s) => (
                  <div key={s.label}>
                    <dt>{s.label}</dt>
                    <dd>{s.value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {item.chips?.length > 0 && (
              <ul className="showcase__chips" aria-label="Technologies">
                {item.chips.map((c) => (
                  <li className="chip" key={c}>
                    {c}
                  </li>
                ))}
              </ul>
            )}

            {item.action && <div className="showcase__action">{item.action}</div>}
          </FadeIn>
        </article>
      ))}
    </div>
  );
}
