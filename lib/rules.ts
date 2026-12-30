export const TODAY = '2027-01-11';
export const TARGET_DAYS = { POLICE_CERT: 10, APOSTILLE: 7, FINGERPRINT: 3 } as const;
export const STAGES = ['RECEIVED','DOCS_CHECKED','SUBMITTED','ISSUED','DELIVERED'] as const;
export type ActiveStage = typeof STAGES[number];
export type Service = keyof typeof TARGET_DAYS;
export function parseDate(value: string): Date { return new Date(`${value}T00:00:00.000Z`); }
export function addWorkingDays(start: string | Date, days: number): Date {
  const d = typeof start === 'string' ? parseDate(start) : new Date(start);
  let added = 0;
  while (added < days) { d.setUTCDate(d.getUTCDate()+1); const day=d.getUTCDay(); if(day!==0 && day!==6) added++; }
  return d;
}
export function dueDate(receivedOn: string | Date, service: Service): Date {
  const first = typeof receivedOn === 'string' ? parseDate(receivedOn) : new Date(receivedOn);
  // Day 1 is the first working day after receipt.
  return addWorkingDays(first, TARGET_DAYS[service]);
}
export function workingDaysBetween(from: string | Date, to: string | Date): number {
  const a = new Date(from), b = new Date(to); let count=0;
  for (const d=new Date(a); d<b; d.setUTCDate(d.getUTCDate()+1)) { const day=d.getUTCDay(); if(day!==0 && day!==6) count++; }
  return count;
}
export function riskStatus(order: {stage:string; receivedOn:Date|string; service:Service}, today=TODAY): 'DELIVERED'|'LATE'|'AT_RISK'|'ON_TRACK' {
  if(order.stage==='DELIVERED') return 'DELIVERED';
  if(order.stage==='ON_HOLD') return 'ON_TRACK';
  const due=dueDate(order.receivedOn,order.service); const now=parseDate(today);
  const diff=workingDaysBetween(now,due);
  if(due<now) return 'LATE';
  if(diff<=2) return 'AT_RISK';
  return 'ON_TRACK';
}
export function nextStage(stage: string): ActiveStage | null {
  const i=STAGES.indexOf(stage as ActiveStage); return i<0 || i===STAGES.length-1 ? null : STAGES[i+1];
}
export function canTransition(from:string,to:string): boolean { return nextStage(from)===to; }
export function prioritize<T extends {reference:string;stage:string;receivedOn:Date|string;service:Service;neededBy:Date|string|null}>(orders:T[], today=TODAY): T[] {
  const score=(o:T)=>{ const risk=riskStatus(o,today); const due=o.neededBy?workingDaysBetween(today,o.neededBy):99; const stage=STAGES.indexOf(o.stage as ActiveStage); return (risk==='LATE'?1000:risk==='AT_RISK'?500:0)+(o.neededBy?Math.max(0,20-due)*5:0)+(4-Math.max(0,stage))*10; };
  return [...orders].filter(o=>o.stage!=='DELIVERED'&&o.stage!=='ON_HOLD').sort((a,b)=>score(b)-score(a)).slice(0,10);
}
