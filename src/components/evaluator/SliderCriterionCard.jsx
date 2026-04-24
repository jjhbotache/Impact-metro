export function SliderCriterionCard({
  numberLabel,
  Icon,
  title,
  value,
  valueColor,
  iconWrapperClass,
  scoreChipClass,
  thumbColor,
  description,
  onValueChange,
  onDescriptionChange,
  placeholder,
  textareaFocusClass
}) {
  return (
    <article className="relative overflow-hidden rounded-xl border border-[#2e2f2b] bg-[#161714] p-6">
      <span className="font-serif-display pointer-events-none absolute right-4 top-[-10px] text-[80px] leading-none text-[#2e2f2b]/40">
        {numberLabel}
      </span>
      <div className="relative z-[2]">
        <div className="mb-4 flex items-center gap-3">
          <div className={iconWrapperClass}>
            <Icon size={16} />
          </div>
          <span className="text-sm font-bold uppercase tracking-[0.03em]">{title}</span>
          <span className={scoreChipClass}>{value.toFixed(1)} / 10</span>
        </div>

        <div className="mb-3 flex items-center gap-3">
          <span className="min-w-[52px] text-[11px] uppercase tracking-[0.06em] text-[#7a7b74]">Puntaje</span>
          <input
            type="range"
            min="1"
            max="10"
            step="1"
            value={value}
            onChange={(event) => onValueChange(event.target.value)}
            className="range-base w-full"
            style={{ '--thumb': thumbColor }}
          />
          <span className="font-mono-display min-w-9 text-right text-sm" style={{ color: valueColor }}>
            {value.toFixed(1)}
          </span>
        </div>

        <p className="mb-2 text-[10px] uppercase tracking-[0.1em] text-[#7a7b74]">Justificacion</p>
        <textarea
          className={`min-h-[60px] w-full resize-y rounded-md border border-[#2e2f2b] bg-[#1e1f1c] px-3 py-2 text-xs leading-relaxed text-[#f0efe8] outline-none transition-colors placeholder:text-[#7a7b74] ${textareaFocusClass}`}
          placeholder={placeholder}
          value={description}
          onChange={(event) => onDescriptionChange(event.target.value)}
        />
      </div>
    </article>
  );
}
