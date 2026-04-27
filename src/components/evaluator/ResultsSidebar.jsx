import { FileDown, SlidersHorizontal } from 'lucide-react';
import { Button } from '../ui/button';

export function ResultsSidebar({
  finalScore,
  scoreColor,
  validWeights,
  scoreLabel,
  breakdownValues,
  scores,
  criteriaLabels,
  criteriaColors,
  isConfigOpen,
  onToggleConfig,
  chipClass,
  weightSum,
  weights,
  onWeightChange,
  onExportPdf,
  isExportingPdf,
  weightsDisclaimer,
  tariff,
  tariffMin,
  tariffMax,
  onTariffMinChange,
  onTariffMaxChange
}) {
  return (
    <aside className="sticky top-0 flex h-screen flex-col overflow-y-auto overflow-x-hidden bg-[#161714] p-6 md:p-9 hidden-scrollbar">
      <div className="mb-5 flex shrink-0 items-center justify-between gap-3">
        <h2 className="font-serif-display text-lg text-[#7a7b74]">Resultado</h2>
        <Button
          variant="outline"
          size="sm"
          onClick={onToggleConfig}
          className="font-mono-display min-h-9 shrink-0 border-[#2e2f2b] bg-transparent px-3 uppercase tracking-[0.06em] text-[#f0efe8] text-xs hover:border-[#c8f060] hover:bg-[#c8f06014] hover:text-[#c8f060]"
        >
          <SlidersHorizontal className="mr-2 h-3.5 w-3.5" />
          {isConfigOpen ? 'Cerrar config' : 'ponderados'}
        </Button>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={onExportPdf}
        disabled={isExportingPdf}
        className="mb-8 min-h-9 shrink-0 font-mono-display border-[#2e2f2b] bg-transparent px-3 uppercase tracking-[0.06em] text-[#f0efe8] text-xs hover:border-[#60c8ff] hover:bg-[#60c8ff14] hover:text-[#60c8ff]"
      >
        <FileDown className="mr-2 h-3.5 w-3.5" />
        {isExportingPdf ? 'Generando PDF' : 'Exportar PDF'}
      </Button>

      <div className="mb-8 flex shrink-0 flex-col items-center">
        <p className="font-serif-display text-[88px] leading-none tracking-[-4px]" style={{ color: scoreColor }}>
          {finalScore.toFixed(2)}
        </p>
        <p className="font-mono-display mt-1 text-xs uppercase tracking-[0.06em] text-[#7a7b74]">sobre 10</p>
        <p className="mt-2 text-center text-xs font-bold uppercase tracking-[0.12em]" style={{ color: validWeights ? scoreColor : '#f06060' }}>
          {scoreLabel}
        </p>
      </div>

      <div className="mb-8 h-1.5 w-full shrink-0 overflow-hidden rounded bg-[#2e2f2b]">
        <div className="h-full rounded transition-all duration-500" style={{ width: `${finalScore * 10}%`, background: scoreColor }} />
      </div>

      <p className="mb-4 shrink-0 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Desglose por criterio</p>

      {criteriaLabels.map((label, index) => {
        return (
          <div key={label} className="mb-3">
            <div className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: criteriaColors[index] }} />
              <span className="flex-1 text-xs text-[#7a7b74]">{label}</span>
              <span className="font-mono-display text-[13px] text-[#f0efe8]">{breakdownValues[index]}</span>
            </div>
            <div className="ml-4 h-[3px] w-full overflow-hidden rounded bg-[#2e2f2b]">
              <div className="h-full rounded transition-all duration-300" style={{ width: `${scores[index] * 10}%`, background: criteriaColors[index] }} />
            </div>
          </div>
        );
      })}

      <p className="mt-3 shrink-0 text-[9px] uppercase tracking-[0.08em] text-[#6a6b66]">Ponderados: {weightsDisclaimer}</p>

      <div className="mt-6">
        <p className="mb-2 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Tarifa calculada</p>
        <p className="font-serif-display text-[32px] leading-none tracking-[-1px] text-[#c8f060]">{tariff}</p>

        <div className="mt-4">
          <label className="block mb-2 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Tarifa mínima</label>
          <input
            type="number"
            value={tariffMin}
            onChange={(e) => onTariffMinChange(parseFloat(e.target.value))}
            className="w-full rounded border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 text-xs text-[#f0efe8] outline-none focus:border-[#c8f060]"
          />
        </div>

        <div className="mt-4">
          <label className="block mb-2 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Tarifa máxima</label>
          <input
            type="number"
            value={tariffMax}
            onChange={(e) => onTariffMaxChange(parseFloat(e.target.value))}
            className="w-full rounded border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 text-xs text-[#f0efe8] outline-none focus:border-[#c8f060]"
          />
        </div>
      </div>

      <section
        className={`mt-auto border-t transition-all duration-300 ${
          isConfigOpen ? 'h-[390px] shrink-0 border-[#2e2f2b] pt-6 opacity-100' : 'hidden'
        }`}
      >
        <div className="mb-4 flex items-center justify-between">
          <p className="text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Ponderados</p>
          <span className={`font-mono-display rounded border px-2 py-0.5 text-[10px] ${chipClass}`}>
            {Math.round(weightSum)}%
          </span>
        </div>

        {criteriaLabels.map((label, index) => {
          return (
            <div key={label} className="mb-2 flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: criteriaColors[index] }} />
              <span className="flex-1 text-[11px] text-[#7a7b74]">{label}</span>
              <input
                type="number"
                min="0"
                max="100"
                value={weights[index]}
                onChange={(event) => onWeightChange(index, event.target.value)}
                className="w-[52px] rounded border border-[#2e2f2b] bg-[#1e1f1c] px-2 py-1 text-center text-xs text-[#f0efe8] outline-none transition-colors focus:border-[#c8f060]"
              />
              <span className="font-mono-display w-[14px] text-[11px] text-[#7a7b74]">%</span>
            </div>
          );
        })}
      </section>
    </aside>
  );
}
