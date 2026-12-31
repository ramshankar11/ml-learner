import { MathLesson } from './MathLessons';
import { ModelLesson } from './ModelLessons';
import { NeuralLesson } from './NeuralLessons';
import { ModernLesson } from './ModernLessons';

export function LessonVisual({id,n,description}:{id:number;n:number;description:string}){
  const Board=id<40?MathLesson:id<=70?ModelLesson:id<=102?NeuralLesson:ModernLesson;
  return <svg key={id} viewBox="0 0 340 198" role="img" aria-label={description}
    className="film-art derivation lesson-visual">
    <Board id={id} n={n}/>
  </svg>;
}
