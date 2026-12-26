import { CourseView } from './components/course/CourseView';
import { type ReactNode, useEffect, useState } from 'react';
import { AlgorithmsLabView } from './components/algorithms/AlgorithmsLabView';
import { FoundationsMapView } from './components/shell/FoundationsMapView';
import { GlossaryDrawer } from './components/shell/GlossaryDrawer';
import { LessonWorkspaceLayout } from './components/shell/LessonWorkspaceLayout';
import { SkillTreeView } from './components/shell/SkillTreeView';
import { type ActiveView, TopBar } from './components/shell/TopBar';
import { getAdjacentLesson, getLessonById, ORIGINAL_LESSON_COUNT } from './data/curriculum';
import { AdvancedPractice } from './components/engine/AdvancedPractice';
import { useLesson1Content } from './lessons/phase1/Lesson1Functions';
import { useLesson2Content } from './lessons/phase1/Lesson2Lines';
import { useLesson3Content } from './lessons/phase1/Lesson3Exponentials';
import { useLesson4Content } from './lessons/phase1/Lesson4Logarithms';
import { useLesson5Content } from './lessons/phase1/Lesson5Shorthand';
import { useLesson6Content } from './lessons/phase1/Lesson6Overflow';
import { useLesson7Content } from './lessons/phase2/Lesson7Vectors';
import { useLesson8Content } from './lessons/phase2/Lesson8SpanBasis';
import { useLesson9Content } from './lessons/phase2/Lesson9Norms';
import { useLesson10Content } from './lessons/phase2/Lesson10DotProduct';
import { useLesson11Content } from './lessons/phase2/Lesson11CosineSim';
import { useLesson12Content } from './lessons/phase2/Lesson12Matrices';
import { useLesson13Content } from './lessons/phase2/Lesson13MatMul';
import { useLesson14Content } from './lessons/phase2/Lesson14TransposeOps';
import { useLesson15Content } from './lessons/phase3/Lesson15Tensors';
import { useLesson16Content } from './lessons/phase3/Lesson16Determinant';
import { useLesson17Content } from './lessons/phase3/Lesson17Inverses';
import { useLesson18Content } from './lessons/phase3/Lesson18ChangeOfBasis';
import { useLesson19Content } from './lessons/phase3/Lesson19Eigenvectors';
import { useLesson20Content } from './lessons/phase4/Lesson20Derivatives';
import { useLesson21Content } from './lessons/phase4/Lesson21SlopeRules';
import { useLesson22Content } from './lessons/phase4/Lesson22ChainRule';
import { useLesson23Content } from './lessons/phase4/Lesson23Integrals';
import { useLesson24Content } from './lessons/phase4/Lesson24Curvature';
import { useLesson25Content } from './lessons/phase4/Lesson25PartialSlopes';
import { useLesson26Content } from './lessons/phase4/Lesson26Gradient';
import { useLesson27Content } from './lessons/phase4/Lesson27Landscapes';
import { useLesson28Content } from './lessons/phase5/Lesson28Distributions';
import { useLesson29Content } from './lessons/phase5/Lesson29SpreadZScore';
import { useLesson30Content } from './lessons/phase5/Lesson30NormalCLT';
import { useLesson31Content } from './lessons/phase5/Lesson31Correlation';
import { useLesson32Content } from './lessons/phase5/Lesson32BayesRule';
import { useLesson33Content } from './lessons/phase5/Lesson33ExpectedValue';
import { useLesson34Content } from './lessons/phase5/Lesson34LogOdds';
import { useLesson35Content } from './lessons/phase5/Lesson35MLE';
import { useLesson36Content } from './lessons/phase5/Lesson36TestsBootstrap';
import { useLesson37Content } from './lessons/phase6/Lesson37Entropy';
import { useLesson38Content } from './lessons/phase6/Lesson38CrossEntropy';
import { useLesson39Content } from './lessons/phase6/Lesson39MutualInfo';
import { useLesson40Content } from './lessons/phase6/Lesson40Softmax';
import { useLesson41Content } from './lessons/phase7/Lesson41DataSplits';
import { useLesson42Content } from './lessons/phase7/Lesson42LinearReg';
import { useLesson43Content } from './lessons/phase7/Lesson43LogisticReg';
import { useLesson44Content } from './lessons/phase7/Lesson44BiasVariance';
import { useLesson45Content } from './lessons/phase7/Lesson45Regularization';
import { useLesson46Content } from './lessons/phase7/Lesson46GradientDescent';
import { useLesson47Content } from './lessons/phase7/Lesson47MiniBatchSGD';
import { useLesson48Content } from './lessons/phase7/Lesson48EvalMetrics';
import { useLesson49Content } from './lessons/phase7/Lesson49PCA';
import { useLesson50Content } from './lessons/phase7/Lesson50ClassicModels';
import { useLesson51Content } from './lessons/phase8/Lesson51OneNeuron';
import { useLesson52Content } from './lessons/phase8/Lesson52Embeddings';
import { useLesson53Content } from './lessons/phase8/Lesson53DenseLayers';
import { useLesson54Content } from './lessons/phase8/Lesson54Backprop';
import { useLesson55Content } from './lessons/phase8/Lesson55GradientFlow';
import { useLesson56Content } from './lessons/phase8/Lesson56NeuralReg';
import { useProgress } from './store/progress';

