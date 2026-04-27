import { Triangle, HelpCircle } from 'lucide-react';
import { useState } from 'react';

export function MaslowCard({
  numberLabel,
  selectedMaslow,
  setSelectedMaslow,
  options,
  description,
  onDescriptionChange
}) {
  const [showHelp, setShowHelp] = useState(false);
  const [helpOption, setHelpOption] = useState(null);

  // Puedes personalizar estas descripciones según tus necesidades
  const maslowDescriptions = options.reduce((acc, option) => {
    acc[option.value] = option.description || '';
    return acc;
  }, {});

  return (
    <article className="relative overflow-hidden rounded-xl border border-[#2e2f2b] bg-[#161714] p-6">
      <span className="font-serif-display pointer-events-none absolute right-4 top-[-10px] text-[80px] leading-none text-[#2e2f2b]/40">
        {numberLabel}
      </span>
      <div className="relative z-[2]">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c88cff1f] text-[#c88cff]">
            <Triangle size={16} />
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.03em] hover:underline">
            <a href="https://es.wikipedia.org/wiki/Pir%C3%A1mide_de_Maslow" target="_blank" rel="noopener noreferrer">
              Tipo de necesidad
            </a>
          </span>
          <span className="font-mono-display ml-auto rounded border border-[#c88cff33] bg-[#c88cff14] px-2.5 py-0.5 text-xs text-[#c88cff]">
            {selectedMaslow.label}
          </span>
        </div>

        <div className="mb-3 flex flex-wrap gap-2">
          {options.map((option) => {
            const isSelected = selectedMaslow.value === option.value;
            const buttonClass = isSelected
              ? 'border-[#c8f060] bg-[#c8f0601a] text-[#c8f060]'
              : 'border-[#2e2f2b] bg-[#1e1f1c] text-[#7a7b74] hover:border-[#7a7b74] hover:text-[#f0efe8]';

            return (
              <div key={option.value} className="relative flex items-center">
                <button
                  type="button"
                  className={`min-w-[170px] rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors ${buttonClass}`}
                  onClick={() => setSelectedMaslow(option)}
                >
                  <div className="flex justify-between items-start">
                    <span>{option.label}</span>
                    <button
                      type="button"
                      aria-label="Ayuda"
                      className="ml-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#23231f] text-[#c88cff] hover:bg-[#c88cff22] focus:outline-none focus:ring-2 focus:ring-[#c88cff]"
                      onClick={() => {
                        setHelpOption(option);
                        setShowHelp(true);
                      }}
                    >
                      <HelpCircle size={14} />
                    </button>
                  </div>
                  <span className="mt-1 block text-[9px] uppercase tracking-[0.06em] opacity-65">{option.tier}</span>
                </button>
              </div>
            );
          })}
        </div>

        <p className="mb-2 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Justificacion</p>
        <textarea
          className="min-h-[60px] w-full resize-y rounded-md border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 text-xs leading-relaxed text-[#f0efe8] outline-none transition-colors placeholder:text-[#7a7b74] focus:border-[#c88cff66]"
          placeholder="Que necesidad de la piramide de Maslow aborda este software?"
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
        />

      </div>
      {/* Popup/Card de ayuda */}
      {showHelp && helpOption && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/80" onClick={() => setShowHelp(false)}>
          <div
            className="pb-10 w-full max-w-xs rounded-t-xl bg-[#23231f] p-6 shadow-lg transition-transform animate-slideInUp"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="font-bold text-[#c88cff]">{helpOption.label}</span>
              <span className="text-xs text-[#7a7b74]">{helpOption.tier}</span>
            </div>
            <p className="text-xs text-[#f0efe8] mb-4">{helpOption.description || 'Sin descripción.'}</p>
            <button
              className="mt-2 w-full rounded bg-[#c88cff] py-1.5 text-xs font-semibold text-[#161714] hover:bg-[#b07be6] transition-colors"
              onClick={() => setShowHelp(false)}
            >
              Cerrar
            </button>
          </div>
          <style>{`
            @keyframes slideInUp {
              from { transform: translateY(100%); opacity: 0; }
              to { transform: translateY(0); opacity: 1; }
            }
            .animate-slideInUp {
              animation: slideInUp 0.25s cubic-bezier(0.4,0,0.2,1);
            }
          `}</style>
        </div>
      )}
    </article>
  );
}
