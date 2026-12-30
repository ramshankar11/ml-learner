import { READINGS } from './courseConnections';
import type { CourseStep } from './course';

export const RECAP_STORAGE='intuition_atlas_recap_v1';
const intervals=[1,3,7,14,30];
export type Schedule=Record<string,{level:number; due:number}>;

// Local calendar days keep a review made at night eligible the next morning.
export function today(date=new Date()) {
  return Math.floor(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000);
}
export function parseSchedule(raw:string|null):Schedule {
  const result:Schedule={};
  try {
    const entries=JSON.parse(raw ?? '{}');
    for(const s of READINGS) {
      const value=entries?.[s.key];
      if(Number.isSafeInteger(value?.level)&&value.level>=0&&value.level<=intervals.length&&
        Number.isSafeInteger(value.due)&&value.due>=0)result[s.key]={level:value.level,due:value.due};
    }
  } catch { /* invalid storage */ }
  return result;
}

export function rate(schedule:Schedule,key:string,remembered:boolean,day=today()):Schedule {
  const prior=schedule[key];
  if(remembered && prior?.due>day)return schedule; // Same-day replays do not increase the interval.
  const level=remembered?Math.min((prior?.level??0)+1,intervals.length):0;
  return {...schedule,[key]:{level,due:day+(intervals[level-1]??0)}};
}

export function dueReadings(studied:string[], schedule:Schedule, day=today()) {
  const available=new Set(studied);
  const rank=(s:CourseStep)=>schedule[s.key]?.level===0?0:schedule[s.key]?1:2;
  return READINGS.filter(s=>(available.has(s.key)||schedule[s.key])&&(schedule[s.key]?.due??0)<=day)
    .sort((a,b)=>rank(a)-rank(b)||(schedule[a.key]?.due??0)-(schedule[b.key]?.due??0));
}