type InnerProps = {
  isPassed: boolean;
  onPass: () => void;
  onNextLesson?: () => void;
  nextLessonTitle?: string;
  render: (c: { narrative: ReactNode; sandbox: ReactNode }) => ReactNode;
};

function Lesson1Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson1Content(p))}</>;
}
function Lesson2Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson2Content(p))}</>;
}
function Lesson3Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson3Content(p))}</>;
}
function Lesson4Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson4Content(p))}</>;
}
function Lesson5Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson5Content(p))}</>;
}
function Lesson6Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson6Content(p))}</>;
}
function Lesson7Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson7Content(p))}</>;
}
function Lesson8Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson8Content(p))}</>;
}
function Lesson9Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson9Content(p))}</>;
}
function Lesson10Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson10Content(p))}</>;
}
function Lesson11Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson11Content(p))}</>;
}
function Lesson12Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson12Content(p))}</>;
}
function Lesson13Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson13Content(p))}</>;
}
function Lesson14Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson14Content(p))}</>;
}
function Lesson15Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson15Content(p))}</>;
}
function Lesson16Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson16Content(p))}</>;
}
function Lesson17Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson17Content(p))}</>;
}
function Lesson18Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson18Content(p))}</>;
}
function Lesson19Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson19Content(p))}</>;
}
function Lesson20Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson20Content(p))}</>;
}
function Lesson21Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson21Content(p))}</>;
}
function Lesson22Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson22Content(p))}</>;
}
function Lesson23Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson23Content(p))}</>;
}
function Lesson24Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson24Content(p))}</>;
}
function Lesson25Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson25Content(p))}</>;
}
function Lesson26Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson26Content(p))}</>;
}
function Lesson27Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson27Content(p))}</>;
}
function Lesson28Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson28Content(p))}</>;
}
function Lesson29Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson29Content(p))}</>;
}
function Lesson30Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson30Content(p))}</>;
}
function Lesson31Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson31Content(p))}</>;
}
function Lesson32Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson32Content(p))}</>;
}
function Lesson33Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson33Content(p))}</>;
}
function Lesson34Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson34Content(p))}</>;
}
function Lesson35Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson35Content(p))}</>;
}
function Lesson36Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson36Content(p))}</>;
}
function Lesson37Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson37Content(p))}</>;
}
function Lesson38Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson38Content(p))}</>;
}
function Lesson39Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson39Content(p))}</>;
}
function Lesson40Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson40Content(p))}</>;
}
function Lesson41Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson41Content(p))}</>;
}
function Lesson42Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson42Content(p))}</>;
}
function Lesson43Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson43Content(p))}</>;
}
function Lesson44Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson44Content(p))}</>;
}
function Lesson45Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson45Content(p))}</>;
}
function Lesson46Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson46Content(p))}</>;
}
function Lesson47Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson47Content(p))}</>;
}
function Lesson48Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson48Content(p))}</>;
}
function Lesson49Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson49Content(p))}</>;
}
function Lesson50Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson50Content(p))}</>;
}
function Lesson51Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson51Content(p))}</>;
}
function Lesson52Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson52Content(p))}</>;
}
function Lesson53Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson53Content(p))}</>;
}
function Lesson54Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson54Content(p))}</>;
}
function Lesson55Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson55Content(p))}</>;
}
function Lesson56Host({ render, ...p }: InnerProps) {
  return <>{render(useLesson56Content(p))}</>;
}

