"use client";
import { useState } from "react";

const votes = [
  {date:"2 Mar", topic:"Aggression against Ukraine", id:3959039, yes:141, no:5, abstain:35},
  {date:"24 Mar", topic:"Humanitarian consequences", id:3965954, yes:140, no:5, abstain:38},
  {date:"12 Oct", topic:"Territorial integrity", id:3990400, yes:143, no:5, abstain:35},
];

export default function VoteExplorer() {
  const [all, include] = useState(true);
  const data = votes.map(v => {
    const base = all ? 193 : v.yes + v.no;
    return {...v, base, share: (100*v.yes/base).toFixed(1) + "%"};
  });
  return <>
    <div className="filters" role="group" aria-label="Denominator">
      <button aria-pressed={all} onClick={() => include(true)}>All members</button>
      <button aria-pressed={!all} onClick={() => include(false)}>Yes and no only</button>
    </div>
    <div className="bench" aria-hidden="true">
      {data.map(v => <div key={v.id}>
        <div className="between"><strong>{v.date} · {v.topic}</strong><span>{v.share}</span></div>
        <div className="vote-bar"><div style={{width:v.share}} /></div>
      </div>)}
      <div className="between meta"><span>0%</span><span>Share voting yes</span><span>100%</span></div>
    </div>
    <p role="status">On 2 March, 141 yes votes divided by {data[0].base} gives {data[0].share}. {all ? "The denominator includes abstentions and absent or non-voting members." : "Excluding abstentions and non-voters increases the percentage without changing a single vote."}</p>
    <div className="table-scroll" tabIndex={0}>
      <table><caption>2022 votes · dates link to the UN Digital Library records</caption>
        <thead><tr>{["Date","Yes","No","Abstained","Non-voting","Base","Yes share"].map(t => <th key={t}>{t}</th>)}</tr></thead>
        <tbody>{data.map(v => <tr key={v.id}>
          <th scope="row"><a href={"https://digitallibrary.un.org/record/"+v.id+"?ln=en"}>{v.date} · {v.topic}</a></th>
          <td>{v.yes}</td><td>{v.no}</td><td>{v.abstain}</td><td>{193-v.yes-v.no-v.abstain}</td><td>{v.base}</td><td>{v.share}</td>
        </tr>)}</tbody>
      </table>
    </div>
  </>;
}
