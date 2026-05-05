import { useMemo, useState, useEffect } from 'react';
import { Repeat2, TrendingUp } from 'lucide-react';
import { ImpactCard } from './components/evaluator/ImpactCard';
import { MaslowCard } from './components/evaluator/MaslowCard';
import { ProjectNameInput } from './components/evaluator/ProjectNameInput';
import { ResultsSidebar } from './components/evaluator/ResultsSidebar';
import { SliderCriterionCard } from './components/evaluator/SliderCriterionCard';
import { useEvaluatorScore } from './hooks/useEvaluatorScore';
import { useLocalStorageState } from './hooks/useLocalStorageState';
import {
  CRITERIA_COLORS,
  CRITERIA_LABELS,
  DEFAULT_JUSTIFICATIONS,
  DEFAULT_PROJECT_NAME,
  DEFAULT_WEIGHTS,
  JUSTIFICATIONS_STORAGE_KEY,
  MASLOW_OPTIONS,
  PROJECT_NAME_STORAGE_KEY,
  WEIGHTS_STORAGE_KEY
} from './lib/evaluator-constants';
import {
  buildWeightsDisclaimer,
  clamp,
  normalizeNumber,
  sanitizeJustifications,
  sanitizeProjectName,
  sanitizeWeights
} from './lib/evaluator-utils';
import { exportDarkPdfReport } from './lib/pdf-report';

