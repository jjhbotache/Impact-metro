import { Target } from 'lucide-react';

export function ImpactCard({
  numberLabel,
  impactPercent,
  populationTotal,
  populationReached,
  onPopulationTotalChange,
  onPopulationReachedChange,
  description,
  onDescriptionChange
}) {
  return (
    <article className="relative overflow-hidden rounded-xl border border-[#2e2f2b] bg-[#161714] p-6">
      <span className="font-serif-display pointer-events-none absolute right-4 top-[-10px] text-[80px] leading-none text-[#2e2f2b]/40">
        {numberLabel}
      </span>
      <div className="relative z-[2]">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f0c0601f] text-[#f0c060]">
            <Target size={16} />
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.03em]">Cantidad de impacto</span>
          <span className="font-mono-display ml-auto rounded border border-[#f0c06033] bg-[#f0c06014] px-2.5 py-0.5 text-xs text-[#f0c060]">
            {impactPercent.toFixed(1)}%
          </span>
        </div>

        <div className="mb-2 flex items-center gap-3">
          <label className="min-w-[130px] text-[11px] uppercase tracking-[0.06em] text-[#7a7b74]">Poblacion total</label>
          <input
            type="number"
            min="1"
            value={populationTotal}
            onChange={(event) => onPopulationTotalChange(event.target.value)}
            className="w-[140px] rounded-md border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 font-mono text-[13px] text-[#f0efe8] outline-none transition-colors focus:border-[#c8f060]"
          />
        </div>

        <div className="mb-3 flex items-center gap-3">
          <label className="min-w-[130px] text-[11px] uppercase tracking-[0.06em] text-[#7a7b74]">Poblacion alcanzada</label>
          <input
            type="number"
            min="0"
            value={populationReached}
            onChange={(event) => onPopulationReachedChange(event.target.value)}
            className="w-[140px] rounded-md border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 font-mono text-[13px] text-[#f0efe8] outline-none transition-colors focus:border-[#c8f060]"
          />
        </div>

        <p className="font-serif-display mb-2 text-3xl text-[#7ef4b4]">{impactPercent.toFixed(1)}%</p>
        <p className="mb-2 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Justificacion</p>
        <textarea
          className="min-h-[60px] w-full resize-y rounded-md border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 text-xs leading-relaxed text-[#f0efe8] outline-none transition-colors placeholder:text-[#7a7b74] focus:border-[#f0c06066]"
          placeholder="Como se estimo el alcance para este proyecto comunitario?"
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
        />
      </div>
    </article>
  );
}