function ActiveLessonHost({
  guided = false,
  lessonId,
  isPassed,
  onPass,
  onSelectLesson,
  onOpenTree,
  onSolve,
  solved,
  completedLessons,
}: {
  guided?: boolean;
  lessonId: number;
  isPassed: boolean;
  onPass: () => void;
  onSelectLesson: (id: number) => void;
  onOpenTree: () => void;
  onSolve: () => void;
  solved: boolean;
  completedLessons: number[];
}) {
  const nextId = getAdjacentLesson(lessonId, 1)?.id;
  const nextLessonTitle = nextId ? getLessonById(nextId)?.shortTitle : undefined;
  const nextHandler = !guided && nextId
    ? () => {
        onSelectLesson(nextId);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    : undefined;

  const p = {
    isPassed,
    onPass,
    onNextLesson: nextHandler,
    nextLessonTitle,
  };

  const renderLayout = (current: { narrative: ReactNode; sandbox: ReactNode }) => (
    <LessonWorkspaceLayout guided={guided}
      lessonId={lessonId}
      completedLessons={completedLessons}
      onSelectLesson={onSelectLesson}
      onOpenTree={onOpenTree}
      onSolve={onSolve} solved={solved}
      narrative={current.narrative}
      sandbox={current.sandbox}
    />
  );

  if (lessonId > ORIGINAL_LESSON_COUNT) {
    return <>{renderLayout({
      narrative: null,
      sandbox: <AdvancedPractice lessonId={lessonId} isReviewed={isPassed} onReview={onPass} onNext={nextHandler} nextTitle={nextLessonTitle} />,
    })}</>;
  }

  switch (lessonId) {
    case 2:
      return <Lesson2Host {...p} render={renderLayout} />;
    case 3:
      return <Lesson3Host {...p} render={renderLayout} />;
    case 4:
      return <Lesson4Host {...p} render={renderLayout} />;
    case 5:
      return <Lesson5Host {...p} render={renderLayout} />;
    case 6:
      return <Lesson6Host {...p} render={renderLayout} />;
    case 7:
      return <Lesson7Host {...p} render={renderLayout} />;
    case 8:
      return <Lesson8Host {...p} render={renderLayout} />;
    case 9:
      return <Lesson9Host {...p} render={renderLayout} />;
    case 10:
      return <Lesson10Host {...p} render={renderLayout} />;
    case 11:
      return <Lesson11Host {...p} render={renderLayout} />;
    case 12:
      return <Lesson12Host {...p} render={renderLayout} />;
    case 13:
      return <Lesson13Host {...p} render={renderLayout} />;
    case 14:
      return <Lesson14Host {...p} render={renderLayout} />;
    case 15:
      return <Lesson15Host {...p} render={renderLayout} />;
    case 16:
      return <Lesson16Host {...p} render={renderLayout} />;
    case 17:
      return <Lesson17Host {...p} render={renderLayout} />;
    case 18:
      return <Lesson18Host {...p} render={renderLayout} />;
    case 19:
      return <Lesson19Host {...p} render={renderLayout} />;
    case 20:
      return <Lesson20Host {...p} render={renderLayout} />;
    case 21:
      return <Lesson21Host {...p} render={renderLayout} />;
    case 22:
      return <Lesson22Host {...p} render={renderLayout} />;
    case 23:
      return <Lesson23Host {...p} render={renderLayout} />;
    case 24:
      return <Lesson24Host {...p} render={renderLayout} />;
    case 25:
      return <Lesson25Host {...p} render={renderLayout} />;
    case 26:
      return <Lesson26Host {...p} render={renderLayout} />;
    case 27:
      return <Lesson27Host {...p} render={renderLayout} />;
    case 28:
      return <Lesson28Host {...p} render={renderLayout} />;
    case 29:
      return <Lesson29Host {...p} render={renderLayout} />;
    case 30:
      return <Lesson30Host {...p} render={renderLayout} />;
    case 31:
      return <Lesson31Host {...p} render={renderLayout} />;
    case 32:
      return <Lesson32Host {...p} render={renderLayout} />;
    case 33:
      return <Lesson33Host {...p} render={renderLayout} />;
    case 34:
      return <Lesson34Host {...p} render={renderLayout} />;
    case 35:
      return <Lesson35Host {...p} render={renderLayout} />;
    case 36:
      return <Lesson36Host {...p} render={renderLayout} />;
    case 37:
      return <Lesson37Host {...p} render={renderLayout} />;
    case 38:
      return <Lesson38Host {...p} render={renderLayout} />;
    case 39:
      return <Lesson39Host {...p} render={renderLayout} />;
    case 40:
      return <Lesson40Host {...p} render={renderLayout} />;
    case 41:
      return <Lesson41Host {...p} render={renderLayout} />;
    case 42:
      return <Lesson42Host {...p} render={renderLayout} />;
    case 43:
      return <Lesson43Host {...p} render={renderLayout} />;
    case 44:
      return <Lesson44Host {...p} render={renderLayout} />;
    case 45:
      return <Lesson45Host {...p} render={renderLayout} />;
    case 46:
      return <Lesson46Host {...p} render={renderLayout} />;
    case 47:
      return <Lesson47Host {...p} render={renderLayout} />;
    case 48:
      return <Lesson48Host {...p} render={renderLayout} />;
    case 49:
      return <Lesson49Host {...p} render={renderLayout} />;
    case 50:
      return <Lesson50Host {...p} render={renderLayout} />;
    case 51:
      return <Lesson51Host {...p} render={renderLayout} />;
    case 52:
      return <Lesson52Host {...p} render={renderLayout} />;
    case 53:
      return <Lesson53Host {...p} render={renderLayout} />;
    case 54:
      return <Lesson54Host {...p} render={renderLayout} />;
    case 55:
      return <Lesson55Host {...p} render={renderLayout} />;
    case 56:
      return <Lesson56Host {...p} render={renderLayout} />;
    default:
      return <Lesson1Host {...p} render={renderLayout} />;
  }
}

function currentView(): ActiveView {
  if (typeof window === 'undefined') return 'course';
  const p = new URLSearchParams(window.location.search);
  const tab = p.get('view');
  if (tab === 'tree' || tab === 'algorithms' || tab === 'foundations' || tab === 'lesson') return tab;
  return !p.has('step') && getLessonById(Number(p.get('lesson'))) ? 'lesson' : 'course';
}

export default function App() {
  const { progress, setActiveLesson, markChallengePassed, markCalculationPassed } = useProgress();
  const [view, setView] = useState<ActiveView>(currentView);
  const [selectedAlgoId, setSelectedAlgoId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return new URLSearchParams(window.location.search).get('algo');
  });
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  useEffect(() => {
    function restore() {
      const p = new URLSearchParams(window.location.search);
      const lesson = Number(p.get('lesson'));
      if (getLessonById(lesson)) setActiveLesson(lesson);
      setView(currentView());
      setSelectedAlgoId(p.get('algo'));
      setGlossaryOpen(false);
    }
    restore();
    window.addEventListener('popstate', restore);
    return () => window.removeEventListener('popstate', restore);
  }, [setActiveLesson]);

  function navigate(tab: ActiveView, id = progress.activeLessonId, algorithm = selectedAlgoId) {
    const url = new URL(window.location.href);
    // Keep a concrete lesson in the history entry even on a first visit without a query.
    if (view === 'lesson' && !url.searchParams.has('lesson')) {
      url.searchParams.set('lesson', String(progress.activeLessonId));
      history.replaceState(null, '', url);
    }
    url.searchParams.delete('step');
    if (tab === 'course') {
      url.searchParams.delete('lesson');
      url.searchParams.delete('view');
    } else {
      url.searchParams.set('lesson', String(id));
      if (tab === 'lesson') url.searchParams.delete('view');
      else url.searchParams.set('view', tab);
    }
    if (tab === 'algorithms' && algorithm) url.searchParams.set('algo', algorithm);
    else url.searchParams.delete('algo');
    if (url.href !== window.location.href) history.pushState(null, '', url);
    setActiveLesson(id);
    setView(tab);
    setGlossaryOpen(false);
    window.scrollTo({top:0,behavior:'instant'});
  }

  // Global Cmd/Ctrl + K shortcut for glossary drawer + event hook for Foundations Map view
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setGlossaryOpen((open) => !open);
      }
    }
    function onOpenFoundations() {
      navigate('foundations');
    }
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('open-foundations', onOpenFoundations);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('open-foundations', onOpenFoundations);
    };
  }, [view, progress.activeLessonId, selectedAlgoId]);

  function handleOpenLesson(id: number) {
    navigate('lesson',id);
  }

  function handleOpenAlgorithm(algoId: string) {
    setSelectedAlgoId(algoId);
    navigate('algorithms',progress.activeLessonId,algoId);
  }

  if (view === 'course') return <CourseView onCalculation={markCalculationPassed}
    progress={progress}
    browse={tab=>navigate(tab)}
    glossary={glossaryOpen}
    setGlossary={setGlossaryOpen}
    lesson={(id,openLesson)=><ActiveLessonHost key={id} guided lessonId={id}
      isPassed={progress.completedLessons.includes(id)}
      solved={progress.passedCalculations.includes(id)}
      onSolve={()=>markCalculationPassed(id)}
      onPass={()=>markChallengePassed(id)}
      onSelectLesson={openLesson}
      onOpenTree={()=>navigate('tree')}
      completedLessons={progress.completedLessons}
    />}
  />;

  return (
    <div className="min-h-screen bg-[#0A0E16] text-[#E6EBF5]">
      <TopBar
        activeView={view}
        onChangeView={tab=>navigate(tab)}
        onOpenGlossary={() => setGlossaryOpen(true)}
      />

      <main>
        {view === 'lesson' ? (
          <ActiveLessonHost
            key={`lesson-${progress.activeLessonId}`}
            lessonId={progress.activeLessonId}
            isPassed={progress.completedLessons.includes(progress.activeLessonId)}
            solved={progress.passedCalculations.includes(progress.activeLessonId)}
            onSolve={()=>markCalculationPassed(progress.activeLessonId)}
            onPass={() => markChallengePassed(progress.activeLessonId)}
            onSelectLesson={handleOpenLesson}
            onOpenTree={() => navigate('foundations')}
            completedLessons={progress.completedLessons}
          />
        ) : view === 'algorithms' ? (
          <AlgorithmsLabView
            initialAlgorithmId={selectedAlgoId}
            onOpenLesson={handleOpenLesson}
          />
        ) : view === 'foundations' ? (
          <FoundationsMapView
            passedCalculations={progress.passedCalculations}
            completedLessons={progress.completedLessons}
            onOpenLesson={handleOpenLesson}
            onOpenAlgorithm={handleOpenAlgorithm}
          />
        ) : (
          <SkillTreeView
            passedCalculations={progress.passedCalculations}
            completedLessons={progress.completedLessons}
            activeLessonId={progress.activeLessonId}
            onOpenLesson={handleOpenLesson}
          />
        )}
      </main>

      <GlossaryDrawer
        open={glossaryOpen}
        onClose={() => setGlossaryOpen(false)}
        onOpenLesson={handleOpenLesson}
        onOpenFoundations={() => navigate('foundations')}
      />
    </div>
  );
}
