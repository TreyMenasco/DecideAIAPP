'use client';
import { useMemo, useState } from 'react';
const prompts=['What decision is taking up more space than it deserves?','What would become easier if you chose today?','What are you quietly avoiding deciding?'];
type Answer={label:string;value:number};
export default function Home(){
 const [decision,setDecision]=useState(''); const [answers,setAnswers]=useState<Answer[]>([{label:'Energy',value:7},{label:'Impact',value:8},{label:'Reversible',value:6}]); const [done,setDone]=useState(false); const [promptIndex,setPromptIndex]=useState(0);
 const confidence=useMemo(()=>Math.round(answers.reduce((sum,item)=>sum+item.value,0)/answers.length*10),[answers]);
 const updateValue=(index:number,value:number)=>setAnswers(current=>current.map((item,i)=>i===index?{...item,value}:item));
 const reset=()=>{setDecision('');setAnswers([{label:'Energy',value:7},{label:'Impact',value:8},{label:'Reversible',value:6}]);setDone(false);setPromptIndex(current=>(current+1)%prompts.length)};
 return <main className="shell">
  <nav className="nav"><a className="brand" href="#top" aria-label="Decide home"><span>→</span> decide</a><p>Your next move, made clear.</p><button className="ghost" onClick={reset}>Start over</button></nav>
  <section className="hero" id="top"><div className="eyebrow"><span className="pulse"/> 3 minute decision sprint</div><h1>Less circling.<br/><em>More moving.</em></h1><p className="lede">Name the choice. Check it against what matters. Leave with one honest next step.</p></section>
  <section className="workspace" aria-label="Decision sprint"><div className="step-marker">01 <span/> 03</div>
   <div className="question-panel"><label htmlFor="decision">{prompts[promptIndex]}</label><textarea id="decision" value={decision} onChange={e=>{setDecision(e.target.value);setDone(false)}} placeholder="e.g. Should I pitch the idea this week?" maxLength={140}/><div className="counter">{decision.length} / 140</div></div>
   <div className="criteria"><div className="criteria-heading"><div><span>02</span><h2>Gut-check the choice</h2></div><p>Don’t overthink it. Slide toward your first instinct.</p></div>
    {answers.map((item,index)=><div className="slider-row" key={item.label}><label htmlFor={`range-${index}`}>{item.label}</label><input id={`range-${index}`} type="range" min="1" max="10" value={item.value} onChange={e=>{updateValue(index,Number(e.target.value));setDone(false)}} style={{'--value':`${(item.value-1)/9*100}%`} as React.CSSProperties}/><output>{item.value}</output></div>)}
   </div>
   <div className="finish"><div className="score"><span>{confidence}%</span><small>signal strength</small></div><button className="primary" disabled={!decision.trim()} onClick={()=>setDone(true)}>Find my next move <span>↗</span></button></div>
   {done&&<div className="result" role="status"><div className="result-kicker">Your next move</div><h2>Run the smallest real-world test.</h2><p>Before tomorrow ends, spend 15 minutes taking one reversible step toward “{decision.trim()}” — send the message, sketch the first version, or put a date on the calendar.</p><button onClick={()=>navigator.clipboard?.writeText(`My next move: Before tomorrow ends, take one reversible step toward “${decision.trim()}”.`)}>Copy commitment</button></div>}
  </section><footer><span>One choice at a time.</span><span>Made for momentum.</span></footer>
 </main>
}
