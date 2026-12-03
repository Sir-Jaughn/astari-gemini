import { roleGuides } from "../rules-guide.js";

export default function PlayGuide() {
  return <section className="play-guide panel" aria-labelledby="play-guide-title">
    <p className="eyebrow">PLAY WITH CONFIDENCE</p>
    <h2 id="play-guide-title">Know your role. Know your next step.</h2>
    <p>Choose what you want to do, check its cost and requirements, roll if needed, then record the result. Item cards now separate the effect from the steps for using it.</p>
    <div className="role-guide-grid">{([['crew','Operator'],['ai','AI core'],['overseer','Overseer']] as const).map(([key,title])=><details key={key}>
      <summary>{title}</summary><dl>{roleGuides[key].map(([label,text])=><div key={label}><dt>{label}</dt><dd>{text}</dd></div>)}</dl>
    </details>)}</div>
    <details><summary>Understand the terms on a card</summary><dl className="rules-glossary">
      <dt>HP / Vitality</dt><dd>The body’s current health. Healing stops at your maximum; it does not erase Wounds or injury conditions unless stated.</dd>
      <dt>Integrity / Bandwidth</dt><dd>An AI’s health and program resource. A body’s medicine and stims do not restore either.</dd>
      <dt>Focus</dt><dd>The resource spent on Operator abilities. Restoring Focus does not automatically restore health.</dd>
      <dt>TN / degrees</dt><dd>TN is the target number for a test. Degrees measure a successful result; apply the chosen dice method and the action’s stated degree benefits.</dd>
      <dt>Action / Operation / Reaction</dt><dd>These are turn costs. Read the listed timing and use the combat rules; an item does not give extra actions unless it says so.</dd>
      <dt>Engaged / Near / Far</dt><dd>Range bands. Engaged means within reach. Use the combat range table for Near and Far; a sensor feed does not change physical range.</dd>
      <dt>Equipment and components</dt><dd>A carried item, worn armor, installed implant and mounted ship component are different. Check installation, slots, power and requirements before using the effect.</dd>
      <dt>Automatic / manual</dt><dd>A personal supply’s Use button applies its listed recovery or stim bonus. Most skill, ability, support and component effects require resolving the roll and recording the outcome yourself.</dd>
    </dl></details>
    <div className="play-guide-links"><a href="#characters">Prepare your character</a><a href="#compendium">Look up an effect</a><a href="#shop">Find stims and treatments</a></div>
  </section>;
}
