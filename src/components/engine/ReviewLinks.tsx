import { getLessonById } from '../../data/curriculum';

export function ReviewLinks({ids, onOpenLesson}: {ids:number[];onOpenLesson:(id:number)=>void}) {
  return <div className="flex flex-wrap gap-2">
    {ids.map(id=><button key={id} type="button" onClick={()=>onOpenLesson(id)}
      className="text-xs rounded-lg border border-[#2b4260] px-2.5 py-2 text-[#a4cfff] hover:bg-[#17273c]">
      L{id} · {getLessonById(id)?.shortTitle}
    </button>)}
  </div>;
}
