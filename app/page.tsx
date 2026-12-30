import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { riskStatus,dueDate,TODAY,prioritize } from '@/lib/rules';
export const dynamic='force-dynamic';
export default async function Home({searchParams}:{searchParams:Promise<{stage?:string;risk?:string}>}){
 const filters=await searchParams; const orders=await prisma.order.findMany({orderBy:{receivedOn:'asc'}});
 const enriched=orders.map(o=>({...o,due:dueDate(o.receivedOn,o.service),risk:riskStatus(o,TODAY)}));
 const shown=enriched.filter(o=>(!filters.stage||o.stage===filters.stage)&&(!filters.risk||o.risk===filters.risk));
 const late=enriched.filter(o=>o.risk==='LATE').length, atRisk=enriched.filter(o=>o.risk==='AT_RISK').length;
 const priorities=prioritize(orders,TODAY);
 return <main className="shell"><header className="top"><div><div className="brand">PaperTrail</div><div className="muted">Operations workspace · Monday, 11 January 2027</div></div><Link className="btn secondary" href="/track">Customer tracking ↗</Link></header>
 <h1>Order overview</h1><p className="muted">Monitor document requests, deadlines and workflow progress.</p>
 <section className="stats"><div className="panel"><span className="muted">Open orders</span><strong>{orders.filter(o=>o.stage!=='DELIVERED').length}</strong></div><div className="panel"><span className="muted">Late</span><strong>{late}</strong></div><div className="panel"><span className="muted">At risk</span><strong>{atRisk}</strong></div><div className="panel"><span className="muted">Delivered</span><strong>{orders.filter(o=>o.stage==='DELIVERED').length}</strong></div></section>
 <section className="panel"><h2>Order list</h2><form className="toolbar"><select name="stage" defaultValue={filters.stage||''}><option value="">All stages</option>{['RECEIVED','DOCS_CHECKED','SUBMITTED','ISSUED','ON_HOLD','DELIVERED'].map(s=><option key={s}>{s}</option>)}</select><select name="risk" defaultValue={filters.risk||''}><option value="">All deadline statuses</option><option value="LATE">Late</option><option value="AT_RISK">At risk</option><option value="ON_TRACK">On track</option><option value="DELIVERED">Delivered</option></select><button className="btn">Apply filters</button><Link className="btn secondary" href="/">Clear</Link></form>
 <div className="tablewrap"><table><thead><tr><th>Reference / Customer</th><th>Service</th><th>Stage</th><th>Due date</th><th>Deadline</th><th></th></tr></thead><tbody>{shown.map(o=><tr key={o.id}><td><b>{o.reference}</b><br/><span className="muted">{o.customerName}</span></td><td>{o.service.replace('_',' ')}</td><td>{o.stage.replace('_',' ')}</td><td>{o.due.toISOString().slice(0,10)}</td><td><span className={`pill ${o.risk}`}>{o.risk.replace('_',' ')}</span></td><td><Link href={`/orders/${o.reference}`}>Open →</Link></td></tr>)}</tbody></table></div></section>
 <section className="panel" style={{marginTop:16}}><h2>Suggested work queue · Top 10</h2><p className="muted">A transparent heuristic prioritizes late work, near deadlines and earlier workflow stages. Review before assigning.</p>{priorities.map((o,i)=><span key={o.reference} className="pill" style={{margin:'4px 6px 4px 0'}}>{i+1}. {o.reference}</span>)}</section>
 </main>;
}
