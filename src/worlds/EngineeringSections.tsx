import { SectionHead } from './chrome';
import { Reveal } from './Reveal';
import { STACK_LAYERS, EVALS, GUARDRAILS, METHODS } from '@/data/engineering';

const ACCENT = 'var(--accent)';
const LINE = '1px solid var(--line)';
const SECTION = 'px-6 md:px-12 py-24 max-w-7xl mx-auto w-full';

/** Swiss spec sheet: one ruled row per layer, label left, tools right. */
export function ToolchainSection() {
  return (
    <section id="toolchain" aria-labelledby="toolchain-title" className={SECTION}>
      <SectionHead id="toolchain-title" kicker="Toolchain" title="What I build with." lead="The tools I use in production and in the open-source repos, grouped by layer." />
      <dl style={{ borderBottom: LINE }}>
        {STACK_LAYERS.map((s, i) => (
          <Reveal key={s.layer} delay={i * 40} className="grid grid-cols-1 md:grid-cols-[minmax(0,15rem)_1fr] gap-2 md:gap-8 py-5 border-t border-[var(--line)]">
            <dt className="font-mono text-[11px] uppercase tracking-[0.2em] pt-1" style={{ color: ACCENT }}>{s.layer}</dt>
            <dd className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--fg)' }}>
              {s.tools.map((t, j) => (
                <span key={t}>
                  {t}
                  {j < s.tools.length - 1 && <span aria-hidden="true" style={{ color: 'var(--muted)' }}> · </span>}
                </span>
              ))}
            </dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}

/** Results ledger: a real table, because this is tabular evidence. */
export function EvalsSection() {
  return (
    <section id="evals" aria-labelledby="evals-title" className={SECTION}>
      <SectionHead id="evals-title" kicker="Evaluation" title="Measured, not claimed." lead="Each system has a fixed test set and a published result. The platform suites run as a gate before any demo or merge." />
      <Reveal>
        <div className="overflow-x-auto rounded-2xl" style={{ border: LINE, background: 'var(--surface)' }}>
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Evaluation suites, what they check, the test set and the measured result</caption>
            <thead>
              <tr className="font-mono text-[10px] uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                <th scope="col" className="px-5 py-4 font-normal">Suite</th>
                <th scope="col" className="px-5 py-4 font-normal">What it checks</th>
                <th scope="col" className="px-5 py-4 font-normal">Test set</th>
                <th scope="col" className="px-5 py-4 font-normal text-right">Result</th>
              </tr>
            </thead>
            <tbody>
              {EVALS.map((e) => (
                <tr key={e.suite} style={{ borderTop: LINE }}>
                  <th scope="row" className="px-5 py-4 font-semibold align-top" style={{ color: 'var(--fg)' }}>
                    {e.href ? <a href={e.href} target="_blank" rel="noreferrer" className="hover-target underline decoration-1 underline-offset-4" style={{ textDecorationColor: 'var(--line)' }}>{e.suite}</a> : e.suite}
                  </th>
                  <td className="px-5 py-4 align-top" style={{ color: 'var(--muted)' }}>{e.checks}</td>
                  <td className="px-5 py-4 align-top font-mono text-[11px]" style={{ color: 'var(--muted)' }}>{e.set}</td>
                  <td className="px-5 py-4 align-top text-right whitespace-nowrap">
                    <span className="block font-serif text-3xl leading-none" style={{ color: ACCENT }}>{e.result}</span>
                    <span className="block mt-1 text-[11px] whitespace-normal" style={{ color: 'var(--muted)' }}>{e.detail}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
      <Reveal delay={80}>
        <p className="mt-5 text-sm max-w-3xl" style={{ color: 'var(--muted)' }}>
          Platform figures are the first baseline (8 Dec 2026), with nothing tuned. The platform gold set was written from note titles and has no second labeller, so I treat recall as a regression signal rather than an absolute score.
        </p>
      </Reveal>
    </section>
  );
}

/** Control register: numbered controls with how they are enforced and the evidence. */
export function GuardrailsSection() {
  return (
    <section id="guardrails" aria-labelledby="guardrails-title" className={SECTION}>
      <SectionHead id="guardrails-title" kicker="Guardrails" title="Safety lives in code." lead="Prompts can be talked round. These controls cannot: each one is enforced by code and backed by a test or a measured run." />
      <ol style={{ borderBottom: LINE }}>
        {GUARDRAILS.map((g, i) => (
          <Reveal as="li" key={g.control} delay={i * 40} className="grid grid-cols-[2.5rem_1fr] md:grid-cols-[3rem_minmax(0,16rem)_1fr_minmax(0,14rem)] gap-x-6 gap-y-2 py-6 border-t border-[var(--line)]">
            <span className="font-mono text-[11px] pt-1.5" style={{ color: 'var(--muted)' }} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="font-serif text-xl leading-snug" style={{ color: 'var(--fg)' }}>{g.control}</h3>
            <p className="col-start-2 md:col-start-auto text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{g.how}</p>
            <p className="col-start-2 md:col-start-auto font-mono text-[11px] uppercase tracking-wider md:text-right pt-1" style={{ color: ACCENT }}>{g.evidence}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}

/** Editorial method list: large ordinal, short title, one honest sentence. */
export function MethodsSection() {
  return (
    <section id="methods" aria-labelledby="methods-title" className={SECTION}>
      <SectionHead id="methods-title" kicker="Methods" title="How I work." lead="The habits behind the numbers above." />
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
        {METHODS.map((m, i) => (
          <Reveal as="li" key={m.title} delay={(i % 2) * 60} className="flex gap-6 py-7">
            <span className="font-serif italic text-5xl leading-none w-14 shrink-0" style={{ color: ACCENT }} aria-hidden="true">{i + 1}</span>
            <div style={{ borderTop: LINE }} className="pt-4 flex-1">
              <h3 className="font-sans font-semibold text-lg mb-2" style={{ color: 'var(--fg)' }}>{m.title}</h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>{m.body}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
