import { AXIS_ORDER, AXES_META } from '../data/axes';
import type { ReportResult } from '../types/personality';

interface PrintReportProps {
  report: ReportResult;
  completedSteps: string[];
  reflections: Record<string, string>;
}

/**
 * Raport optimizat strict pentru tipărire A4 / salvare PDF (`@media print`).
 * Întotdeauna pe fundal alb curat, indiferent de tema activă în aplicație.
 */
export function PrintReport({
  report,
  completedSteps,
  reflections,
}: PrintReportProps) {
  const { archetype, secondaryArchetype, light, shadow, moderate } = report;
  const dateLabel = new Date().toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const sections = [
    {
      title: '1. Aspecte pozitive (Lumini)',
      border: '#a7f3d0',
      bg: '#f0fdf4',
      accent: '#047857',
      data: light,
      deep: [
        ['În muncă', archetype.light.deepDive.inMunca],
        ['În relații', archetype.light.deepDive.inRelatii],
        ['Sub presiune', archetype.light.deepDive.subPresiune],
        ['Resursă rară', archetype.light.deepDive.superputereAscunsa],
      ],
    },
    {
      title: '2. Aspecte negative (Umbre)',
      border: '#fecdd3',
      bg: '#fff1f2',
      accent: '#be123c',
      data: shadow,
      deep: [
        ['Cum te sabotezi', archetype.shadow.deepDive.cumTeSabotezi],
        ['Ce nu vrei să auzi', archetype.shadow.deepDive.ceNuVreiSaAuzi],
        ['Declanșatori de stres', archetype.shadow.deepDive.declansatoriStres],
        ['Mecanisme de apărare', archetype.shadow.deepDive.mecanismeAparare],
      ],
    },
    {
      title: '3. Privire moderată (Echilibru)',
      border: '#c7d2fe',
      bg: '#eef2ff',
      accent: '#4338ca',
      data: moderate,
      deep: [
        ['Paradoxul tău', archetype.moderate.deepDive.paradoxulTau],
        ['Compromisul cotidian', archetype.moderate.deepDive.compromisulCotidian],
        ['Unde funcționezi cel mai bine', archetype.moderate.deepDive.undeFunctioneziCelMaiBine],
        ['Sfat pragmatic', archetype.moderate.deepDive.sfatPragmatic],
      ],
    },
  ];

  const hasNotes = archetype.reflectionPrompts.some(
    (p) => (reflections[p.id] ?? '').trim().length > 0,
  );

  return (
    <div className="print-only bg-white p-2 text-slate-900">
      {/* Antet */}
      <div className="flex items-end justify-between border-b-2 border-slate-900 pb-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
            VERITAS · Raport de personalitate fără filtru
          </div>
          <h1 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-slate-900">
            {archetype.name}
          </h1>
          <p className="mt-0.5 text-[12px] text-slate-600">
            {archetype.tagline}
          </p>
        </div>
        <div className="text-right text-[11px] text-slate-500">
          <div>Data: {dateLabel}</div>
          <div>
            Mod: {report.mode === 'rapid' ? 'Rapid (18)' : 'Complet (36)'} ·
            Potrivire {report.archetypeMatch}%
          </div>
        </div>
      </div>

      {/* Scoruri sintetice */}
      <div className="mt-4 grid grid-cols-3 gap-3 print-break-avoid">
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-center">
          <div className="text-[10px] font-bold uppercase text-emerald-800">
            Lumini
          </div>
          <div className="tabular-nums text-2xl font-extrabold text-emerald-700">
            {light.score}%
          </div>
          <div className="text-[10px] text-emerald-800">{light.badge}</div>
        </div>
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-center">
          <div className="text-[10px] font-bold uppercase text-rose-800">
            Umbre
          </div>
          <div className="tabular-nums text-2xl font-extrabold text-rose-700">
            {shadow.score}%
          </div>
          <div className="text-[10px] text-rose-800">{shadow.badge}</div>
        </div>
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3 text-center">
          <div className="text-[10px] font-bold uppercase text-indigo-800">
            Privire moderată
          </div>
          <div className="tabular-nums text-2xl font-extrabold text-indigo-700">
            {moderate.score}%
          </div>
          <div className="text-[10px] text-indigo-800">{moderate.badge}</div>
        </div>
      </div>

      {/* Cele 3 perspective */}
      <div className="mt-5 space-y-4">
        {sections.map((sec) => (
          <section
            key={sec.title}
            className="print-break-avoid rounded-xl p-4"
            style={{
              backgroundColor: sec.bg,
              border: `1px solid ${sec.border}`,
            }}
          >
            <div className="flex items-baseline justify-between gap-2">
              <h2
                className="text-[13px] font-extrabold uppercase tracking-wide"
                style={{ color: sec.accent }}
              >
                {sec.title}
              </h2>
              <span
                className="tabular-nums text-[12px] font-bold"
                style={{ color: sec.accent }}
              >
                {sec.data.score}%
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-800">
              {sec.data.narrative}
            </p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {sec.data.chips.map((chip) => (
                <span
                  key={chip}
                  className="rounded border border-slate-300/70 bg-white px-2 py-0.5 text-[9.5px] font-semibold text-slate-700"
                >
                  {chip}
                </span>
              ))}
            </div>
            <div className="mt-3 grid grid-cols-3 gap-2 text-[10px]">
              {sec.data.metrics.map((m) => (
                <div
                  key={m.id}
                  className="rounded border border-slate-200 bg-white px-2 py-1.5"
                >
                  <div className="font-semibold text-slate-600">{m.label}</div>
                  <div className="tabular-nums text-[12px] font-bold text-slate-900">
                    {m.value}%
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2.5 text-[10.5px] text-slate-800">
              <strong>{sec.data.calloutLabel}:</strong> {sec.data.calloutText}
            </p>
          </section>
        ))}
      </div>

      {/* Pagina 2: Profunzime și plan de integrare */}
      <div className="print-break-before space-y-4">
        <div className="border-b border-slate-300 pb-2">
          <h2 className="text-[14px] font-extrabold uppercase tracking-wide text-slate-900">
            Profil în profunzime · {archetype.name}
          </h2>
          <p className="text-[11px] italic text-slate-600">
            „{archetype.conclusionQuote}”
          </p>
        </div>

        {/* Scoruri pe cele 6 axe */}
        <div className="print-break-avoid rounded-xl border border-slate-200 p-3.5">
          <h3 className="mb-2 text-[11px] font-bold uppercase tracking-wide text-slate-700">
            Distribuția pe cele 6 axe
          </h3>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 text-[10.5px]">
            {AXIS_ORDER.map((id) => (
              <div key={id} className="flex items-center justify-between border-b border-slate-100 pb-1">
                <span className="font-medium text-slate-700">
                  {AXES_META[id].label}
                </span>
                <span className="tabular-nums font-bold text-slate-900">
                  {report.axisScores[id]}%
                </span>
              </div>
            ))}
          </div>
          <p className="mt-2 text-[10px] text-slate-500">
            Nuanță secundară: <strong>{secondaryArchetype.name}</strong> —{' '}
            {secondaryArchetype.tagline.toLowerCase()}.
          </p>
        </div>

        {sections.map((sec) => (
          <div key={`deep-${sec.title}`} className="print-break-avoid">
            <h3
              className="mb-1.5 text-[11.5px] font-extrabold uppercase tracking-wide"
              style={{ color: sec.accent }}
            >
              {sec.title}
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              {sec.deep.map(([heading, text]) => (
                <div
                  key={heading}
                  className="rounded-lg border border-slate-200 p-2.5"
                >
                  <div className="text-[10px] font-bold text-slate-900">
                    {heading}
                  </div>
                  <p className="mt-1 text-[9.5px] leading-relaxed text-slate-700">
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}

        {/* Plan de integrare */}
        <section className="print-break-avoid rounded-xl border border-slate-300 p-4">
          <h3 className="text-[12px] font-extrabold uppercase tracking-wide text-slate-900">
            Plan de integrare (5 practici concrete)
          </h3>
          <ul className="mt-2 space-y-2 text-[10.5px]">
            {archetype.integrationSteps.map((step) => {
              const checked = completedSteps.includes(step.id);
              return (
                <li key={step.id} className="flex items-start gap-2">
                  <span className="mt-0.5 inline-block h-3.5 w-3.5 shrink-0 rounded border border-slate-500 text-center text-[9px] font-bold leading-[12px]">
                    {checked ? '✓' : ''}
                  </span>
                  <div>
                    <strong>{step.title}</strong> ({step.frequency}) —{' '}
                    {step.description}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Notițe din jurnal */}
        {hasNotes && (
          <section className="print-break-avoid rounded-xl border border-slate-200 p-4">
            <h3 className="text-[11.5px] font-extrabold uppercase tracking-wide text-slate-900">
              Notițele tale de reflecție
            </h3>
            <div className="mt-2 space-y-2.5 text-[10px]">
              {archetype.reflectionPrompts.map((p) => {
                const text = (reflections[p.id] ?? '').trim();
                if (!text) return null;
                return (
                  <div key={p.id}>
                    <div className="font-bold text-slate-800">{p.question}</div>
                    <p className="mt-0.5 whitespace-pre-wrap text-slate-700">
                      {text}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        <footer className="border-t border-slate-200 pt-2 text-center text-[9.5px] text-slate-500">
          VERITAS — instrument de reflecție și auto-cunoaștere, 100% local, nu
          reprezintă diagnostic clinic.
        </footer>
      </div>
    </div>
  );
}