function App() {
  const [replicability, setReplicability] = useLocalStorageState('replicability', 5, {
    sanitize: (v) => clamp(normalizeNumber(v, 5), 1, 10)
  });

  const [scalability, setScalability] = useLocalStorageState('scalability', 5, {
    sanitize: (v) => clamp(normalizeNumber(v, 5), 1, 10)
  });

  const [populationTotal, setPopulationTotal] = useLocalStorageState('populationTotal', 100000, {
    sanitize: (v) => clamp(normalizeNumber(v, 100000), 1, 999999999)
  });

  const [populationReached, setPopulationReached] = useLocalStorageState('populationReached', 10000, {
    sanitize: (v) => clamp(normalizeNumber(v, 0), 0, 999999999)
  });

  const [selectedMaslow, setSelectedMaslow] = useLocalStorageState(
    'selectedMaslow',
    {
      ...MASLOW_OPTIONS[0],
      tierCount: 1,
      calculatedValue: (MASLOW_OPTIONS[0].value - 2) + 1
    },
    {
      sanitize: (candidate) => {
        if (!candidate || typeof candidate !== 'object') {
          return {
            ...MASLOW_OPTIONS[0],
            tierCount: 1,
            calculatedValue: (MASLOW_OPTIONS[0].value - 2) + 1
          };
        }

        const option = MASLOW_OPTIONS.find((o) => o.label === candidate.label) || MASLOW_OPTIONS[0];
        const tierCount = clamp(normalizeNumber(candidate.tierCount, 1), 1, 2);
        return {
          ...option,
          tierCount,
          calculatedValue: (option.value - 2) + tierCount
        };
      }
    }
  );
  const [weights, setWeights] = useLocalStorageState(WEIGHTS_STORAGE_KEY, DEFAULT_WEIGHTS, {
    sanitize: sanitizeWeights
  });
  const [projectName, setProjectName] = useLocalStorageState(PROJECT_NAME_STORAGE_KEY, DEFAULT_PROJECT_NAME, {
    sanitize: sanitizeProjectName
  });
  const [justifications, setJustifications] = useLocalStorageState(
    JUSTIFICATIONS_STORAGE_KEY,
    DEFAULT_JUSTIFICATIONS,
    {
      sanitize: sanitizeJustifications
    }
  );
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [tariffMin, setTariffMin] = useLocalStorageState('tariffMin', 3);
  const [tariffMax, setTariffMax] = useLocalStorageState('tariffMax', 6);

  const {
    impactPercent,
    scores,
    weightSum,
    finalScore,
    validWeights,
    scoreColor,
    scoreLabel,
    chipClass,
    breakdownValues
  } = useEvaluatorScore({
    replicability,
    scalability,
    populationTotal,
    populationReached,
    selectedMaslowValue: selectedMaslow.calculatedValue,
    weights
  });

  const weightsDisclaimer = useMemo(() => {
    return buildWeightsDisclaimer(weights);
  }, [weights]);

  const calculateTariff = (score, scoreMin, scoreMax, tariffMin, tariffMax) => {
    return tariffMax - ((score - scoreMin) * (tariffMax - tariffMin)) / (scoreMax - scoreMin);
  };

  const tariff = useMemo(() => {
    return calculateTariff(finalScore, 1, 10, tariffMin, tariffMax).toFixed(2);
  }, [finalScore, tariffMin, tariffMax]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    try {
      const snapshot = {
        replicability,
        scalability,
        populationTotal,
        populationReached,
        selectedMaslow,
        weights,
        projectName,
        justifications,
        tariffMin,
        tariffMax
      };

      window.localStorage.setItem('utility-evaluator-snapshot-v1', JSON.stringify(snapshot));
    } catch (error) {
      console.warn('Could not write consolidated snapshot to Local Storage', error);
    }
  }, [
    replicability,
    scalability,
    populationTotal,
    populationReached,
    selectedMaslow,
    weights,
    projectName,
    justifications,
    tariffMin,
    tariffMax
  ]);

  const criteriaItems = useMemo(() => {
    return [
      {
        label: CRITERIA_LABELS[0],
        score: scores[0],
        color: CRITERIA_COLORS[0],
        description: justifications.replicability
      },
      {
        label: CRITERIA_LABELS[1],
        score: scores[1],
        color: CRITERIA_COLORS[1],
        description: justifications.impact
      },
      {
        label: CRITERIA_LABELS[2],
        score: scores[2],
        color: CRITERIA_COLORS[2],
        description: `${justifications.maslow} Seleccion actual: ${selectedMaslow.label} `
      },
      {
        label: CRITERIA_LABELS[3],
        score: scores[3],
        color: CRITERIA_COLORS[3],
        description: justifications.scalability
      }
    ];
  }, [scores, justifications, selectedMaslow.label]);

  function updateWeight(index, value) {
    const safeValue = clamp(normalizeNumber(value, 0), 0, 100);
    setWeights((previous) => {
      return previous.map((item, itemIndex) => {
        if (itemIndex === index) {
          return safeValue;
        }

        return item;
      });
    });
  }

  function updateJustification(key, value) {
    setJustifications((previous) => {
      return {
        ...previous,
        [key]: value
      };
    });
  }

  function handleExportPdf() {
    setIsExportingPdf(true);

    try {
      exportDarkPdfReport({
        projectName,
        finalScore,
        scoreLabel,
        criteriaItems,
        weightsDisclaimer,
        tariff
      });
    } finally {
      setIsExportingPdf(false);
    }
  }

  return (
    <div className="relative z-10 grid min-h-screen grid-cols-1 bg-[#0e0f0d] text-[#f0efe8] lg:grid-cols-[1fr_360px]">
      <section className="flex flex-col gap-6 border-r border-[#2e2f2b] p-6 md:p-12">
        <div className="mb-2 flex items-start justify-between">
          <div>
            <h1 className="font-serif-display text-4xl leading-[1.1] tracking-[-0.5px] text-[#f0efe8]">
              Evaluador de
              <em className="block text-[#c8f060]">utilidad comunitaria</em>
            </h1>
            <p className="mt-2 text-xs uppercase tracking-[0.08em] text-[#7a7b74]">
              <span>Software para la comunidad -</span>
              <ProjectNameInput
                projectName={projectName}
                onProjectNameChange={(value) => setProjectName(sanitizeProjectName(value))}
              />
            </p>
          </div>
          <span className="font-mono-display rounded border border-[#2e2f2b] px-2.5 py-1 text-[10px] uppercase tracking-[0.06em] text-[#7a7b74]">
            v2.1 React
          </span>
        </div>

        <SliderCriterionCard
          numberLabel="01"
          Icon={Repeat2}
          title="Replicabilidad"
          value={replicability}
          valueColor="#c8f060"
          iconWrapperClass="flex h-8 w-8 items-center justify-center rounded-lg bg-[#c8f0601f] text-[#c8f060]"
          scoreChipClass="font-mono-display ml-auto rounded border border-[#c8f06033] bg-[#c8f06014] px-2.5 py-0.5 text-xs text-[#c8f060]"
          thumbColor="#c8f060"
          description={justifications.replicability}
          onValueChange={(value) => setReplicability(normalizeNumber(value, 1))}
          onDescriptionChange={(value) => updateJustification('replicability', value)}
          placeholder="Que tan facil es replicar este software en otros contextos?"
          textareaFocusClass="focus:border-[#c8f06066]"
        />

        <ImpactCard
          numberLabel="02"
          impactPercent={impactPercent}
          populationTotal={populationTotal}
          populationReached={populationReached}
          onPopulationTotalChange={(value) =>
            setPopulationTotal(clamp(normalizeNumber(value, 1), 1, 999999999))
          }
          onPopulationReachedChange={(value) =>
            setPopulationReached(clamp(normalizeNumber(value, 0), 0, 999999999))
          }
          description={justifications.impact}
          onDescriptionChange={(value) => updateJustification('impact', value)}
        />

        <MaslowCard
          numberLabel="03"
          selectedMaslow={selectedMaslow}
          setSelectedMaslow={setSelectedMaslow}
          options={MASLOW_OPTIONS}
          description={justifications.maslow}
          onDescriptionChange={(value) => updateJustification('maslow', value)}
        />

        <SliderCriterionCard
          numberLabel="04"
          Icon={TrendingUp}
          title="Potencial de escalabilidad y crecimiento"
          value={scalability}
          valueColor="#60c8ff"
          iconWrapperClass="flex h-8 w-8 items-center justify-center rounded-lg bg-[#60c8ff1f] text-[#60c8ff]"
          scoreChipClass="font-mono-display ml-auto rounded border border-[#60c8ff33] bg-[#60c8ff14] px-2.5 py-0.5 text-xs text-[#60c8ff]"
          thumbColor="#60c8ff"
          description={justifications.scalability}
          onValueChange={(value) => setScalability(normalizeNumber(value, 1))}
          onDescriptionChange={(value) => updateJustification('scalability', value)}
          placeholder="Que tan facil es escalar este sistema para ayudar a mas personas mediante mejoras incrementales o nuevas funcionalidades?"
          textareaFocusClass="focus:border-[#60c8ff66]"
        />
      </section>

      <ResultsSidebar
        finalScore={finalScore}
        scoreColor={scoreColor}
        validWeights={validWeights}
        scoreLabel={scoreLabel}
        breakdownValues={breakdownValues}
        scores={scores}
        criteriaLabels={CRITERIA_LABELS}
        criteriaColors={CRITERIA_COLORS}
        isConfigOpen={isConfigOpen}
        onToggleConfig={() => setIsConfigOpen((previous) => !previous)}
        chipClass={chipClass}
        weightSum={weightSum}
        weights={weights}
        onWeightChange={updateWeight}
        onExportPdf={handleExportPdf}
        isExportingPdf={isExportingPdf}
        weightsDisclaimer={weightsDisclaimer}
        tariff={tariff}
        tariffMin={tariffMin}
        tariffMax={tariffMax}
        onTariffMinChange={setTariffMin}
        onTariffMaxChange={setTariffMax}
      />
    </div>
  );
}

export default App;
