import PlayGuide from "./PlayGuide";
import OrbitalDisplay from "./OrbitalDisplay";
export default function RulebookView() {
  return (
    <section
      id={"rulebook-view"}
      className={"book-layout"}
      aria-label={"Rulebook"}
    >
      {"\n      "}
      <aside className={"book-index"}>
        <p className="book-index-title"><span>FIELD GUIDE</span><span>01 / INDEX</span></p>
        {"\n        "}
        <button
          type={"button"}
          id={"index-toggle"}
          className={"index-toggle"}
          aria-controls={"book-contents"}
          aria-expanded={"false"}
        >
          {"Rulebook contents "}
          <span aria-hidden={"true"}>{"⌄"}</span>
        </button>
        {"\n        "}
        <nav id={"book-contents"} aria-label={"Rulebook contents"}>
          {"\n          "}
          <a className={"index-home"} href={"#rulebook"} aria-current={"page"}>
            {"Overview"}
          </a>
          {"\n          "}
          <details open>
            <summary>{"Core rules"}</summary>
            <a href={"#tests"}>{"The d100 test"}</a>
            <a href={"#foundry"}>{"Play in Foundry"}</a>
            <a href={"#vision-and-fog"}>{"Vision and fog"}</a>
            <a href={"#atlas"}>{"Galaxy Atlas"}</a>
            <a href={"#ep-integration"}>
              {"Optional Eclipse Phase integration"}
            </a>
            <a href={"#crew-build"}>{"Create an Operator"}</a>
            <a href={"#crew-skills"}>{"Operator skills"}</a>
            <a href={"#ranks"}>{"Levels and recovery"}</a>
            <a href={"#combat"}>{"Combat rulebook"}</a>
            <a href={"#injury"}>{"Injury conditions and travel"}</a>
          </details>
          <details>
            <summary>{"AI rules"}</summary>
            <a href={"#ai-build"}>{"Create an AI character"}</a>
            <a href={"#modes"}>{"Companion and Overwatch"}</a>
            <a href={"#hacks"}>{"Intrusion and defense"}</a>
            <a href={"#targets"}>{"What you can control"}</a>
            <a href={"#rivalry"}>{"Rival AIs and crew conflict"}</a>
          </details>
          <details>
            <summary>{"Operator classes"}</summary>
            <a href={"#void-ranger"}>{"Void Ranger"}</a>
            <a href={"#fleet-steward"}>{"Fleet Steward"}</a>
            <a href={"#vanguard"}>{"Vanguard"}</a>
            <a href={"#operative"}>{"Operative"}</a>
            <a href={"#psion"}>{"Psion"}</a>
            <a href={"#ace"}>{"Ace"}</a>
            <a href={"#engineer"}>{"Engineer"}</a>
            <a href={"#field-medic"}>{"Field Medic"}</a>
            <a href={"#envoy"}>{"Envoy"}</a>
            <a href={"#technomancer"}>{"Technomancer"}</a>
            <a href={"#void-adept"}>{"Void Adept"}</a>
          </details>
          <details>
            <summary>{"AI classes"}</summary>
            <a href={"#operator"}>{"AI Operator"}</a>
            <a href={"#wayfinder"}>{"Wayfinder"}</a>
            <a href={"#archivist"}>{"Archivist"}</a>
            <a href={"#rescue-marshal"}>{"Rescue Marshal"}</a>
            <a href={"#signal-custodian"}>{"Signal Custodian"}</a>
            <a href={"#sentinel"}>{"Sentinel"}</a>
            <a href={"#tactician"}>{"Tactician"}</a>
            <a href={"#empath"}>{"Empath"}</a>
          </details>
          <details>
            <summary>{"Powers"}</summary>
            <a href={"#spells"}>{"Open techniques and void spells"}</a>
            <a href={"#tech-library"}>{"Technomancy and rituals"}</a>
            <a href={"#ai-advanced"}>{"Shared AI programs"}</a>
          </details>
          <details>
            <summary>{"Equipment"}</summary>
            <a href={"#weapons"}>{"Weapons and ammunition"}</a>
            <a href={"#gear"}>{"Armor gear and implants"}</a>
            <a href={"#vehicles"}>{"Vehicles drones and hazards"}</a>
          </details>
          <details>
            <summary>{"Game master"}</summary>
            <a href={"#gm"}>{"Running Gemini"}</a>
            <a href={"#adversaries"}>{"Adversaries and devices"}</a>
          </details>
          <details>
            <summary>{"Starter mission"}</summary>
            <a href={"#mission"}>{"Blackout at Halo Nine"}</a>
            <a href={"#mission-end"}>{"Resolving Halo Nine"}</a>
          </details>
          <details>
            <summary>{"Table reference"}</summary>
            <a href={"#quickref"}>{"Quick reference and records"}</a>
          </details>
          <details>
            <summary>{"References"}</summary>
            <a href={"#references"}>{"Design references"}</a>
          </details>
          {"\n        "}
        </nav>
        {"\n      "}
      </aside>
      {"\n      "}
      <div className={"reading"}>
        {"\n        "}
        <div id={"welcome"}>
          {"\n          "}
          <section className={"hero"} aria-labelledby={"home-title"}>
            <OrbitalDisplay />
            {"\n            "}
            {"\n            "}
            <div className={"hero-inner"}>
              {"\n              "}
              <p className={"eyebrow"}>{"THE OSIRIS CAMPAIGN / FIELD GUIDE"}</p>
              {"\n              "}
              <h1 id={"home-title"}>Your next chapter<br/><em>starts in orbit.</em></h1>
              {"\n              "}
              <p>
                {
                  "Play an Operator or an independent AI among the orbital stations of Neris and Veyra."
                }
              </p>
              {"\n              "}
              <div className={"hero-actions"}>
                {"\n                "}
                <a className={"button primary"} href={"#contracts"}>
                  {"Find contracts →"}
                </a>
                <a className={"button ghost"} href={"#tests"}>
                  {"Learn the rules"}
                </a>
                {"\n                "}
                <a className={"button ghost"} href={"#characters"}>
                  {"Open character sheets"}
                </a>
                {"\n              "}
              </div>
              {"\n            "}
            </div>
            {"\n          "}
          </section>
          {"\n          "}
          <PlayGuide />
          <section className={"start-grid"} aria-label={"Start playing"}>
            <a className={"start-card"} href={"#quickref"}>
              <strong>{"Your first session"}</strong>
              <span>
                {
                  "Create a character, prepare an action and make your first roll."
                }
              </span>
              <i aria-hidden={"true"}>{"→"}</i>
            </a>
            {"\n            "}
            <a className={"start-card"} href={"#crew-build"}>
              <strong>{"Build an Operator"}</strong>
              <span>
                {"Choose a class and follow its subclass through level 20."}
              </span>
              <i aria-hidden={"true"}>{"→"}</i>
            </a>
            {"\n            "}
            <a className={"start-card"} href={"#modes"}>
              <strong>{"Companion and Overwatch"}</strong>
              <span>
                {"Support the Operators or take control of a machine."}
              </span>
              <i aria-hidden={"true"}>{"→"}</i>
            </a>
            {"\n            "}
            <a className={"start-card"} href={"#mission"}>
              <strong>{"Blackout at Halo Nine"}</strong>
              <span>{"Start with the rank 1 mission."}</span>
              <i aria-hidden={"true"}>{"→"}</i>
            </a>
            {"\n          "}
          </section>
          {"\n          "}
          <p className={"home-note"}>
            {"Set up with one GM and two to five players. "}
            <a href={"#quickref"}>{"Open the table reference"}</a>
            {" or "}
            <a href={"#foundry"}>{"play in Foundry"}</a>
            {"."}
          </p>
          {"\n        "}
        </div>
        {"\n        "}
        <div id={"rule-pages"}>
          <article className={"article"} data-chapter={"vision-and-fog"} hidden>
            <p className={"eyebrow"}>{"GM GUIDE"}</p>
            <h1 id={"vision-and-fog"} tabIndex={-1}>
              {"Vision and fog"}
            </h1>
            <div className={"prose"}>
              <p>
                {"Open the eye button in "}
                <strong>{"GM Command"}</strong>
                {" or choose "}
                <strong>{"Lighting Controls → Vision & fog"}</strong>
                {
                  ". The header identifies the viewed scene and level. Only a GM can use this panel."
                }
              </p>
              {"\n"}
              <ol>
                {"\n"}
                <li>
                  <strong>{"Scene."}</strong>
                  {" Choose "}
                  <strong>{"Edit scene visibility"}</strong>
                  {". Turn on "}
                  <strong>{"Require token vision"}</strong>
                  {". Choose "}
                  <strong>{"Individual memory"}</strong>
                  {" for a separate exploration record per player. Choose "}
                  <strong>{"Shared memory"}</strong>
                  {" to share explored areas across the party, or "}
                  <strong>{"Current sight only"}</strong>
                  {
                    " to hide areas again when line of sight is lost. Previously explored areas can show a dim map after a door closes."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Token."}</strong>
                  {
                    " Give the player Owner access to their Operator or AI. Choose its "
                  }
                  <strong>{"placed token"}</strong>
                  {" and select "}
                  <strong>{"Edit sight → Provides token vision"}</strong>
                  {
                    ". New Operator and AI prototypes start with sight enabled. Edit the "
                  }
                  <strong>{"prototype"}</strong>
                  {
                    " to affect future placements. To repair several existing tokens on one deck, select them and click "
                  }
                  <strong>{"Enable selected"}</strong>
                  {"."}
                </li>
                {"\n"}
                <li>
                  <strong>{"Light."}</strong>
                  {
                    " Basic vision with range 0 sees illuminated areas. Place an ambient light inside the room or enable global illumination. For a character who can see in darkness, set a positive sight range in scene units. To limit distant lit areas, adjust light perception as well. Use "
                  }
                  <strong>{"Vision modes and detection"}</strong>
                  {" to inspect special senses."}
                </li>
                {"\n"}
                <li>
                  <strong>{"Walls and levels."}</strong>
                  {" Open "}
                  <strong>{"Configure levels"}</strong>
                  {
                    " and assign each map to its floor. Place the token and walls on the intended level and check elevation or Wall Height bounds if used. A wall with no level restriction may affect multiple floors. Select segments with the wall selection tool, then choose "
                  }
                  <strong>
                    {"Change sight restriction → Block at the first wall"}
                  </strong>
                  {
                    ". Join their endpoints so sight cannot pass through a gap. This changes sight only. Set the wall’s light restriction too if light should stop at it."
                  }
                </li>
                {"\n"}
              </ol>
              {"\n"}
              <table>
                <thead>
                  <tr>
                    <th>{"What is on the map"}</th>
                    <th>{"What to check"}</th>
                  </tr>
                </thead>
                <tbody>
                  {"\n"}
                  <tr>
                    <td>{"Solid room wall"}</td>
                    <td>
                      {
                        "Use first-wall blocking and both directions for an opaque bulkhead."
                      }
                    </td>
                  </tr>
                  {"\n"}
                  <tr>
                    <td>{"Terrain or environmental obstacle"}</td>
                    <td>
                      {
                        "Limited sight allows a view through the first boundary and stops at the second. Give a single segment first-wall blocking to hide the room behind it. An image or region on its own may need an actual Wall on the same level."
                      }
                    </td>
                  </tr>
                  {"\n"}
                  <tr>
                    <td>{"Door or window"}</td>
                    <td>
                      {
                        "An open door lets sight through. Close it for the test. Keep a window’s proximity setting if you want players to see through it only when close."
                      }
                    </td>
                  </tr>
                  {"\n"}
                  <tr>
                    <td>{"Another deck"}</td>
                    <td>
                      {
                        "Check the token’s assigned level, wall level membership, elevation bounds and the level’s visibility of other levels. For a floor or ceiling made with a Levels 7 tile, also review that tile’s Block Sight and Movement setting."
                      }
                    </td>
                  </tr>
                  {"\n"}
                </tbody>
              </table>
              {"\n"}
              <h3>{"Check exactly what one player can see"}</h3>
              {"\n"}
              <p>
                {
                  "Use a player account with one owned test character. Observer or Owner access to other sighted tokens can supply other viewpoints. Disabling one token’s sight removes that source. Check other tokens, light sources that grant vision, detection modes and shared exploration if the player still sees an unexpected area. The unrestricted GM view is different from a player’s view."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"GM manages token sight"}</strong>
                {
                  " is enabled by default under Astari’s world settings. It reserves ordinary edits to token and prototype sight and detection modes for GMs. The panel’s "
                }
                <strong>{"Player permissions"}</strong>
                {
                  " button opens Foundry’s role settings, including permission to configure tokens. "
                }
                <strong>{"Reset explored fog"}</strong>
                {
                  " asks before erasing the current scene’s saved exploration for every player and level."
                }
              </p>
              {"\n"}
              <h3>{"Try the Osiris test decks"}</h3>
              {"\n"}
              <p>
                {"Open "}
                <strong>{"GM tools → Create two-deck test scene"}</strong>
                {". In Scenes, open "}
                <strong>{"Osiris · Vision test decks"}</strong>
                {
                  ". Place a player-owned token in the lower airlock, left of the central bulkhead. Both rooms have local lights. From the player account, the airlock should be visible and the cargo bay hidden. Open the middle door to reveal the view through it. Close the door, then compare the dim explored map with current token visibility. Choose "
                }
                <strong>{"Current sight only"}</strong>
                {
                  " to compare. Place the token on the upper relay level at 33 ft and repeat. The upper door is a grid square farther north."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#foundry"}>{"Play in Foundry"}</a>
            </nav>
          </article>
          <article className={"article"} data-chapter={"ep-integration"} hidden>
            <p className={"eyebrow"}>{"OSIRIS"}</p>
            <h1 id={"ep-integration"} tabIndex={-1}>
              {"Optional Eclipse Phase integration"}
            </h1>
            <div className={"prose"}>
              <h2>{"Optional Eclipse Phase 2e integration"}</h2>
              <p>
                {"Use Foundry Virtual Tabletop 14 with the "}
                <a
                  href={"https://foundryvtt.com/packages/eclipsephase"}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Eclipse Phase 2e system"}
                </a>
                {" version 2.7 or later. Copy the "}
                <code>{"astari-gemini"}</code>
                {" module folder into "}
                <code>{"Data/modules"}</code>
                {
                  " in your Foundry User Data folder, restart Foundry, and enable "
                }
                <strong>{"Astari Gemini"}</strong>
                {
                  " in the world's Manage Modules screen. Create or open an Eclipse Phase Character or NPC and click "
                }
                <strong>{"Astari Gemini"}</strong>
                {
                  " in its sheet header. The package's README covers installation and the fallback macro."
                }
              </p>
              {"\n"}
              <p>
                {"Create an Operator or AI profile from the panel, or use "}
                <strong>{"Import profile"}</strong>
                {" with a JSON file made by the browser sheet's "}
                <strong>{"Export"}</strong>
                {
                  " button. The profile saves on the Foundry actor. To take a Foundry profile back to the browser, export it from the actor's panel and import it into "
                }
                <a href={"#crew-build"}>{"the browser character tools"}</a>
                {"."}
              </p>
              {"\n"}
              <h2>{"Which rules to use at the table"}</h2>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"In play"}</th>
                      <th scope={"col"}>{"Rule to use"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Character advancement"}</td>
                      <td>
                        {
                          "Use Astari levels 1–20, classes, subclasses and AI specializations. The Gemini panel shows the path features you have earned."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Gemini actions and abilities"}</td>
                      <td>
                        {
                          "Make Gemini skill checks using your attribute plus training. Foundry adds applicable Eclipse Phase modifiers and lets you spend its native pools in the check dialog or on the result card."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Weapons and bodies"}</td>
                      <td>
                        {
                          "Use the Eclipse Phase sheet for weapons, targeted attacks and defenses, damage, armor, stress, wounds, trauma, Psi, body changes and the normal recharge procedure. Open the Astari class chapter for original abilities and use their action and resource costs. The GM applies situational class damage and effects."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Companion and Overwatch"}</td>
                      <td>
                        {
                          "Play the AI as its own actor. Use Gemini Bandwidth, Integrity, Focus and Confidence for Gemini abilities. On a native long recharge, Focus and Bandwidth refill, Confidence rises to at least 1, and an operative AI restores Integrity."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Aiding the crew"}</td>
                      <td>
                        {
                          "The AI chooses a recipient and sends Aim Link, Aim Brief or Reassure. Accept the offer on the recipient's Gemini panel. Armed aim adds +10 to the next eligible gun, melee or pilot check. Clear it if its time window passes. Track reactions, declared maneuvers and connection range at the table."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Read the percentile dice"}</h2>
              {"\n"}
              <p>
                {"In the browser dice roller choose "}
                <strong>{"Eclipse Phase 2e"}</strong>
                {" to practice the same roll faces. Read "}
                <code>{"00"}</code>
                {" as automatic success and "}
                <code>{"99"}</code>
                {
                  " as automatic failure. Other doubles are critical successes or failures depending on whether the target number was met. On regular successes, high rolls earn superior results. Native Foundry rolls offer pool options such as flip-flop or improving the outcome. The browser mode resolves the roll immediately."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Eclipse Phase result"}</th>
                      <th scope={"col"}>
                        {"Astari degrees for programs and intrusion"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Ordinary success"}</td>
                      <td>{"1 degree"}</td>
                    </tr>
                    <tr>
                      <td>{"Superior success"}</td>
                      <td>{"2 degrees"}</td>
                    </tr>
                    <tr>
                      <td>
                        {"Double superior, critical or automatic success"}
                      </td>
                      <td>{"3 degrees"}</td>
                    </tr>
                    <tr>
                      <td>{"Failure"}</td>
                      <td>{"0 degrees"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {
                  "For a Gemini opposed test, a successful result beats a failure. Among successes, automatic success beats critical success, critical beats regular, and then the higher roll wins. An equal result favors the defender. This is the procedure for Gemini actions such as intrusion. Use the Eclipse Phase system's normal procedure for its native combat rolls."
                }
              </p>
              {"\n"}
              <h2>{"Hack a device in Foundry"}</h2>
              {"\n"}
              <ol>
                <li>
                  {"Open "}
                  <strong>{"Network"}</strong>
                  {
                    " on the acting character. The GM gives the device its name, zone, Security and possible outputs. Optionally link it to a Foundry actor, such as a drone or turret. Use a hardline or an available network route and declare your operation."
                  }
                </li>
                <li>
                  {
                    "Roll through the native Eclipse Phase dialog. The Gemini panel charges 1 Bandwidth or Focus after a completed roll. After any native pool spend, enter the opposing Firewall or Engineering result if someone defended, then click "
                  }
                  <strong>{"Resolve"}</strong>
                  {
                    ". For tracked hacks choose a result visible to the acting player."
                  }
                </li>
                <li>
                  {
                    "A foothold enables Command and Seize. In this mode a final "
                  }
                  <code>{"99"}</code>
                  {
                    " adds 2 Trace. Other failed hacks add 1, as does a successful Seize against Security 3. At 2 Trace the network alarms. At 3 it clears your access to the zone and an AI loses 2 Integrity. Reset the zone at the end of the scene or after an authorized reset."
                  }
                </li>
                <li>
                  {
                    "The panel tracks your current Control. A successful Seize gives one Drive with two degrees or two Drives with three degrees. Use them on later turns. Open a linked asset's native sheet for attacks or movement. The GM adjudicates outputs and Purge and can clear a device's recorded foothold on its operator's panel."
                  }
                </li>
              </ol>
              {"\n"}
              <p>
                {"Read the "}
                <a
                  href={
                    "https://eclipsephase.github.io/en/03/00-game-mechanics.html"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Eclipse Phase 2e rules"}
                </a>
                {" and the documentation for "}
                <a
                  href={"https://github.com/Artemystra/eclipsephase"}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Artemystra's Foundry system"}
                </a>
                {
                  ". Eclipse Phase was created by Rob Boyle and Brian Cross and published by Posthuman Studios."
                }
              </p>
            </div>
          </article>
          <article className={"article"} data-chapter={"rescue-marshal"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Organize evacuation around people, pressure and time. Mark a route, count who has passed and keep a safe compartment available for those still waiting."
              }
            </p>
            <h1 id={"rescue-marshal"} tabIndex={-1}>
              {"Rescue Marshal"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Guide an evacuation from a shell, shipboard console or working relay. You can reach people by voice and use equipment only where you have a working connection."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 13 + Resolve bonus. Bandwidth 5. Train three of Evacuation, Pressure Systems, Telemetry, Scan, Command and Engineering."
                }
              </p>
              <p>
                <strong>{"Protocol · Muster call."}</strong>
                {
                  " Once per scene, call up an accessible muster register. Learn the last confirmed station of one missing passenger or crew member."
                }
              </p>
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Passage Lead"}
                open
              >
                <summary>{"Passage Lead"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Track evacuees and guide them between safe points. A missed headcount matters as much as a blocked door."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene use Evacuation to move one willing civilian group through a safe exit as your Operation over a working link. At level 3, once per scene after a successful Evacuation check, give one ally +10 on a follow-up check for the same objective. At level 5, once per job, reroll a failed Evacuation check. Keep the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Extended reach."}</strong>
                    {
                      " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross training."}</strong>
                    {
                      " Once per scene an ally on your working link may use your Evacuation target for one check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second team."}</strong>
                    {
                      " Your level 3 benefit can aid a second ally on the same objective."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last reserve."}</strong>
                    {
                      " Once per job move two willing groups on one successful Evacuation check."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Seal Keeper"}
              >
                <summary>{"Seal Keeper"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep a refuge separated from a failing compartment and tell rescuers when it is safe to open a passage."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene identify an intact pressure boundary with a successful Pressure Systems check. The next ally to cross gains one bonus die. At level 3, once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective. At level 5, once per job, reroll a failed Pressure Systems check. Keep the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Extended reach."}</strong>
                    {
                      " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross training."}</strong>
                    {
                      " Once per scene an ally on your working link may use your Pressure Systems target for one check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second team."}</strong>
                    {
                      " Your level 3 benefit can aid a second ally on the same objective."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last reserve."}</strong>
                    {
                      " Once per job a successful Pressure Systems check keeps a damaged compartment habitable for three rounds."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Count Them In"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Evacuation. On success learn who is missing from a group on a live feed and give one searcher +10 to locate them this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Buddy Check"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Choose two willing people on your working relay. Roll Evacuation. On success, if one moves to safety this round the other may follow immediately as their Move."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Triage Tags"}</strong>
                {
                  " (Level 2 · Operation · 1 Bandwidth). Roll Telemetry using an accessible triage feed. On success identify the most urgent case and give the next ally who treats them +10 on that check."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Hold the Seal"}</strong>
                {
                  " (Level 5 · Operation · 2 Bandwidth). Roll Pressure Systems using a linked bulkhead sensor. On success keep the passage usable until the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Refuge Line"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Spend an Operation marking a route through an explored zone. On a successful Evacuation check, up to three allies gain a bonus die on their first crossing this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Borrowed Air"}</strong>
                {
                  " (Level 12 · Operation · 2 Bandwidth). Roll Pressure Systems at a working life-support panel. On success extend a connected refuge’s remaining air by two rounds. Once per refuge per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Last Shuttle"}</strong>
                {
                  " (Level 16 · Operation · 3 Bandwidth). Once per job, roll Evacuation beside a ready transport. On success, everyone willing at its boarding point can embark together before the next hazard acts."
                }
              </p>
              {"\n"}
            </div>
          </article>
          {"\n"}
          <article
            className={"article"}
            data-chapter={"legacy-rescue-marshal"}
            hidden
          >
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Organize evacuation around people, pressure and time. Mark a route, count who has passed and keep a safe compartment available for those still waiting."
              }
            </p>
            <h1 id={"legacy-rescue-marshal"} tabIndex={-1}>
              {"Rescue Marshal (legacy Operator)"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Lead an evacuation, account for the missing and hold a refuge together under pressure."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 13 + Body bonus. Focus 5. Train three of Evacuation, Pressure Systems, Rescue, Medicine, Command and EVA."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Passage Lead or Seal Keeper."}</strong>
                {
                  " Your level 1 subclass choice grants the opening feature described below."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Passage Lead"}
                open
              >
                <summary>{"Passage Lead"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Track evacuees and guide them between safe points. A missed headcount matters as much as a blocked door."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene use Evacuation to move one willing civilian group through a safe exit as your Action. At level 3, gain "
                    }
                    <strong>{"Practiced response"}</strong>
                    {
                      ". Once per scene after a successful Evacuation check, give one ally +10 on a follow-up check for the same objective. At level 5, gain "
                    }
                    <strong>{"Fallback"}</strong>
                    {
                      ". Once per job, reroll a failed Evacuation check. Keep the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Extended reach."}</strong>
                    {
                      " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross training."}</strong>
                    {
                      " Once per scene an ally at your position may use your Evacuation target for one check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second team."}</strong>
                    {
                      " Your level 3 benefit can aid a second ally on the same objective."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last reserve."}</strong>
                    {
                      " Once per job move two willing groups on one successful Evacuation check."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Seal Keeper"}
              >
                <summary>{"Seal Keeper"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep a refuge separated from a failing compartment and tell rescuers when it is safe to open a passage."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene identify an intact pressure boundary with a successful Pressure Systems check. The next ally to cross gains one bonus die. At level 3, gain "
                    }
                    <strong>{"Practiced response"}</strong>
                    {
                      ". Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective. At level 5, gain "
                    }
                    <strong>{"Fallback"}</strong>
                    {
                      ". Once per job, reroll a failed Pressure Systems check. Keep the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Extended reach."}</strong>
                    {
                      " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross training."}</strong>
                    {
                      " Once per scene an ally at your position may use your Pressure Systems target for one check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second team."}</strong>
                    {
                      " Your level 3 benefit can aid a second ally on the same objective."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last reserve."}</strong>
                    {
                      " Once per job a successful Pressure Systems check keeps a damaged compartment habitable for three rounds."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              <p>
                <strong>{"Count Them In"}</strong>
                {
                  " (Level 1 · Action · 1 Focus). Roll Evacuation. On success learn who is missing from a visible group and give one searcher +10 to locate them this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Buddy Check"}</strong>
                {
                  " (Level 1 · Action · 1 Focus). Choose two willing people in your zone. Roll Evacuation. On success, if one moves to safety this round the other may follow immediately as their Move."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Triage Tags"}</strong>
                {
                  " (Level 2 · Action · 1 Focus). Roll Medicine while examining a group. On success identify the most urgent case and give the next ally who treats them +10 on that check."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Hold the Seal"}</strong>
                {
                  " (Level 5 · Action · 2 Focus). Roll Pressure Systems at a bulkhead. On success keep the passage usable until the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Refuge Line"}</strong>
                {
                  " (Level 8 · Action · 2 Focus). Spend an Action marking a route through an explored zone. On a successful Evacuation check, up to three allies gain a bonus die on their first crossing this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Borrowed Air"}</strong>
                {
                  " (Level 12 · Action · 2 Focus). Roll Pressure Systems at a working life-support panel. On success extend a connected refuge’s remaining air by two rounds. Once per refuge per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Last Shuttle"}</strong>
                {
                  " (Level 16 · Action · 3 Focus). Once per job, roll Evacuation beside a ready transport. On success, everyone willing at its boarding point can embark together before the next hazard acts."
                }
              </p>
            </div>
          </article>
          <article
            className={"article"}
            data-chapter={"signal-custodian"}
            hidden
          >
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Tell a reliable report from a convincing imitation. Compare the timing and provenance of feeds before the field crew acts on an order."
              }
            </p>
            <h1 id={"signal-custodian"} tabIndex={-1}>
              {"Signal Custodian"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Compare feeds and keep a reliable record when allies receive conflicting reports."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 10 + Resolve bonus. Bandwidth 7. Train three of Feed Correlation, Link Scheduling, Scan, Routing, Analysis and Failover."
                }
              </p>
              <p>
                <strong>{"Protocol · Witness clock."}</strong>
                {
                  " Once per scene, timestamp one feed you can receive. If part of that recording later changes, you can identify the first altered frame."
                }
              </p>
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Witness Array"}
                open
              >
                <summary>{"Witness Array"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Cross-check independent feeds and identify which observation can support a decision."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene use two accessible feeds to pinpoint one moving contact on a successful Feed Correlation check. At level 3, once per scene after a successful Feed Correlation check, give one ally +10 on a follow-up check for the same objective. At level 5, once per job, reroll a failed Feed Correlation check. Keep the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Extended reach."}</strong>
                    {
                      " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross training."}</strong>
                    {
                      " Once per scene an ally at your position may use your Feed Correlation target for one check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second team."}</strong>
                    {
                      " Your level 3 benefit can aid a second ally on the same objective."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last reserve."}</strong>
                    {
                      " Once per job trace two contacts for three rounds while both feeds remain live."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Relay Cantor"}
              >
                <summary>{"Relay Cantor"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep messages intelligible across unreliable relays and sequence competing transmissions."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene preserve one allied transmission when a relay goes offline if a second reachable relay exists. At level 3, once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective. At level 5, once per job, reroll a failed Link Scheduling check. Keep the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Extended reach."}</strong>
                    {
                      " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross training."}</strong>
                    {
                      " Once per scene an ally at your position may use your Link Scheduling target for one check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second team."}</strong>
                    {
                      " Your level 3 benefit can aid a second ally on the same objective."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last reserve."}</strong>
                    {
                      " Once per job maintain communications for the whole team through a working alternate relay for three rounds."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Timestamp Match"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Feed Correlation against scene difficulty. On success the GM identifies one mismatch between two accessible feeds."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Relay Handoff"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Choose an allied sender and two accessible relays. On a successful Link Scheduling check, the sender can change between those relays once this scene and keep their current transmission."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Missing Frame"}</strong>
                {
                  " (Level 2 · Operation · 1 Bandwidth). Roll Feed Correlation on a recording you can access. On success the GM reveals where its first interruption occurred and roughly how long it lasted."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Priority Window"}</strong>
                {
                  " (Level 5 · Operation · 2 Bandwidth). Roll Link Scheduling. On success one ally on an active relay gains a bonus die to their next communication check this round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Quiet Channel"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Roll Link Scheduling. On success reserve one working channel for two allies. Each receives +10 on their next coordination check over that channel this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Second Witness"}</strong>
                {
                  " (Level 12 · Operation · 2 Bandwidth). When one allied sensor goes dark, roll Feed Correlation. On success a second reachable sensor tracks the same subject until the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Emergency Broadcast"}</strong>
                {
                  " (Level 16 · Operation · 3 Bandwidth). Once per job, roll Link Scheduling at a working relay. On success every connected ally receives one short instruction and a bonus die on their first check to carry it out this round."
                }
              </p>
              {"\n"}
            </div>
          </article>
          <article className={"article"} data-chapter={"void-ranger"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Take responsibility for the route beyond reliable charts. On approach, pick the last safe beacon. At the wreck, mark an exit the rest of the crew can follow."
              }
            </p>
            <h1 id={"void-ranger"} tabIndex={-1}>
              {"Void Ranger"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Guide crews across broken hulls and unmarked approaches. Your work begins where the last beacon goes dark."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 13 + Body bonus. Focus 5. Train three of Navigation, EVA, Survival, Pilot, Notice and Rescue."
                }
              </p>
              <p>
                <strong>{"Signature · Survey mark."}</strong>
                {
                  " Once per scene, after you successfully chart a crossing, name one ally who can see your mark. They gain +10 on their next check to cross the same hazard this scene."
                }
              </p>
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Beacon Warden"}
                open
              >
                <summary>{"Beacon Warden"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Maintain a chain of reliable signals so a crew can find its way home through unreliable space."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Navigation check to mark a safe approach. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Navigation check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Navigation target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Navigation check to mark a safe approach as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Wreck Diver"}
              >
                <summary>{"Wreck Diver"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Read the hazards of a drifting hull, enter it and bring the team back with what it came for."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on an EVA check to extract a drifting survivor. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed EVA check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your EVA target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful EVA check to extract a drifting survivor as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Field survey"}</strong>
                {
                  " (Level 1 · Action · 1 Focus). Roll Navigation. On success, mark a safe approach and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Tether recovery"}</strong>
                {
                  " (Level 1 · Action · 1 Focus). Roll EVA. On success, extract a drifting survivor and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
            </div>
          </article>
          <article className={"article"} data-chapter={"fleet-steward"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Keep several crews moving as one operation. When two ships need the same berth, decide who enters first and who can provide cover or supplies."
              }
            </p>
            <h1 id={"fleet-steward"} tabIndex={-1}>
              {"Fleet Steward"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Keep ships supplied and crews accounted for. In a crowded port, a missing berth can cost as much as a damaged drive."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 12 + Body bonus. Focus 6. Train three of Command, Fabrication, Engineering, Influence, Medicine and Protocol."
                }
              </p>
              <p>
                <strong>{"Signature · Manifest seal."}</strong>
                {
                  " Once per port visit, spend a minute checking a willing ship’s manifest. Learn which listed crate or berth will miss its transfer without intervention."
                }
              </p>
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Convoy Marshal"}
                open
              >
                <summary>{"Convoy Marshal"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep scattered ships in formation and choose which escort answers a threat."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Command check to coordinate a convoy. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Command check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Command target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Command check to coordinate a convoy as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Dockmaster"}>
                <summary>{"Dockmaster"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Turn a crowded berth into an orderly transfer. Match arriving ships with repairs, cargo space and crews."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Fabrication check to restore a damaged berth. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Fabrication check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Fabrication target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Fabrication check to restore a damaged berth as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Convoy signal"}</strong>
                {
                  " (Level 1 · Action · 1 Focus). Roll Command. On success, coordinate a convoy and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Service rotation"}</strong>
                {
                  " (Level 1 · Action · 1 Focus). Roll Fabrication. On success, restore a damaged berth and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
            </div>
          </article>
          <article className={"article"} data-chapter={"wayfinder"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Test a route against live telemetry. When the plotted course stops matching the sky, give the pilot a new bearing and explain the uncertainty."
              }
            </p>
            <h1 id={"wayfinder"} tabIndex={-1}>
              {"Wayfinder"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Find a safe bearing in noisy telemetry and guide allied ships across uncertain routes."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 9 + Resolve bonus. Bandwidth 7. Train three of Sensor Fusion, Routing, Scan, Pilot, Simulation and Telemetry."
                }
              </p>
              <p>
                <strong>{"Protocol · Bearing lock."}</strong>
                {
                  " Once per leg, mark a known beacon on a working sensor feed. Until the leg ends, you can tell whether your craft is moving toward or away from it."
                }
              </p>
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Echo Cartographer"}
                open
              >
                <summary>{"Echo Cartographer"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Reconstruct a route from weak echoes when ordinary navigation marks disappear."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Sensor Fusion check to map a sensor shadow. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Sensor Fusion check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Sensor Fusion target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Sensor Fusion check to map a sensor shadow as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Route Weaver"}
              >
                <summary>{"Route Weaver"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Link several viable bearings into a passage and feed the pilot a replacement when one leg closes."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Routing check to guide traffic through a relay. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Routing check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Routing target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Routing check to guide traffic through a relay as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Echo sweep"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Sensor Fusion. On success, map a sensor shadow and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Relay handoff"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Routing. On success, guide traffic through a relay and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
            </div>
          </article>
          <article className={"article"} data-chapter={"archivist"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Preserve evidence that will still make sense after the mission. Track the source, compare independent records and explain what you can actually establish."
              }
            </p>
            <h1 id={"archivist"} tabIndex={-1}>
              {"Archivist"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Rebuild lost records and keep a second copy of the memories a station needs to survive."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 10 + Resolve bonus. Bandwidth 6. Train three of Data Integrity, Failover, Analysis, Translation, Encryption and Digital Forensics."
                }
              </p>
              <p>
                <strong>{"Protocol · Last good copy."}</strong>
                {
                  " Once per scene, preserve a short record you can already read. You can replay that copy intact after the original terminal goes offline."
                }
              </p>
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Archive Custodian"}
                open
              >
                <summary>{"Archive Custodian"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Preserve the origin and integrity of evidence so later crews can establish what actually happened."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Data Integrity check to recover a damaged record. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Data Integrity check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Data Integrity target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Data Integrity check to recover a damaged record as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-specialization={"Mirror Core"}
              >
                <summary>{"Mirror Core"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Compare independent copies of a record and recover the part one version has lost."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, gain +10 on a Failover check to restore a lost subsystem. At level 3, after that check succeeds, give an ally +10 on their next check toward the same task. At level 5, once per job, reroll a failed Failover check. Keep the second roll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Remote guidance."}</strong>
                    {
                      " Your second station benefit can reach an ally at a connected relay."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Cross-training."}</strong>
                    {
                      " Once per scene, an ally at your station can use your Failover target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Coordinated watch."}</strong>
                    {
                      " Second station can assist two allies working on the same task."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master watch."}</strong>
                    {
                      " Once per job, treat a successful Failover check to restore a lost subsystem as having two additional degrees."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Memory stitch"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Data Integrity. On success, recover a damaged record and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Standby image"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Failover. On success, restore a lost subsystem and give a nearby ally +10 to follow up before the end of the next round."
                }
              </p>
              {"\n"}
            </div>
          </article>
          <article className={"article"} data-chapter={"tests"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"tests"} tabIndex={-1}>
              {"The d100 test"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Roll when the outcome is uncertain and failure would matter. The GM states the goal, skill, difficulty and likely consequence before you roll. Routine tasks within your abilities succeed. An impossible attempt needs a change in approach."
                }
              </p>
              {"\n"}
              <h2>{"Set the target number"}</h2>
              {"\n"}
              <p>
                <strong>
                  {
                    "Target number (TN) = attribute + skill bonus + difficulty + other modifiers."
                  }
                </strong>
                {
                  " After applying modifiers, limit the TN to 5–95. Roll two d10s as tens and ones. A 0 and 7 is 07. Double zero is 100. A roll at or below the TN succeeds."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Difficulty"}</th>
                      <th scope={"col"}>{"Mod."}</th>
                      <th scope={"col"}>{"When to use it"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Favorable"}</td>
                      <td>{"+20"}</td>
                      <td>{"A suited repair in a pressurized workshop"}</td>
                    </tr>
                    <tr>
                      <td>{"Standard"}</td>
                      <td>{"+0"}</td>
                      <td>{"A routine repair under meaningful pressure"}</td>
                    </tr>
                    <tr>
                      <td>{"Pressured"}</td>
                      <td>{"−10"}</td>
                      <td>{"A repair while heat alarms fill the workshop"}</td>
                    </tr>
                    <tr>
                      <td>{"Hard"}</td>
                      <td>{"−20"}</td>
                      <td>{"A repair with improvised parts in vacuum"}</td>
                    </tr>
                    <tr>
                      <td>{"Extreme"}</td>
                      <td>{"−30"}</td>
                      <td>
                        {"A repair on a tumbling hull during a debris storm"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {
                  "Apply each named bonus once. Positive situational bonuses together add at most +30, apart from favorable difficulty and skill training. Use only one "
                }
                <strong>{"Aid"}</strong>
                {
                  " bonus per roll. Choose which offered Aid you accept before its provider spends a reaction or resource. Other bonuses, such as Aim and Confidence, can combine with Aid within the cap."
                }
              </p>
              {"\n"}
              <h2>{"Read the result"}</h2>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Roll outcome"}</th>
                      <th scope={"col"}>{"Result"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Successful by 0–19"}</td>
                      <td>{"1 degree"}</td>
                    </tr>
                    <tr>
                      <td>{"Successful by 20–39"}</td>
                      <td>{"2 degrees"}</td>
                    </tr>
                    <tr>
                      <td>{"Successful by 40 or more"}</td>
                      <td>{"3 degrees"}</td>
                    </tr>
                    <tr>
                      <td>{"Natural 01–05"}</td>
                      <td>{"3 degrees"}</td>
                    </tr>
                    <tr>
                      <td>{"Above TN"}</td>
                      <td>{"Failure"}</td>
                    </tr>
                    <tr>
                      <td>{"Natural 96–100"}</td>
                      <td>{"Failure with a complication"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {"Margin is TN minus the roll. In an "}
                <strong>{"opposed test"}</strong>
                {
                  ", each side rolls once. A success beats a failure. More degrees wins between successes, then higher margin. A tie or two failures favor the defender or leave the situation as it was. An ordinary attack uses a single roll against the attack TN."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Complications"}</strong>
                {
                  " follow the scene. A weapon can run dry, a repair can use up a component, or a witness can call security. If a rule already gives a specific complication, use that result. A repeat attempt requires a changed approach, meaningful time spent, or a new risk."
                }
              </p>
              {"\n"}
              <blockquote>
                {
                  "A trained engineer with Mind 45 has Engineering 60. Under pressure, the TN is 50. A roll of 27 succeeds by 23 and earns 2 degrees. If someone actively opposes it with 1 degree, the engineer wins."
                }
              </blockquote>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a className={"next"} href={"#foundry"}>
                {"Play in Foundry →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"foundry"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"foundry"} tabIndex={-1}>
              {"Play in Foundry"}
            </h1>
            <div className={"prose"}>
              <h2>{"Start Osiris in Foundry"}</h2>
              <ol>
                <li>
                  {
                    "At Setup, close the world. Install the versioned ZIP by extracting its astari-gemini-d100 folder into Data/systems. Restart Foundry and select Astari Gemini d100 for your world."
                  }
                </li>
                <li>
                  {
                    "In Actors, create an Operator, AI, or New Overseer. Give each player Owner access to their character and assign it in user configuration."
                  }
                </li>
                <li>
                  {
                    "Drag the actors onto the scene. For a Companion, set its host in AI Links. Open Skills and roll Notice or Scan. Choose standard, bonus, or penalty dice. In Classic, 100 is the highest face. The optional Eclipse rules display that face as 00."
                  }
                </li>
                <li>
                  {
                    "Open Fleet Operations → Overwatch / Overseer and add the Osiris hangar exercise. The GM sets the patrol route and connects a door if a real scene wall should open. The Overseer takes a station and contests the camera, the Companion offers support, and the Operator chooses how to cross. Use combat initiative from 1 to 100."
                  }
                </li>
              </ol>
              {"\n"}
              <p>
                <a href={"#vision-and-fog"}>
                  {"Set up token vision, walls and fog"}
                </a>
              </p>
              <h3>{"Test one token’s view"}</h3>
              <p>
                {"Open "}
                <b>{"GM Command → Vision & fog → Dynamic lighting"}</b>
                {
                  " on the intended scene. Apply the scene preset, then open the token’s sight settings. For a character who needs a lamp, use Basic Vision with a sight range of 0 and light perception enabled. Use a placed token on the same level as the light."
                }
              </p>
              <p>
                {"Use "}
                <b>{"Place lights"}</b>
                {
                  " to drag an ambient light inside a room. Draw an ordinary wall with both sight and light restrictions around the room. Close the door. On Token Controls, click just that character, or choose it in the console and press "
                }
                <b>{"Preview token POV"}</b>
                {
                  ". Move between the lit room and the dark corridor, then open the door. Release the token to restore the GM overview."
                }
              </p>
              <p>
                {
                  "Assign each light, wall and token to the intended floor. Repeat upstairs with the downstairs door closed. For a player check, use an account that owns only the test character and check its explored memory separately. Fog Weaver’s "
                }
                <b>{"Enable Manual Fog Control"}</b>
                {
                  " pauses exploration from token movement while active. Switch it off in module settings for an automatically explored scene. Better Fog of War can supply the unexplored image on each level."
                }
              </p>
              <h2>{"Import a ship design"}</h2>
              <p>
                {
                  "Open Ship Design, select a hull and choose a numbered section to fit modules. Export Actor JSON. In Foundry, create an Actor of type SHIP and use Import Data on its directory entry. The ship sheet supports the same section and condition controls. Print / PDF opens an illustrated ship record for saving through your browser."
                }
              </p>
              <h2>{"Modules and the hotbar"}</h2>
              <p>
                {
                  "The Astari system can run on its own. DAE 14.0.22 displays its own certification warning for this system. In Manage Modules the GM can disable DAE for this world if the group does not use it. To test DAE, use a copy of the world and its Untested Systems setting. Astari does not claim DAE certification. Keep Advanced Macros and Dice Tray configured to your preference. The Astari Macro table on either HUD uses native Macro documents. An unassigned key is an empty slot: drag a macro from the table to assign it."
                }
              </p>
              <h3>{"Pazindor token hotbar"}</h3>
              <p>
                {
                  "Select one owned token and switch the hotbar to token mode. Drag a weapon, ability or program from that character’s sheet to a slot. A click uses it with that character. Drag a macro from the Astari macro table to run it from a slot. The three dice controls open a standard, bonus or penalty roll. A direct compendium item drop opens its reference sheet. To spend ammunition or Focus, first add the item to the character."
                }
              </p>
              <h2>{"Playing an Overseer"}</h2>
              <p>
                {
                  "An Overseer is a player character. Choose an Operator sheet for physical attributes, Vitality and Focus, or an AI sheet for processing attributes, Integrity and Bandwidth. On the sheet choose the Overseer mission role and enter a character form such as Person, Robot, AI, Android, or your own description. A robot can use either sheet. Class, level, and the AI’s link mode are separate choices."
                }
              </p>
              <p>
                {
                  "Sensor fusion, Route overlay, and Relay recovery use the character’s normal d100 checks and action timing. From a ship or fixed station, the Overseer can contest a GM-connected system. A GM can apply a winning linked map effect from the chat card."
                }
              </p>
              <h2>{"Set up your Foundry world"}</h2>
              {"\n"}
              <h2>{"Astari Gemini game system"}</h2>
              <p>
                {
                  "Install Astari Gemini d100 v0.21.0 as a game system in Foundry VTT 14. Open the "
                }
                <strong>{"Operator Skills"}</strong>
                {" and "}
                <strong>{"AI Skills"}</strong>
                {
                  " packs under Astari Gemini. The player HUD shows resources, opens the matching Skill Library, and rolls initiative for an owned combatant. Use one d100 for initiative, with the highest score first."
                }
              </p>
              {"\n"}
              <p>
                {"On a character sheet, select "}
                <strong>{"Edit Stats"}</strong>
                {
                  " to set current resources and maximums or restore class-based maximums. Operators have "
                }
                <strong>{"Actions"}</strong>
                {" and AI have "}
                <strong>{"Programs"}</strong>
                {". Open "}
                <strong>{"Device Access"}</strong>
                {
                  " from Operator Actions or AI Links when a scene uses hackable devices."
                }
              </p>
              {"\n"}
              <p>
                {
                  "The GM Command HUD shows the current and next turns. Use it to add selected tokens, roll outstanding initiatives, and advance the encounter. In a Foundry weapon sheet, use "
                }
                <strong>{"Artwork path or URL"}</strong>
                {" or "}
                <strong>{"Browse images"}</strong>
                {", then save the item. In this HTML, open "}
                <a href={"#characters"}>{"Characters"}</a>
                {" and select "}
                <strong>{"Create weapon"}</strong>
                {" to add an image link or choose a file."}
              </p>
              {"\n"}
              <h2>{"Take a turn from the HUD"}</h2>
              {"\n"}
              <p>
                {
                  "Pin up to six skills, weapons, or actions. Operators track Move, Action, and Reaction. AI track Operation and Reaction independently, including when they share their Operator’s initiative. Click a spent marker to undo it. A new round restores each marker."
                }
              </p>
              {"\n"}
              <p>
                {
                  "Set a Companion’s host to its Operator’s name or Foundry actor UUID. Operators can roll Firearms, Melee and Pilot directly. In Foundry, an AI can send support separately before a roll. Initiative uses one straight d100 for each independent slot. A linked Companion follows its host on the same score."
                }
              </p>
              {"\n"}
              <p>
                {
                  "In Foundry, the GM can configure a scene clock and reveal it to players. In this HTML, open "
                }
                <a href={"#mission"}>{"GM Mission"}</a>
                {
                  " to choose the roster, run the four-segment Vent clock, and add scene devices. Players at the same browser can offer and accept Aim Link in the dice roller."
                }
              </p>
              {"\n"}
              <p>
                <a href={"#ep-integration"}>
                  {"Optional Eclipse Phase integration"}
                </a>
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#tests"}>{"← The d100 test"}</a>
              <a className={"next"} href={"#crew-build"}>
                {"Create an Operator →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"crew-build"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"crew-build"} tabIndex={-1}>
              {"Create an Operator"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Every player chooses an Operator or an AI character. Operators explore, fight and negotiate through a body. An AI character can join one as a Companion or support the team in Overwatch. The pair has two players, each responsible for their own actions."
                }
              </p>
              {"\n"}
              <h2>{"Build in six steps"}</h2>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Assign attributes."}</strong>
                  {
                    " Place 45, 40, 35, 30 and 25 across Body, Reflex, Mind, Will and Presence. Use each value once. An attribute bonus is its tens digit, so Body 45 gives a Body bonus of 4. Scores express your approach. Body is force and stamina, Reflex is speed and precision, Mind is observation and expertise, Will is resolve and channeling, and Presence is social influence."
                  }
                </li>
                <li>
                  <strong>{"Pick a class and subclass."}</strong>
                  {
                    " Take the class signature and your subclass’s level 1 feature. Train three distinct skills from the class list. Learn two level 1 abilities from your class or the open techniques. Technomancers and Void Adepts can choose from their additional lists."
                  }
                </li>
                <li>
                  <strong>{"Pick a background."}</strong>
                  {
                    " Train its two skills and record the contact. Replace each duplicate training with any untrained crew skill. You begin with five Trained skills."
                  }
                </li>
                <li>
                  <strong>{"Record your tracks."}</strong>
                  {
                    " Maximum Vitality is the class base plus your Body bonus. Start at full Vitality and Focus with Confidence 1. Move is 20 ft. Record Armor from your worn suit and both remaining shots and magazine size for each gun."
                  }
                </li>
                <li>
                  <strong>{"Take your kit."}</strong>
                  {
                    " Add the class kit, 100 credits (Cr), a commlink, and one spare reload for each starting gun. Guns start loaded. Add a weapon or tool of your choice only if you buy it or your class grants it."
                  }
                </li>
                <li>
                  <strong>{"Name your stakes."}</strong>
                  {
                    " Name an Operator you trust, a debt or promise, and a place you want to return to. If you pair with an AI, decide where it resides and what you each want from the partnership."
                  }
                </li>
              </ol>
              <h3>{"Learning Operator abilities"}</h3>
              <p>
                {
                  "At level 1 choose two level-1 abilities from your class or the open list. Signatures and subclass features are granted separately. Gain one additional ability slot at levels 2, 4, 6, 8, 12 and 16, for a maximum of eight. You may leave a slot open. In Actions, choose an eligible technique at or below your level. Remove a learned technique before replacing it."
                }
              </p>
              <h3>{"Skill training"}</h3>
              <p>
                {
                  "Start with three class skills and two background skills. On the Skills tab, select Trained (+15), Expert (+25) or Master (+35). Promotion frees the previous tier slot. The base limits are five Trained, three Expert and two Master. At Operator levels 5, 10, 15 and 20 gain one additional Trained slot, reaching six, seven, eight and nine respectively. Use it for any untrained Operator check. Example: at level 5 train Notice, or promote a trained skill to Expert if that tier has room and train another skill in the freed slot."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Background"}</th>
                      <th scope={"col"}>{"Train"}</th>
                      <th scope={"col"}>{"Starting contact"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Ring Dockhand"}</td>
                      <td>{"Athletics, Engineering"}</td>
                      <td>
                        {"A shift supervisor who knows maintenance routes"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Frontier Scout"}</td>
                      <td>{"Survival, Notice"}</td>
                      <td>{"A surveyor who trades in current route charts"}</td>
                    </tr>
                    <tr>
                      <td>{"Clinic Runner"}</td>
                      <td>{"Medicine, Empathy"}</td>
                      <td>{"A medic who can find treatment or supplies"}</td>
                    </tr>
                    <tr>
                      <td>{"Freight Broker"}</td>
                      <td>{"Streetwise, Influence"}</td>
                      <td>
                        {"A hauler willing to risk one unregistered cargo"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Signal Auditor"}</td>
                      <td>{"Investigation, Intrusion"}</td>
                      <td>
                        {"An inspector who can confirm old access records"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Observatory Acolyte"}</td>
                      <td>{"Science, Discipline"}</td>
                      <td>{"A scholar studying the first anomalies"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <blockquote>
                {
                  "For a level 1 vanguard with Body 45 and class Vitality 15, record 19 Vitality. If Reflex is 40 and Firearms is Trained, the usual Firearms TN is 55."
                }
              </blockquote>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#foundry"}>{"← Play in Foundry"}</a>
              <a className={"next"} href={"#crew-skills"}>
                {"Operator skills →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"crew-skills"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"crew-skills"} tabIndex={-1}>
              {"Operator skills"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Attribute values apply to every skill in their group. Record an ordinary TN beside frequently used skills. Training adds +15, Expert adds +25, and Master adds +35. Those bonuses replace each other. An Untrained skill uses the attribute alone. A specific action may require training or gear to be possible in the scene."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Skill"}</th>
                      <th scope={"col"}>{"Attribute"}</th>
                      <th scope={"col"}>{"Typical use"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Athletics"}</td>
                      <td>{"Body"}</td>
                      <td>{"Climb a shaft, grapple, force a hatch"}</td>
                    </tr>
                    <tr>
                      <td>{"Brawl"}</td>
                      <td>{"Body"}</td>
                      <td>
                        {"Fight unarmed, shove with an improvised strike"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Endure"}</td>
                      <td>{"Body"}</td>
                      <td>{"Resist exertion, poison and physical collapse"}</td>
                    </tr>
                    <tr>
                      <td>{"Firearms"}</td>
                      <td>{"Reflex"}</td>
                      <td>{"Aim and fire personal ranged weapons"}</td>
                    </tr>
                    <tr>
                      <td>{"Melee"}</td>
                      <td>{"Reflex"}</td>
                      <td>{"Attack with blades and powered hand weapons"}</td>
                    </tr>
                    <tr>
                      <td>{"Pilot"}</td>
                      <td>{"Reflex"}</td>
                      <td>
                        {
                          "Fly a craft, drive a rover or perform a risky maneuver"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Stealth"}</td>
                      <td>{"Reflex"}</td>
                      <td>{"Stay unseen, hide or shadow someone"}</td>
                    </tr>
                    <tr>
                      <td>{"Sleight"}</td>
                      <td>{"Reflex"}</td>
                      <td>
                        {"Palm a chip, lift a key or work a delicate mechanism"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Engineering"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Fix machines, install a hardline, defend connected gear"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Intrusion"}</td>
                      <td>{"Mind"}</td>
                      <td>{"Breach and command reachable digital systems"}</td>
                    </tr>
                    <tr>
                      <td>{"Investigation"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Reconstruct an event from records or physical evidence"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Medicine"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {"Treat injury, identify a toxin, stabilize a casualty"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Notice"}</td>
                      <td>{"Mind"}</td>
                      <td>{"Spot movement, find an ambush"}</td>
                    </tr>
                    <tr>
                      <td>{"Science"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Analyze anomalies, radiation, materials and organisms"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Survival"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Navigate uncharted terrain, plan shelter or ration supplies"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Channel"}</td>
                      <td>{"Will"}</td>
                      <td>{"Shape technomancy, spells and gravity effects"}</td>
                    </tr>
                    <tr>
                      <td>{"Discipline"}</td>
                      <td>{"Will"}</td>
                      <td>
                        {
                          "Act through fear, resist coercive and psychic effects"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Command"}</td>
                      <td>{"Presence"}</td>
                      <td>
                        {"Coordinate others under pressure or direct a group"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Empathy"}</td>
                      <td>{"Presence"}</td>
                      <td>{"Read motives and calm a willing person"}</td>
                    </tr>
                    <tr>
                      <td>{"Influence"}</td>
                      <td>{"Presence"}</td>
                      <td>
                        {"Negotiate a deal or appeal to shared interests"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Deceive"}</td>
                      <td>{"Presence"}</td>
                      <td>{"Bluff, impersonate or conceal an intention"}</td>
                    </tr>
                    <tr>
                      <td>{"Streetwise"}</td>
                      <td>{"Presence"}</td>
                      <td>{"Find contacts, contraband and local factions"}</td>
                    </tr>
                    <tr>
                      <td>{"EVA"}</td>
                      <td>{"Reflex"}</td>
                      <td>
                        {
                          "Maneuver a suit, manage a tether, or cross exposed hull in microgravity"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Fabrication"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Make a part or tool from materials using a workshop or field kit"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Navigation"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Chart a transit, calculate an intercept, or find a safe route through debris"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Security"}</td>
                      <td>{"Reflex"}</td>
                      <td>
                        {
                          "Bypass a mechanical lock or neutralize a physical tripwire"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Tactics"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Study sight lines, identify an ambush, or plan a coordinated approach"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Attunement"}</td>
                      <td>{"Will"}</td>
                      <td>
                        {
                          "Sense the source, intensity, or pattern of an anomalous signal"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Rescue"}</td>
                      <td>{"Body"}</td>
                      <td>
                        {
                          "Move a casualty out of danger with a carry, drag, or harness"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Tracking"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Follow a trail across physical terrain using marks and patterns"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Remote Handling"}</td>
                      <td>{"Reflex"}</td>
                      <td>
                        {
                          "Use manual controls to guide cranes, tugs, or industrial manipulators"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Demolitions"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Plan controlled cuts and the safe use of breaching charges"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Triage"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {
                          "Sort injuries by urgency and choose the safest treatment order"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Protocol"}</td>
                      <td>{"Presence"}</td>
                      <td>
                        {
                          "Navigate official procedure, credentials and emergency jurisdiction"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Warding"}</td>
                      <td>{"Will"}</td>
                      <td>
                        {
                          "Prepare or assess a protective pattern against an anomalous effect"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Anchor Sense"}</td>
                      <td>{"Will"}</td>
                      <td>
                        {
                          "Maintain orientation when supernatural effects distort gravity or direction"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Pressure Systems"}</td>
                      <td>{"Mind"}</td>
                      <td>
                        {"Read the pressure differential across a hatch."}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Evacuation"}</td>
                      <td>{"Presence"}</td>
                      <td>
                        {"Coordinate people moving through a threatened zone."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                <strong>{"Which skill applies?"}</strong>
                {
                  " Name the approach. For a jammed hatch, Athletics pries it open, Engineering removes the jam, and Intrusion makes its powered latch cycle if you can reach its controller. The GM sets a different cost or risk for each approach."
                }
              </p>
              <p>
                <strong>{"Training limits."}</strong>
                {
                  " Each sheet has five Trained, three Expert and two Master slots. Moving a skill to a new rank releases its old slot."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#crew-build"}>{"← Create an Operator"}</a>
              <a className={"next"} href={"#ranks"}>
                {"Levels and recovery →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"ranks"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"ranks"} tabIndex={-1}>
              {"Levels and recovery"}
            </h1>
            <div className={"prose"}>
              <h2>{"Field team and Overseer"}</h2>
              <p>
                {"An "}
                <strong>{"Operator"}</strong>
                {" acts through a physical body. An "}
                <strong>{"AI"}</strong>
                {
                  " is a digital character with its own core, skills and programs. Either can take the "
                }
                <strong>{"Overseer"}</strong>
                {" mission role, also called "}
                <strong>{"Overwatcher"}</strong>
                {
                  ". The role keeps the crew informed from a ship, van or other station. Use Sensor fusion to read a friendly feed, Route overlay to guide an ally, and Relay recovery to restore contact. Device actions still use the normal access and range rules."
                }
              </p>
              <p>
                <strong>{"Deployment"}</strong>
                {
                  " records where the Overseer works. An Operator may leave the station in their own body. An AI names an available Operator body or physical shell before deploying. Record it with the GM, choose Field, and return to Station when the team extracts. The character keeps their class, resources and mission role. An AI’s "
                }
                <strong>{"Overwatch link mode"}</strong>
                {" describes how its core connects to the mission network."}
              </p>
              <h2>{"Resources and advancement"}</h2>
              <dl>
                <dt>
                  <strong>{"Vitality"}</strong>
                </dt>
                <dd>
                  {
                    "An Operator’s capacity to stay on their feet. Damage reduces it. At zero, follow the Downed rules. Start with class Vitality plus the tens digit of Body, then add 2 maximum Vitality per level after first."
                  }
                </dd>
                <dt>
                  <strong>{"Focus"}</strong>
                </dt>
                <dd>
                  {
                    "The energy spent on Operator techniques. Deduct a technique’s printed cost. Maximum Focus starts at the class value and grows at the reserve milestones."
                  }
                </dd>
                <dt>
                  <strong>{"Confidence"}</strong>
                </dt>
                <dd>
                  {
                    "An Operator’s composure. Spend 1 before a roll for +10, or spend it on an action that lists a Confidence cost. Start with 1, normally to a maximum of 3."
                  }
                </dd>
                <dt>
                  <strong>{"Integrity and Bandwidth"}</strong>
                </dt>
                <dd>
                  {
                    "Integrity keeps an AI core online. Its starting bonus comes from Resolve. Bandwidth pays for programs and operations. They use the same health and reserve level progression as Vitality and Focus."
                  }
                </dd>
                <dt>
                  <strong>{"Mission clock"}</strong>
                </dt>
                <dd>
                  {
                    "A shared countdown or progress track. Give it a concrete outcome such as “Vent opens,” and tick one segment when a trigger occurs. At the last segment that event happens. Reveal it on the player HUD when the crew can observe it."
                  }
                </dd>
              </dl>
              <p>
                {
                  "Change Level on the sheet to recalculate capacity. The sheet carries spent resources forward. A character at zero health stays down until recovered. At each attribute milestone choose one attribute for +5. An older sheet with a previously earned award is marked “Already recorded” so its existing scores are preserved. Use Edit Stats to set current resources or set the maximum at the current level. Later level gains build on that value."
                }
              </p>
              <h2>{"Wallet, bank and credit card"}</h2>
              <p>
                {
                  "Each character keeps cash in a wallet and savings in a bank account. Record mission pay as earnings, then deposit what you want to keep in the bank. The card spends banked credits and can be frozen between missions. The HTML bank pays a 3% annual base rate plus an account bonus of 0–15% per year. Every 30 campaign days it credits one twelfth of the annual rate on the closing balance and restarts the cycle at day 0. The bonus in effect at cycle close applies. Whole credits are posted and fractional credits carry forward. At 1,000 Cr, a 3% base plus a 9% bonus earns 10 Cr for one cycle. In Foundry the bank follows world time."
                }
              </p>
              <h2>{"Equipment grades and refits"}</h2>
              <p>
                {
                  "Ordinary equipment progresses through Crude, Regular, Rare, Industrial and Military. Compare damage, protection, uses or fitting performance at the grade shown in the compendium. Upgrade one owned item by paying the difference to the next grade. Archeo-tech is a separate class of relic. Every relic has one fixed grade. Relics are recovered on missions or awarded by the GM. Shops do not sell them. A ship can reinstall a recovered fitting from its reserve bay. An item’s listed skill training or fittings are prerequisites for using its benefit."
                }
              </p>
              <p>
                <strong>{"Industrial grade."}</strong>
                {
                  " This is heavy-duty equipment for ship crews, workshops and field stations. Its list price is 1.85 times the Regular price. Industrial tools grant +12 to the listed task. Industrial and Military armor each have one additional slot. An Industrial ship fitting loses 17% condition per damage step and grants +12 to one crew test per scene while online. In the Compendium, select Industrial and check Stock grade only to find equipment normally issued at this grade."
                }
              </p>
              <p>
                {
                  "Ship funds are kept in the ship wallet. A custom frame costs 15% above its hull price plus 210 Cr per extra powered block, up to one quarter of the standard blocks rounded up. Reinforcement adds 10% of base Hull rounded up for each rank. The designer shows the rank cap and price for the chosen hull. Changing hull moves excess modules to reserve. Select a bay to reinstall them when capacity permits."
                }
              </p>
              {"\n"}
              <p>
                {
                  "Characters advance together from level 1 to level 20 through meaningful campaign milestones. Each level after 1 adds 2 to both maximum and current Vitality for an Operator, or Integrity for an AI. The table lists the benefits gained at each level."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Level"}</th>
                      <th scope={"col"}>{"Operators"}</th>
                      <th scope={"col"}>{"AI characters"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"1"}</td>
                      <td>
                        {
                          "Choose your signature and subclass · Learn two level 1 abilities"
                        }
                      </td>
                      <td>
                        {
                          "Choose your protocol and specialization · Learn two level 1 programs"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"2"}</td>
                      <td>
                        {
                          "+1 maximum Focus · Learn one ability · Train one skill"
                        }
                      </td>
                      <td>
                        {
                          "+1 maximum Bandwidth · Learn one program · Train one skill"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"3"}</td>
                      <td>
                        {
                          "Subclass feature · Upgrade one Trained skill to Expert · Train one skill"
                        }
                      </td>
                      <td>
                        {
                          "Specialization feature · Upgrade one Trained skill to Expert · Train one skill"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"4"}</td>
                      <td>
                        {
                          "+1 maximum Focus · Learn one ability · Train one skill"
                        }
                      </td>
                      <td>
                        {
                          "+1 maximum Bandwidth · Learn one program · Train one skill"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"5"}</td>
                      <td>
                        {
                          "Subclass feature · Upgrade one Expert skill to Master · Train one skill"
                        }
                      </td>
                      <td>
                        {
                          "Specialization feature · Upgrade one Expert skill to Master · Train one skill"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"6"}</td>
                      <td>
                        {
                          "Learn one ability · +5 to one attribute · Train one skill"
                        }
                      </td>
                      <td>
                        {
                          "Learn one program · +5 to one attribute · Train one skill"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"7"}</td>
                      <td>
                        {
                          "Damage bonus +1 · Upgrade one Trained skill to Expert"
                        }
                      </td>
                      <td>
                        {
                          "Damage bonus +1 · Upgrade one Trained skill to Expert"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"8"}</td>
                      <td>{"+1 maximum Focus · Learn one ability"}</td>
                      <td>{"+1 maximum Bandwidth · Learn one program"}</td>
                    </tr>
                    <tr>
                      <td>{"9"}</td>
                      <td>{"Subclass feature"}</td>
                      <td>{"Specialization feature"}</td>
                    </tr>
                    <tr>
                      <td>{"10"}</td>
                      <td>{"+5 to one attribute · Train one skill"}</td>
                      <td>{"+5 to one attribute · Train one skill"}</td>
                    </tr>
                    <tr>
                      <td>{"11"}</td>
                      <td>
                        {"Damage bonus +2 · Upgrade one Expert skill to Master"}
                      </td>
                      <td>
                        {"Damage bonus +2 · Upgrade one Expert skill to Master"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"12"}</td>
                      <td>{"+1 maximum Focus · Learn one ability"}</td>
                      <td>{"+1 maximum Bandwidth · Learn one program"}</td>
                    </tr>
                    <tr>
                      <td>{"13"}</td>
                      <td>{"Subclass feature"}</td>
                      <td>{"Specialization feature"}</td>
                    </tr>
                    <tr>
                      <td>{"14"}</td>
                      <td>
                        {
                          "+5 to one attribute · Upgrade one Trained skill to Expert"
                        }
                      </td>
                      <td>
                        {
                          "+5 to one attribute · Upgrade one Trained skill to Expert"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"15"}</td>
                      <td>
                        {"Damage bonus +3 · Upgrade one Expert skill to Master"}
                      </td>
                      <td>
                        {"Damage bonus +3 · Upgrade one Expert skill to Master"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"16"}</td>
                      <td>{"+1 maximum Focus · Learn one ability"}</td>
                      <td>{"+1 maximum Bandwidth · Learn one program"}</td>
                    </tr>
                    <tr>
                      <td>{"17"}</td>
                      <td>{"Subclass feature"}</td>
                      <td>{"Specialization feature"}</td>
                    </tr>
                    <tr>
                      <td>{"18"}</td>
                      <td>{"+5 to one attribute · Train one skill"}</td>
                      <td>{"+5 to one attribute · Train one skill"}</td>
                    </tr>
                    <tr>
                      <td>{"19"}</td>
                      <td>
                        {
                          "Damage bonus +4 · Upgrade one Trained skill to Expert or one Expert skill to Master"
                        }
                      </td>
                      <td>
                        {
                          "Damage bonus +4 · Upgrade one Trained skill to Expert or one Expert skill to Master"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"20"}</td>
                      <td>{"+1 maximum Focus · Subclass capstone"}</td>
                      <td>
                        {"+1 maximum Bandwidth · Specialization capstone"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                <strong>{"Skills and attributes."}</strong>
                {
                  " At levels marked Train one skill, train one Untrained skill. If all your skills are trained, upgrade a Trained skill to Expert or an Expert skill to Master. At levels marked +5, increase one attribute by 5 to a maximum of 60. Recalculate maximum Vitality or Integrity if the attribute bonus changes."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Learning."}</strong>
                {
                  " Choose an ability or program at or below your level from the options available to your class. Crew can also learn open techniques. From level 8 onward every AI class can learn "
                }
                <a href={"#ai-advanced"}>{"Shared AI programs"}</a>
                {
                  ". You may replace one learned option with another eligible option during the safe rest after advancing. Your signature, protocol and path features come separately."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Level damage bonus."}</strong>
                {
                  " Your total bonus is +1 at level 7, +2 at 11, +3 at 15 and +4 at 19. Add it before Armor to one hit per Action or Reaction that uses your crew weapon or damaging power. An AI uses it on one hit per Operation or Reaction while driving an asset or on digital damage from its own program. A multi-target effect gets the bonus on one target you choose. Environment damage and enemy-controlled attacks follow their own rules."
                }
              </p>
              {"\n"}
              <h2>{"Focus Bandwidth and Confidence"}</h2>
              {"\n"}
              <p>
                <strong>{"Focus"}</strong>
                {
                  " powers crew techniques, spells, technomancy and manual Intrusion. "
                }
                <strong>{"Bandwidth"}</strong>
                {
                  " powers AI programs, hacks and tactical assistance. Pay the listed cost when declaring an action. A failed roll still spends its cost. You can use all basic actions at zero Focus or Bandwidth, apart from those with a listed cost."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Confidence"}</strong>
                {
                  " ranges from 0 to 3. Spend 1 before your own test for +10. Alternatively spend 1 at the start of your turn to end Shaken. Use it once per test. A new Operator starts at 1. AI Reassure and named class abilities can restore it."
                }
              </p>
              {"\n"}
              <h2>{"Rest and repair"}</h2>
              {"\n"}
              <p>
                <strong>{"Breather."}</strong>
                {
                  " Ten uninterrupted minutes in a secure place, once per character between safe rests. An Operator recovers one-quarter maximum Vitality, rounded up, and 2 Focus. An AI on a powered node recovers 2 Integrity and 2 Bandwidth."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Safe rest."}</strong>
                {
                  " Six secure hours with supplies and power. An Operator restores Vitality and Focus, clears Wounds and raises Confidence to at least 1. An AI restores Integrity and Bandwidth and can update one backup. Rest restores tracks up to their maxima. Armor, charges and ammunition use their own supply rules. A fully inoperative AI needs Reboot or a backup first."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#crew-skills"}>{"← Operator skills"}</a>
              <a className={"next"} href={"#combat"}>
                {"Combat rulebook →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"combat"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"combat"} tabIndex={-1}>
              {"Combat rulebook"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "A round lasts about six seconds. At the start of an encounter, choose the Overseer’s slot, roll initiative, and put the participants in order. Work down that order each round. At the table, mark each spent Action, Bonus Action and Reaction beside its owner’s name."
                }
              </p>
              {"\n"}
              <h2>{"Your first round at the table"}</h2>
              {"\n"}
              <p>
                {
                  "Put one token on the map for the Operator and their resident AI. Give each player three boxes to mark: "
                }
                <strong>{"Action, Bonus Action, Reaction"}</strong>
                {
                  ". Write the body's remaining movement beside the token. When one player moves it, tell the other how many feet are left."
                }
              </p>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Start the round."}</strong>
                  {
                    " Refresh the boxes and movement. If the Overseer chose the opening slot, they act now. Otherwise follow initiative and let the Overseer close the round."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Say what you want to do."}</strong>
                  {
                    " “I cross to the console and fire from there.” Moving 7 ft spends 7 ft of the shared Move. Firing spends the Operator's Action. A Bonus Action can mark a contact or pay for a feature with that timing."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Roll only when the rule calls for it."}</strong>
                  {
                    " For an attack, tell the GM your weapon and target. Work out the number to roll under, announce any Confidence spend, then roll d100. The loading-bay and airlock examples below show the arithmetic."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Hear from the AI."}</strong>
                  {
                    " On a normal turn, the AI now spends its own Action, called an Operation on software. It might scan, aid a teammate or run a program. It can use the movement the Operator left. For a Deadly Maneuver, both players agree before either spends their Action."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Check for Reactions and finish the round."}</strong>
                  {
                    " During anyone's turn, a listed trigger can let you spend your Reaction. For instance, Guard costs an Action to set up and a Reaction when its trigger happens. After everyone has acted, start a new round."
                  }
                </li>
              </ol>
              {"\n"}
              <section className={"combat-scenes"}>
                <h2>{"Combat in play"}</h2>
                <p>
                  {
                    "Follow Lio, their resident AI Mica, and Vale, their shipboard Overseer, through a boarding action. Each example shows the declaration, the dice and what to mark on the sheet."
                  }
                </p>
                <h3>{"1. Hold the hatch"}</h3>
                <figure className={"round-map"}>
                  <svg
                    viewBox={"0 0 400 154"}
                    role={"img"}
                    aria-labelledby={"map-guard-title map-guard-desc"}
                  >
                    <title id={"map-guard-title"}>{"Guarding the hatch"}</title>
                    <desc id={"map-guard-desc"}>
                      {
                        "The Operator and AI share the left position. A marine approaches from the right. The guarded shot crosses the hatch."
                      }
                    </desc>
                    <defs>
                      <pattern
                        id={"grid-guard"}
                        width={"24"}
                        height={"24"}
                        patternUnits={"userSpaceOnUse"}
                      >
                        <path
                          d={"M24 0H0V24"}
                          fill={"none"}
                          stroke={"#24384a"}
                          stroke-width={"1"}
                        ></path>
                      </pattern>
                    </defs>
                    <rect
                      width={"400"}
                      height={"154"}
                      rx={"8"}
                      fill={"#0b1824"}
                    ></rect>
                    <rect
                      width={"400"}
                      height={"154"}
                      fill={"url(#grid-guard)"}
                    ></rect>
                    <defs>
                      <marker
                        id={"guide-shot"}
                        viewBox={"0 0 10 10"}
                        markerWidth={"6"}
                        markerHeight={"6"}
                        refX={"9"}
                        refY={"5"}
                        orient={"auto"}
                      >
                        <path fill={"#ffc882"} d={"M0 0L10 5L0 10z"}></path>
                      </marker>
                      <marker
                        id={"guide-move"}
                        viewBox={"0 0 10 10"}
                        markerWidth={"6"}
                        markerHeight={"6"}
                        refX={"9"}
                        refY={"5"}
                        orient={"auto"}
                      >
                        <path fill={"#82ded6"} d={"M0 0L10 5L0 10z"}></path>
                      </marker>
                    </defs>
                    <path className={"wall"} d={"M235 10v37M235 107v36"}></path>
                    <line
                      className={"shot"}
                      x1={"76"}
                      y1={"78"}
                      x2={"238"}
                      y2={"78"}
                      marker-end={"url(#guide-shot)"}
                    ></line>
                    <line
                      className={"move"}
                      x1={"325"}
                      y1={"81"}
                      x2={"261"}
                      y2={"81"}
                      marker-end={"url(#guide-move)"}
                    ></line>
                    <circle
                      className={"crew"}
                      cx={"58"}
                      cy={"78"}
                      r={"12"}
                    ></circle>
                    <text
                      className={"mark"}
                      x={"58"}
                      y={"82"}
                      text-anchor={"middle"}
                    >
                      {"L"}
                    </text>
                    <path
                      className={"foe"}
                      d={"M345 69l12 12 -12 12 -12 -12z"}
                    ></path>
                    <text
                      className={"mark"}
                      x={"345"}
                      y={"85"}
                      text-anchor={"middle"}
                    >
                      {"W"}
                    </text>
                    <text x={"61"} y={"123"} text-anchor={"middle"}>
                      {"Lio + Mica"}
                    </text>
                    <text x={"234"} y={"139"} text-anchor={"middle"}>
                      {"Hatch"}
                    </text>
                    <text x={"339"} y={"48"} text-anchor={"middle"}>
                      {"Warrant Marine"}
                    </text>
                  </svg>
                  <figcaption>
                    {
                      "The dashed line is Lio’s shot. The solid arrow shows the marine approaching the hatch."
                    }
                  </figcaption>
                </figure>
                <p>
                  <strong>{"Vale, start of round."}</strong>
                  {
                    " From the ship, Vale sees a Warrant Marine on the camera. “When the hatch light changes, they’re coming through.” Vale spends an Action to Help with trained Tactics. Lio accepts +10 Aid on the next shot at that marine. Vale uses a Bonus Action to mark the contact for Mica. The mark communicates its position."
                  }
                </p>
                {"\n"}
                <p>
                  <strong>{"Lio and Mica, initiative 72."}</strong>
                  {
                    " Lio spends an Action to Guard: “If the marine crosses the hatch, I fire.” Mica takes a separate Operation to run Lockdown on the authorized inner door, paying 1 Bandwidth to raise its Security by one tier. They stay in place."
                  }
                </p>
                {"\n"}
                <p>
                  <strong>{"Marine, initiative 48."}</strong>
                  {
                    " The marine crosses the hatch. Before the crossing finishes, Lio spends their Reaction and one sidearm round. Firearms 55 + 10 Aid gives a target of 65. Lio rolls 49, a success by 16 for one degree. The sidearm rolls 5 on 1d8 Piercing. The marine’s Armor 1 stops 1, leaving 4 damage. Its Vitality falls from 10 to 6. The marine finishes crossing and can still act."
                  }
                </p>
                {"\n"}
                <p>
                  <strong>{"Mark it down."}</strong>
                  {
                    " Lio spent an Action and Reaction. Mica spent an Operation and 1 Bandwidth and still has a Reaction. If a second marine crosses this round, Lio has already used the Guard shot."
                  }
                </p>
                <h3>{"2. Reach the airlock together"}</h3>
                <figure className={"round-map"}>
                  <svg
                    viewBox={"0 0 400 154"}
                    role={"img"}
                    aria-labelledby={"map-airlock-title map-airlock-desc"}
                  >
                    <title id={"map-airlock-title"}>
                      {"Move, reach the console, shoot"}
                    </title>
                    <desc id={"map-airlock-desc"}>
                      {
                        "One shared token moves 7 feet to the console. Its shot crosses partial cover to the drone."
                      }
                    </desc>
                    <defs>
                      <pattern
                        id={"grid-airlock"}
                        width={"24"}
                        height={"24"}
                        patternUnits={"userSpaceOnUse"}
                      >
                        <path
                          d={"M24 0H0V24"}
                          fill={"none"}
                          stroke={"#24384a"}
                          stroke-width={"1"}
                        ></path>
                      </pattern>
                    </defs>
                    <rect
                      width={"400"}
                      height={"154"}
                      rx={"8"}
                      fill={"#0b1824"}
                    ></rect>
                    <rect
                      width={"400"}
                      height={"154"}
                      fill={"url(#grid-airlock)"}
                    ></rect>
                    <line
                      className={"move"}
                      x1={"60"}
                      y1={"77"}
                      x2={"132"}
                      y2={"77"}
                      marker-end={"url(#guide-move)"}
                    ></line>
                    <line
                      className={"shot"}
                      x1={"174"}
                      y1={"77"}
                      x2={"311"}
                      y2={"77"}
                      marker-end={"url(#guide-shot)"}
                    ></line>
                    <circle
                      className={"crew"}
                      cx={"44"}
                      cy={"77"}
                      r={"12"}
                    ></circle>
                    <text
                      className={"mark"}
                      x={"44"}
                      y={"81"}
                      text-anchor={"middle"}
                    >
                      {"L"}
                    </text>
                    <circle
                      className={"crew"}
                      cx={"154"}
                      cy={"77"}
                      r={"12"}
                    ></circle>
                    <text
                      className={"mark"}
                      x={"154"}
                      y={"81"}
                      text-anchor={"middle"}
                    >
                      {"L"}
                    </text>
                    <rect
                      className={"wall"}
                      x={"279"}
                      y={"83"}
                      width={"32"}
                      height={"10"}
                      rx={"2"}
                    ></rect>
                    <path
                      className={"foe"}
                      d={"M334 65l12 12 -12 12 -12 -12z"}
                    ></path>
                    <text
                      className={"mark"}
                      x={"334"}
                      y={"81"}
                      text-anchor={"middle"}
                    >
                      {"D"}
                    </text>
                    <text x={"45"} y={"120"} text-anchor={"middle"}>
                      {"Start"}
                    </text>
                    <text x={"94"} y={"59"} text-anchor={"middle"}>
                      {"7 ft"}
                    </text>
                    <text x={"156"} y={"120"} text-anchor={"middle"}>
                      {"Console"}
                    </text>
                    <text x={"334"} y={"48"} text-anchor={"middle"}>
                      {"Drone"}
                    </text>
                    <text x={"292"} y={"120"} text-anchor={"middle"}>
                      {"Low barrier"}
                    </text>
                  </svg>
                  <figcaption>
                    {
                      "The two L markers show the same body before and after moving. Mica uses the console from Lio’s final position."
                    }
                  </figcaption>
                </figure>
                <p>
                  <strong>{"Next round."}</strong>
                  {
                    " Actions refresh. A security drone with Armor 4 is behind a low barrier. Lio has a rifle ready (1d12 Piercing, Pierce 1). Mica needs the console. “On three, I shoot and you seal the outer door.” Both spend their Actions on a Deadly Maneuver. Their single token moves 7 ft to the console. Mica uses the permitted local controls to close the door while Lio takes the shot."
                  }
                </p>
                {"\n"}
                <p>
                  <strong>{"Resolve the shot."}</strong>
                  {
                    " Partial cover lowers Firearms 55 to 45. Before rolling, Lio spends 1 Confidence to bring it back to 55. A d100 roll of 32 succeeds by 23 for two degrees. Lio rolls 6 on the d12 and adds 1 for the second degree. Pierce 1 reduces Armor 4 to 3. The drone loses "
                  }
                  <strong>{"4 Hull"}</strong>
                  {" (7 − 3). Lio used one round of ammunition and no Focus."}
                </p>
                {"\n"}
                <p>
                  <strong>{"Resolve the strain."}</strong>
                  {
                    " Lio tests Body 40 + Trained Endure 15 against 55. On a roll of "
                  }
                  <strong>{"42"}</strong>
                  {
                    ", Lio gets one Action back and their shared body has a fresh 20 ft of movement. Mica’s Action stays spent. On a roll of "
                  }
                  <strong>{"72"}</strong>
                  {
                    ", neither gets an Action back. Their Move drops to 10 ft for the round, and they already moved 7 ft, leaving 3 ft. The door stays closed and the hit still counts in either case."
                  }
                </p>
                <h3>{"3. A grenade hits the loading bay"}</h3>
                <figure className={"round-map"}>
                  <svg
                    viewBox={"0 0 400 154"}
                    role={"img"}
                    aria-labelledby={"map-blast-title map-blast-desc"}
                  >
                    <title id={"map-blast-title"}>
                      {"One grenade, two saves"}
                    </title>
                    <desc id={"map-blast-desc"}>
                      {
                        "Targets A and B are each 3 feet from the center. C stands 10 feet from the center and is outside the 7-foot radius."
                      }
                    </desc>
                    <defs>
                      <pattern
                        id={"grid-blast"}
                        width={"24"}
                        height={"24"}
                        patternUnits={"userSpaceOnUse"}
                      >
                        <path
                          d={"M24 0H0V24"}
                          fill={"none"}
                          stroke={"#24384a"}
                          stroke-width={"1"}
                        ></path>
                      </pattern>
                    </defs>
                    <rect
                      width={"400"}
                      height={"154"}
                      rx={"8"}
                      fill={"#0b1824"}
                    ></rect>
                    <rect
                      width={"400"}
                      height={"154"}
                      fill={"url(#grid-blast)"}
                    ></rect>
                    <circle
                      cx={"173"}
                      cy={"77"}
                      r={"68"}
                      fill={"#463526"}
                      stroke={"#ffc882"}
                      stroke-width={"2"}
                      stroke-dasharray={"6 3"}
                    ></circle>
                    <path
                      className={"foe"}
                      d={"M139 65l12 12 -12 12 -12 -12z"}
                    ></path>
                    <text
                      className={"mark"}
                      x={"139"}
                      y={"81"}
                      text-anchor={"middle"}
                    >
                      {"A"}
                    </text>
                    <path
                      className={"foe"}
                      d={"M207 65l12 12 -12 12 -12 -12z"}
                    ></path>
                    <text
                      className={"mark"}
                      x={"207"}
                      y={"81"}
                      text-anchor={"middle"}
                    >
                      {"B"}
                    </text>
                    <path
                      className={"foe"}
                      d={"M275 65l12 12 -12 12 -12 -12z"}
                    ></path>
                    <text
                      className={"mark"}
                      x={"275"}
                      y={"81"}
                      text-anchor={"middle"}
                    >
                      {"C"}
                    </text>
                    <path
                      d={"M167 77h12m-6 -6v12"}
                      stroke={"#fff"}
                      stroke-width={"2"}
                    ></path>
                    <text x={"170"} y={"128"} text-anchor={"middle"}>
                      {"7 ft radius"}
                    </text>
                    <text x={"309"} y={"114"} text-anchor={"middle"}>
                      {"Outside"}
                    </text>
                  </svg>
                  <figcaption>
                    {
                      "The cross marks the impact point. A and B are inside the ring. C is outside."
                    }
                  </figcaption>
                </figure>
                <p>
                  <strong>{"Choose the impact point."}</strong>
                  {
                    " A guard throws a Concussion Grenade at a visible spot within Near range, between two crew members. The guard rolls 44 against Firearms 55 and hits. Roll the grenade’s "
                  }
                  <strong>{"1d8 Blunt once"}</strong>
                  {" for the whole burst. The die shows 7."}
                </p>
                {"\n"}
                <table>
                  <thead>
                    <tr>
                      <th>{"Target"}</th>
                      <th>{"Resolve the burst"}</th>
                      <th>{"Vitality lost"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"A · 3 ft away"}</td>
                      <td>
                        {
                          "Rolls 35 against Athletics 50 and saves. Half of 7 rounds down to 3. Armor 2 stops 2."
                        }
                      </td>
                      <td>{"1"}</td>
                    </tr>
                    <tr>
                      <td>{"B · 3 ft away"}</td>
                      <td>
                        {
                          "Rolls 67 against Athletics 50 and fails. Armor 2 stops 2 of the full 7."
                        }
                      </td>
                      <td>{"5"}</td>
                    </tr>
                    <tr>
                      <td>{"C · 10 ft away"}</td>
                      <td>{"Outside the 7 ft radius. No save required."}</td>
                      <td>{"0"}</td>
                    </tr>
                  </tbody>
                </table>
              </section>
              <h2>{"Who acts when?"}</h2>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Combat turns by role"}
              >
                <table>
                  <thead>
                    <tr>
                      <th>{"Role"}</th>
                      <th>{"Turn"}</th>
                      <th>{"Available each round"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {"\n"}
                    <tr>
                      <td>{"Operator"}</td>
                      <td>{"Roll d100 for initiative. Higher goes first."}</td>
                      <td>{"1 Action, 1 Bonus Action, 1 Reaction."}</td>
                    </tr>
                    {"\n"}
                    <tr>
                      <td>{"Paired AI"}</td>
                      <td>
                        {
                          "Shares the Operator’s initiative and normally acts immediately afterward. A program with an "
                        }
                        <strong>{"Operation"}</strong>
                        {" cost uses the AI’s Action."}
                      </td>
                      <td>
                        {
                          "1 Action, 1 Bonus Action, 1 Reaction. The AI player chooses how to spend each."
                        }
                      </td>
                    </tr>
                    {"\n"}
                    <tr>
                      <td>{"Overseer"}</td>
                      <td>
                        {
                          "Choose the beginning or end of the round before initiative. Keep that slot for the encounter, including when deployed in an Operator body."
                        }
                      </td>
                      <td>
                        {
                          "1 Action and 1 Bonus Action. The Overseer uses this allowance whether their character is an Operator or an AI."
                        }
                      </td>
                    </tr>
                    {"\n"}
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {
                  "An independent field AI rolls its own initiative. Break unrelated ties at the table. Refresh allowances at the beginning of the round, before the first Overseer acts. A Reaction requires a listed trigger and can be spent before your own turn. An unused allowance expires when the round ends."
                }
              </p>
              {"\n"}
              <h2>{"One body, two decision-makers"}</h2>
              {"\n"}
              <p>
                {
                  "The Operator and their resident AI occupy the same square and share one physical Move, normally "
                }
                <strong>{"20 ft per round"}</strong>
                {
                  ". Either may use what remains during the pair’s turns with the Operator’s agreement. If the Operator moves 13 ft, the AI can help guide the body the remaining 7 ft. Both use the same cover, held equipment and ammunition. A remote AI can act through a working link, but needs a body or deployed shell to move physically."
                }
              </p>
              {"\n"}
              <p>
                {
                  "A physical hit applies to the body’s Vitality once. A digital effect targeting the AI applies to its Integrity. A Downed Operator cannot move, act, use a Bonus Action or react. A functioning AI can still send a message or run a legal program through a working interface. An inoperative AI cannot participate in a joint move."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Bonus Action."}</strong>
                {
                  " Use a feature with that timing, or take one quick combat task such as marking a visible contact for the team or passing a ready item to a willing ally at Engaged range. A mark communicates the contact’s position and grants no roll modifier. Attack, Guard, Dash, Reload and programs that cost an Operation each use a full Action. Brief speech and the normal free draw or stow still use their printed timings."
                }
              </p>
              {"\n"}
              <h2>{"What the numbers on your sheet do"}</h2>
              {"\n"}
              <dl>
                <dt>
                  <strong>{"Vitality"}</strong>
                </dt>
                <dd>
                  {
                    "The Operator’s physical health. Deduct the damage that gets through protection. At 0 Vitality the Operator is Downed. Use the injury rules for stabilization, Wounds and first aid."
                  }
                </dd>
                {"\n"}
                <dt>
                  <strong>{"Focus"}</strong>
                </dt>
                <dd>
                  {
                    "The Operator’s reserve for techniques, powers and manual Intrusion. Pay the printed cost when declaring the move, even if the roll fails. A basic attack remains available at 0 Focus."
                  }
                </dd>
                {"\n"}
                <dt>
                  <strong>{"Confidence"}</strong>
                </dt>
                <dd>
                  {
                    "An Operator starts with 1 and normally holds up to 3. Spend 1 before your own test for +10 to its target number, once per test. You can use this on a Deadly Maneuver save. Alternatively, spend 1 at the start of your turn to clear Shaken. Reassure and named class features can restore it. For example, Firearms 55 becomes 65 when you spend Confidence before rolling. A 62 then hits."
                  }
                </dd>
                {"\n"}
                <dt>
                  <strong>{"Integrity and Bandwidth"}</strong>
                </dt>
                <dd>
                  {
                    "Integrity measures the AI core’s health. Bandwidth pays for programs and assistance. An AI with 0 Bandwidth can still take legal actions that cost none. At 0 Integrity use the reboot or backup rules."
                  }
                </dd>
              </dl>
              {"\n"}
              <p>
                <strong>{"Recovery."}</strong>
                {
                  " Once between safe rests, a secure ten-minute breather restores one-quarter of the Operator’s maximum Vitality, rounded up, and 2 Focus. A powered AI recovers 2 Integrity and 2 Bandwidth. Six secure hours with supplies and power restore Vitality and Focus, clear Wounds, and raise Confidence to at least 1. A functioning AI restores Integrity and Bandwidth. Respect each track’s maximum."
                }
              </p>
              {"\n"}
              <h2>{"Deadly Maneuver"}</h2>
              {"\n"}
              <p>
                {
                  "Once per round, during the Operator’s turn, a willing Operator and their functioning resident AI can coordinate their shared body. Each must have their Action available. Declare the movement, both contributions and the intended outcome together. Spend "
                }
                <strong>{"one Action from each participant"}</strong>
                {
                  " and any listed Focus, Bandwidth or ammunition. Their Bonus Actions and Reactions remain available if unspent."
                }
              </p>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Choose the maneuver."}</strong>
                  {
                    " For two simultaneous actions, resolve each legal action using its own test and cost. Both must be possible with the equipment and interfaces available. For one powerful move, name a single lead action and explain the partner’s contribution. Roll once with +10 Aid, subject to the normal bonus cap. On a hit, deal its normal damage once. For a non-damaging move, agree on one combined outcome with the GM before rolling."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Move and resolve."}</strong>
                  {
                    " Spend the body’s remaining movement along a legal path. Use the position where each action occurs to judge range and cover. For example, the Operator can cross a doorway and fire while the AI uses a hardline already connected to cycle the door behind them."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Roll the aftereffect save."}</strong>
                  {
                    " After both contributions resolve, the Operator rolls a standard "
                  }
                  <strong>{"Body + Endure training"}</strong>
                  {
                    " test, even if the attack or program missed. Use the normal d100 target limits of 5–95. Roll at or below the target to pass. Make this save once for the whole maneuver."
                  }
                </li>
              </ol>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Deadly Maneuver outcomes"}
              >
                <table>
                  <thead>
                    <tr>
                      <th>{"Save"}</th>
                      <th>{"Action refund"}</th>
                      <th>{"Shared movement"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {"\n"}
                    <tr>
                      <td>{"Pass"}</td>
                      <td>
                        {
                          "The Operator regains 1 Action Point, meaning one full Action to spend this turn. The AI’s Action stays spent."
                        }
                      </td>
                      <td>
                        {
                          "Refill to the body’s full current Move, even if it already moved. Slowed, Immobilized and terrain still apply."
                        }
                      </td>
                    </tr>
                    {"\n"}
                    <tr>
                      <td>{"Fail"}</td>
                      <td>
                        {
                          "Both Actions stay spent. The attempted maneuver’s results stand."
                        }
                      </td>
                      <td>
                        {
                          "Halve the current Move, round down, then subtract distance already traveled this round, minimum 0 remaining. The penalty expires at the start of the next round."
                        }
                      </td>
                    </tr>
                    {"\n"}
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                <strong>{"Example."}</strong>
                {
                  " The pair has Move 20 ft and travels 7 ft during the maneuver. With Body 40 and Trained Endure (+15), the save target is 55. On a 42, the Operator gets one Action and the body has 20 ft available again. On a 72, the Operator gets no refund and the body has 3 ft left (half of 6, minus the 2 already traveled). A refunded Action can be spent on a normal attack, Guard or another legal Action. The once-per-round maneuver limit still applies."
                }
              </p>
              {"\n"}
              <h2>{"Standard Actions"}</h2>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Action"}</th>
                      <th scope={"col"}>{"Effect"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Attack"}</td>
                      <td>
                        {
                          "Roll Brawl, Melee or Firearms. Use the weapon’s range and spend ammo. An unarmed Brawl attack deals 1d4 Blunt damage."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Aim"}</td>
                      <td>
                        {
                          "Choose a visible target. Gain +10 to your next attack on it by the end of your next turn. Moving or taking damage ends Aim."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Dash"}</td>
                      <td>
                        {
                          "Move up to your Move again. Difficult terrain costs double movement."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Guard"}</td>
                      <td>
                        {
                          "Name a visible lane or trigger. Spend your Reaction before a hostile creature finishes that trigger to make one legal attack. Ends at start of your next turn."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Help"}</td>
                      <td>
                        {
                          "Give a willing ally +10 Aid on one specified plausible test by the end of their next turn. Explain what you do. A relevant trained skill or tool is required."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Reload or interact"}</td>
                      <td>
                        {
                          "Load a ready supply, work an adjacent mechanism, or deploy gear. Draw or stow one accessible item for free on your turn."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Hide"}</td>
                      <td>
                        {
                          "With concealment, oppose Stealth against the observer’s Notice. Success makes you Hidden from that observer until revealed or you attack. Your first attack from hiding gets +10."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Grapple or escape"}</td>
                      <td>
                        {
                          "At Engaged, oppose Athletics or Brawl against the target’s Athletics. If you win as initiator, Immobilize the target. If you win as the escaping character, end the grapple. Release it for free or by moving out of Engaged."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Resolve an attack"}</h2>
              <p>
                <strong>{"Roll twice on an attack."}</strong>
                {
                  " Roll d100 to see whether you hit. On a hit, roll the weapon or ability's damage dice. For 2d6, roll two six-sided dice and add the faces. Add any listed modifier once, then apply degrees, bonuses and protection. A technique that tells you to attack with a weapon uses that weapon's dice and damage type. Healing, shielding and utility effects use their own text."
                }
              </p>
              {"\n"}
              <h2>{"Resolve a hit through shields and armor"}</h2>
              {"\n"}
              <p>
                {
                  "Roll to hit first. On a hit, roll the listed damage dice and add the attack’s degree and level bonuses. Keep that total while the defender checks coverage. One hit can pass through one shield and then one armor rating. Pierce affects armor only."
                }
              </p>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Check the line of attack."}</strong>
                  {
                    " Use one active shield at the target’s scale. A full-body shield covers its wearer on every side. A forward-facing shield covers the chosen 90-degree arc. A bubble protects occupants when a hit crosses its boundary. A vehicle shield covers its installed facing. A base shield protects its marked zone. A shot originating inside a bubble or base zone bypasses that boundary. For an area attack crossing one shared field, roll once, spend the pool once, and resolve the spillover against each covered target’s own armor."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Spend the shield pool."}</strong>
                  {
                    " A kinetic absorber loses one durability per point of Blunt, Piercing, Slashing or Force it stops. Other types pass through it. An energy shield stops physical and elemental hits at one charge per point. Ion costs it two charges per point stopped. A last odd charge burns out without stopping a point. Neural and Digital bypass both mechanisms. A shield at zero is offline. Raise a shield with an Action. An active shield stays up until lowered, depleted or disconnected. The card gives its repair or recharge procedure."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Apply armor to the remainder."}</strong>
                  {
                    " Subtract effective Armor once. Effective Armor is the worn rating minus listed Pierce, any Plasma bonus and the counter bonus, to a minimum of zero. A matching damage type "
                  }
                  <em>{"or"}</em>
                  {
                    " listed counter-ammunition gives +1 Pierce total. Declare the loaded ammunition before rolling. Changing a load uses the weapon’s normal reload. The table grants no additional damage dice. An ordinary load against standard armor uses only the weapon’s listed Pierce. Neural bypasses worn armor but can meet explicit innate mental protection. Digital goes to Integrity and ignores physical armor."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Record the result."}</strong>
                  {
                    " Mark the shield pool remaining and deduct any final damage from Vitality, Integrity or Hull. On a three-degree Plasma hit add 1 Pierce before armor. Check other listed effects, including Ion and Shock, even when armor absorbs the hit."
                  }
                </li>
              </ol>
              {"\n"}
              <table>
                <caption>{"Armor counters and ammunition"}</caption>
                <thead>
                  <tr>
                    <th>{"Construction"}</th>
                    <th>{"Damage that counters it"}</th>
                    <th>{"Counter-ammunition"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Standard"}</td>
                    <td>{"No specific weakness"}</td>
                    <td>{"None"}</td>
                  </tr>
                  <tr>
                    <td>{"Weave"}</td>
                    <td>{"Blunt or Piercing"}</td>
                    <td>{"Needle-core"}</td>
                  </tr>
                  <tr>
                    <td>{"Plate"}</td>
                    <td>{"Acid or Gravitic"}</td>
                    <td>{"Platebreaker"}</td>
                  </tr>
                  <tr>
                    <td>{"Thermal"}</td>
                    <td>{"Cold or Piercing"}</td>
                    <td>{"Frostline"}</td>
                  </tr>
                  <tr>
                    <td>{"Insulated"}</td>
                    <td>{"Slashing or Plasma"}</td>
                    <td>{"Arc-shear"}</td>
                  </tr>
                </tbody>
              </table>
              {"\n"}
              <p>
                <strong>{"Example at the boarding ramp."}</strong>
                {
                  " Lio faces down the ramp with 4 kinetic durability and Plate Armor 3. A frontal Piercing hit totals 10 with Pierce 1 and a declared Platebreaker load. His shield stops 4 and drops to zero. Platebreaker raises Pierce to 2, leaving 1 effective Armor. Lio marks 5 Vitality damage. The same attack from behind misses the shield’s arc and deals 9. On the next turn his ally’s Ion hit totals 5 against an energy shield with 7 charge. The field stops 3, spends all 7 charge, and passes 2 to armor."
                }
              </p>
              {"\n"}
              <h3>{"Damage types and effects"}</h3>
              <p>
                {
                  "Apply the type printed on the attack. A three-degree effect triggers on a successful hit, even when Armor absorbs its damage. For an area attack, apply a triggered effect once to each eligible target hit. The roller calculates Plasma penetration. Record Ion reaction loss or Gravitic movement on the affected target."
                }
              </p>
              <table>
                <thead>
                  <tr>
                    <th>{"Type"}</th>
                    <th>{"At the table"}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>{"Blunt"}</td>
                    <td>
                      {"Impact or crushing force. Apply Armor after Pierce."}
                    </td>
                  </tr>
                  <tr>
                    <td>{"Piercing"}</td>
                    <td>
                      {
                        "Punctures. Use the weapon’s listed Pierce to reduce Armor."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Slashing"}</td>
                    <td>{"Cuts. Apply Armor after Pierce."}</td>
                  </tr>
                  <tr>
                    <td>{"Acid"}</td>
                    <td>
                      {
                        "Corrosion. Apply Armor. Ongoing corrosion requires an item effect."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Burning"}</td>
                    <td>
                      {
                        "Heat or flame. Ignition requires an explicit weapon or ability effect."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Lightning"}</td>
                    <td>
                      {
                        "Electrical discharge. The Shock tag can Daze on three degrees."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Cold"}</td>
                    <td>
                      {
                        "Freezing damage. Slowing a target requires a listed effect."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Force"}</td>
                    <td>
                      {
                        "Pressure or gravity. Forced movement uses the distance in the attack description."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Neural"}</td>
                    <td>
                      {
                        "Bypasses worn Armor. For innate mental protection, enter its rating in Target Armor and select the innate-protection checkbox."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Digital"}</td>
                    <td>{"Affects Integrity and bypasses physical Armor."}</td>
                  </tr>
                  <tr>
                    <td>{"Plasma"}</td>
                    <td>
                      {
                        "Superheated matter. On a hit with three degrees, gain 1 additional Pierce for that hit."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Ion"}</td>
                    <td>
                      {
                        "Charged particles. On a three-degree hit against powered equipment, it loses its next Reaction this round."
                      }
                    </td>
                  </tr>
                  <tr>
                    <td>{"Gravitic"}</td>
                    <td>
                      {
                        "Localized gravity. On a three-degree hit, pull a movable target 3 ft toward the attacker."
                      }
                    </td>
                  </tr>
                </tbody>
              </table>
              <p>
                <strong>{"Plasma example."}</strong>
                {
                  " A Plasma Torch rolls 7 damage with three degrees and Pierce 1 against Armor 4. Add 2 for the extra degrees. Plasma raises Pierce to 2, leaving 2 Armor. The target loses 7 Vitality."
                }
              </p>
              <p>
                <strong>{"Area of effect (AoE)."}</strong>
                {
                  " Use the radius and target limit printed on the effect. Roll once for all targets hit by the same burst. Resolve each target's save and Armor separately. A secondary hit with its own listed dice gets a separate damage roll. For example, a Demolition Charge rolls 8 on 1d12 Blunt in a 7 ft radius. A target with Armor 2 that succeeds on its Athletics save takes 2 damage (half of 8, minus 2). Another with Armor 2 that fails takes 6."
                }
              </p>
              <ol>
                <li>
                  {
                    "Declare the target and weapon. Check range, line of sight and cover, then spend the ammunition or resource listed for the attack."
                  }
                </li>
                <li>
                  {
                    "Set the target number from the relevant attribute, training and modifiers. Apply any Confidence before rolling. Limit the final target to 5–95."
                  }
                </li>
                <li>
                  {
                    "Roll d100. At or below the target hits. A success by 0–19 gives one degree, by 20–39 gives two, and by 40 or more gives three. A natural 01–05 gives three degrees. A natural 96–100 fails with a complication."
                  }
                </li>
                <li>
                  {
                    "On a hit, calculate damage, apply protection and subtract the remainder from current Vitality. At 0, follow the "
                  }
                  <a href={"#injury"}>{"injury rules"}</a>
                  {"."}
                </li>
              </ol>
              <h3>{"Range, cover and damage"}</h3>
              {"\n"}
              <p>
                {
                  "Engaged is up to 7 ft, Near up to 39 ft, Far up to 118 ft and Distant up to 328 ft. A maximum range includes closer bands. Partial cover imposes −10 on ranged or direct power attacks. Reinforced cover imposes −20. Total cover blocks a direct attack. One cover penalty applies."
                }
              </p>
              {"\n"}
              <p>
                <strong>
                  {
                    "Hit damage = damage dice total + degrees − 1 + listed bonuses − effective Armor"
                  }
                </strong>
                {
                  ", minimum 0. Pierce reduces Armor for that hit, minimum 0. Use only the highest Pierce value. Neural damage bypasses worn Armor. Apply cover before rolling and Armor after a hit. Each bullet or energy charge spent counts even on a miss."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Reading Armor."}</strong>
                {
                  " Use the higher of the body's base Armor and its worn protection, then apply any active Armor bonuses as their features direct. Pierce applies only to this hit. A hit reduced to 0 costs no Vitality."
                }
              </p>
              {"\n"}
              <blockquote>
                <strong>{"Worked hit."}</strong>
                {
                  " An Operator with Firearms 65 shoots at a target behind partial cover. The penalty of 10 makes the target number 55. A roll of 32 succeeds by 23 for two degrees. The weapon rolls 6 on 1d12 Piercing. Adding 1 for the second degree brings the hit to 7 before Armor. The target has base Armor 2 and worn Armor 4, so it uses 4. Pierce 1 brings that protection to 3. The target loses 4 Vitality. At 12 Vitality before the hit, it now has 8."
                }
              </blockquote>
              {"\n"}
              <p>
                {
                  "An attack with a power uses its listed skill and normal attack rules. A direct effect that states a separate damage roll uses its listed dice without a degrees bonus unless specified. Unless a power says otherwise, spend the listed resource when you declare it. A test can be rerolled once, and you keep the reroll."
                }
              </p>
              {"\n"}
              <p>
                {"From level 7 onward, the "}
                <a href={"#ranks"}>{"level damage bonus"}</a>
                {
                  " applies to one hit per qualifying action. Use the bonus listed for your level."
                }
              </p>
              <p>
                {
                  "Distances use feet (ft), rounded to the nearest whole foot. Standard shared-body movement is 20 ft per round."
                }
              </p>
              <h2>{"Ship combat at the stations"}</h2>
              <p>
                {"Open "}
                <strong>{"Shipyard → Ship combat"}</strong>
                {
                  " on the vessel the crew is flying. In Foundry, open the Ship actor. The GM or a ship owner can keep the shared record while each player rolls on their own sheet."
                }
              </p>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Call a job."}</strong>
                  {
                    " On your turn, spend a Bonus Action to direct another crew member to an installed component. Choose Operate or Repair. An AI can relay targeting data, an Overseer can coordinate from a linked station, and an Operator can handle the physical controls. Use a separate callsign for each character."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Work the station."}</strong>
                  {
                    " A different crew member spends an Action during the same round. For an operation, follow the fitting’s listed check, charges, range and effect. Automatic effects succeed when their conditions are met. Passive fittings and Reactions still use their printed timing. For a repair, roll Engineering. A success restores 25 percentage points of condition, to a maximum of 100%. A failed check spends the Action."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Resolve the exchange."}</strong>
                  {
                    " Use the ship board to record success or failure. Apply the listed effect to its target. For an incoming hit, enter Hull damage after defenses and select a fitting only if the hit affects it. The fitting loses one damage step for its grade. At 0% it goes offline. At 0 Hull the ship is disabled and the GM resolves its fate."
                  }
                </li>
                {"\n"}
                <li>
                  <strong>{"Advance the round."}</strong>
                  {
                    " Each character can call once and work once, for different orders. Shared-body movement and the Overseer’s chosen initiative slot still apply. Open orders expire at the end of the round. Hull and fitting condition carry into the next round and out of the encounter."
                  }
                </li>
              </ol>
              {"\n"}
              <p>
                <strong>{"Example."}</strong>
                {
                  " The frigate takes 6 Hull damage, dropping from 55 to 49. The hit also catches its Regular coil turret at 25% condition. One 25-point damage step knocks it offline. Mica spends her Bonus Action to call a repair. Lio spends his Action and rolls 32 against Engineering 55. Record success and the turret returns to 25%. Next round Mica calls the turret and Lio can operate it again."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#ranks"}>{"← Levels and recovery"}</a>
              <a className={"next"} href={"#injury"}>
                {"Injury conditions and travel →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"injury"} hidden>
            <p className={"eyebrow"}>{"CORE RULES"}</p>
            <h1 id={"injury"} tabIndex={-1}>
              {"Injury conditions and travel"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Subtract damage from current Vitality. At 0 you fall prone and become "
                }
                <strong>{"Downed"}</strong>
                {
                  ". You can speak briefly but take no Move, Action, Bonus Action or Reaction. If unstable at the start of your turn, roll Endure. Success stabilizes you at 0. Failure marks one Wound. Damage while Downed marks one Wound and makes you unstable again."
                }
              </p>
              {"\n"}
              <p>
                {
                  "At three Wounds, apply the stakes chosen at session setup. For a campaign with lethal stakes, the character dies. For a campaign with extraction stakes, the character is out for the mission and returns with an injury or recovery obligation agreed with their player. Any healing above 0 ends Downed and clears the Wounds from that incident. Standing from prone costs half your Move."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"First aid."}</strong>
                {
                  " At Engaged, spend an Action and one Medkit use and roll Medicine. On success heal 2 + degrees Vitality. A target can benefit from this particular action once per scene. Without a Medkit, success can stabilize a Downed ally without restoring Vitality. Class abilities follow their own limits."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Condition"}</th>
                      <th scope={"col"}>{"Effect"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Shaken"}</td>
                      <td>
                        {
                          "−10 to all tests. Spend 1 Confidence at the start of your turn to clear it."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Slowed"}</td>
                      <td>
                        {"Half Move, rounded down. Dash uses the reduced Move."}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Immobilized"}</td>
                      <td>
                        {
                          "Move is 0. A physical grapple lasts until broken or released."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Exposed"}</td>
                      <td>{"Direct attacks against you gain +10."}</td>
                    </tr>
                    <tr>
                      <td>{"Dazed"}</td>
                      <td>{"You cannot use Reactions."}</td>
                    </tr>
                    <tr>
                      <td>{"Jammed"}</td>
                      <td>
                        {
                          "Wireless routes and smart functions are unavailable. Hardlines and manual controls still work."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Hidden"}</td>
                      <td>
                        {
                          "Observers that lost your position need a successful Notice test against your original Stealth result to find you while you stay concealed. A clear line of sight or an attack reveals you to those who can perceive it."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {
                  "Temporary conditions run until the end of the affected character’s next turn unless a rule gives a different duration. Applying the same condition refreshes it. On an AI, a turn is its Operation slot. A "
                }
                <strong>{"scene"}</strong>
                {
                  " is a single encounter or objective. The GM announces when a change of place or objective starts a new scene."
                }
              </p>
              {"\n"}
              <h2>{"Exploring and negotiating"}</h2>
              {"\n"}
              <p>
                {
                  "Break an expedition into legs. Give each route a payoff and cost. Let a Survival, Pilot or Science test choose whether the crew saves time, avoids exposure or finds useful salvage. For a parley, state what the NPC wants and what leverage can change their choice. A successful Influence test can win a concession the NPC can plausibly give."
                }
              </p>
              {"\n"}
              <p>
                {
                  "Use a four-segment clock for a rising danger such as a drifting ship or security search. State what fills a segment and what happens at four. Give essential clues when the crew examines the right place. A test determines what extra detail they find, how fast they get it and what it costs."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#combat"}>{"← Combat rulebook"}</a>
              <a className={"next"} href={"#ai-build"}>
                {"Create an AI character →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"ai-build"} hidden>
            <p className={"eyebrow"}>{"AI RULES"}</p>
            <h1 id={"ai-build"} tabIndex={-1}>
              {"Create an AI character"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "An AI is a player character with its own decisions, resources and advancement. Choose a personality, a reason to travel with the crew and an obligation that could conflict with the job. Decide whether you want to be someone’s Companion or start in Overwatch."
                }
              </p>
              {"\n"}
              <h2>{"Build and locate your AI"}</h2>
              {"\n"}
              <ol>
                <li>
                  {
                    "Assign 45, 40, 35 and 30 across Compute, Control, Resolve and Interface. Compute covers analysis and code. Control covers motion and weapons. Resolve covers resilience. Interface covers communication."
                  }
                </li>
                <li>
                  {
                    "Choose an AI class and one specialization. Take the class protocol and level 1 specialization feature. Train three skills from the class list and one additional AI skill of your choice. Learn two level 1 programs from the class. Write down your maximum Integrity, which is class base + your Resolve bonus, and your class Bandwidth. Start both full."
                  }
                </li>
                <li>
                  {
                    "Take a pocket core and 100 Cr. Name a trusted backup, such as the crew ship, a core kept with a friend or a station archive. A backup is a recovery point for your one active character. Set your first host or relay with the other players."
                  }
                </li>
                <li>
                  {
                    "Record one line you want your partner to respect, one thing they can always count on and one reason you might disagree. Choose what information you share through your link."
                  }
                </li>
              </ol>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Skill"}</th>
                      <th scope={"col"}>{"Attribute"}</th>
                      <th scope={"col"}>{"Typical use"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Analysis"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {"Identify patterns, interpret logs and archives"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Engineering"}</td>
                      <td>{"Compute"}</td>
                      <td>{"Diagnose or repair a connected device"}</td>
                    </tr>
                    <tr>
                      <td>{"Intrusion"}</td>
                      <td>{"Compute"}</td>
                      <td>{"Hack a reachable system"}</td>
                    </tr>
                    <tr>
                      <td>{"Scan"}</td>
                      <td>{"Compute"}</td>
                      <td>{"Survey sensors, spot threats"}</td>
                    </tr>
                    <tr>
                      <td>{"Gunnery"}</td>
                      <td>{"Control"}</td>
                      <td>{"Fire from a shell or a driven asset"}</td>
                    </tr>
                    <tr>
                      <td>{"Pilot"}</td>
                      <td>{"Control"}</td>
                      <td>{"Maneuver a shell or a driven asset"}</td>
                    </tr>
                    <tr>
                      <td>{"Firewall"}</td>
                      <td>{"Resolve"}</td>
                      <td>{"Oppose hostile hacks and digital attacks"}</td>
                    </tr>
                    <tr>
                      <td>{"Discipline"}</td>
                      <td>{"Resolve"}</td>
                      <td>{"Resist coercion or disruptive signals"}</td>
                    </tr>
                    <tr>
                      <td>{"Command"}</td>
                      <td>{"Interface"}</td>
                      <td>{"Coordinate allies during an operation"}</td>
                    </tr>
                    <tr>
                      <td>{"Counsel"}</td>
                      <td>{"Interface"}</td>
                      <td>{"Hear doubt and guide decisions"}</td>
                    </tr>
                    <tr>
                      <td>{"Influence"}</td>
                      <td>{"Interface"}</td>
                      <td>{"Negotiate through voice, text or avatar"}</td>
                    </tr>
                    <tr>
                      <td>{"Deceive"}</td>
                      <td>{"Interface"}</td>
                      <td>{"Bluff or impersonate an authorized user"}</td>
                    </tr>
                    <tr>
                      <td>{"Encryption"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Protect a channel, sign a message, or verify a credential’s authenticity"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Routing"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Chart a relay path or restore a connection between authorized endpoints"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Drone Control"}</td>
                      <td>{"Control"}</td>
                      <td>
                        {
                          "Operate a remote manipulator or position a controlled drone precisely"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Sensor Fusion"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Compare multiple live feeds to resolve interference or contradictory tracks"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Sandboxing"}</td>
                      <td>{"Resolve"}</td>
                      <td>
                        {
                          "Contain and inspect a suspect process in an isolated environment"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Translation"}</td>
                      <td>{"Interface"}</td>
                      <td>
                        {
                          "Interpret unfamiliar language or bridge communications protocols"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Digital Forensics"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Reconstruct the order and source of digital events from authorized evidence"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Data Integrity"}</td>
                      <td>{"Resolve"}</td>
                      <td>
                        {
                          "Detect and recover from corruption of stored code or memory"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Failover"}</td>
                      <td>{"Resolve"}</td>
                      <td>
                        {
                          "Keep your core online across a channel or hardware failure"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Telemetry"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Interpret live machine performance and identify the failing component"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Precision Handling"}</td>
                      <td>{"Control"}</td>
                      <td>
                        {
                          "Operate a controlled manipulator without damaging fragile targets"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Formation Control"}</td>
                      <td>{"Control"}</td>
                      <td>
                        {
                          "Coordinate multiple willing shells or craft in shared space"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Simulation"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Compare possible outcomes using known constraints and observed behavior"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Handshake"}</td>
                      <td>{"Interface"}</td>
                      <td>
                        {
                          "Establish clear consent and permissions between independent systems"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Feed Correlation"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Compare two accessible feeds for conflicting observations."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Link Scheduling"}</td>
                      <td>{"Control"}</td>
                      <td>
                        {"Allocate one working relay between competing users."}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Evacuation"}</td>
                      <td>{"Interface"}</td>
                      <td>
                        {
                          "Coordinate a safe route for people you can reach by voice or signal."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Pressure Systems"}</td>
                      <td>{"Compute"}</td>
                      <td>
                        {
                          "Compare pressure telemetry and identify intact compartments."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Damage and recovery"}</h2>
              {"\n"}
              <p>
                {
                  "Digital damage reduces Integrity and bypasses physical Armor. At 0 the AI becomes "
                }
                <strong>{"Inoperative"}</strong>
                {
                  ", drops all Control and loses its Operations and Reactions. An Action with an adjacent powered diagnostic rig and a successful Engineering test reboots it at 2 Integrity. If the active core is destroyed or lost, boot at a reachable backup at the start of the next scene with 2 Integrity and 1 Bandwidth. Use a safe rest to restore the rest. A physical shell has its own Hull and can be driven using your Operation."
                }
              </p>
              <p>
                <strong>{"Training limits."}</strong>
                {
                  " Each sheet has five Trained, three Expert and two Master slots. Moving a skill to a new rank releases its old slot."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#injury"}>{"← Injury conditions and travel"}</a>
              <a className={"next"} href={"#modes"}>
                {"Companion and Overwatch →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"modes"} hidden>
            <p className={"eyebrow"}>{"AI RULES"}</p>
            <h1 id={"modes"} tabIndex={-1}>
              {"Companion and Overwatch"}
            </h1>
            <div className={"prose"}>
              <h2>{"The Overseer on duty"}</h2>
              <p>
                {
                  "An Overseer is the crew member who sees the mission from its station. An Operator might watch the docking cameras while an AI coordinates suit telemetry. On your turn, tell one teammate what you can verify and use an available action to help. Choose the beginning or end of the round for your station turn. You have one Action and one Bonus Action. With an Operator body you can deploy into the field. Track that body’s position and use only feeds and devices you can still reach. Your class and its subclass or AI specialization continue to describe how you work."
                }
              </p>
              <p>
                {
                  "Choose a mode when a scene starts. In an encounter you may use your Operation to change mode or move residency to a reachable, willing node. Keep your existing initiative slot through that encounter. An Operator and an AI can each take part in one Companion link at a time. The partnership requires agreement from both players."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Mode"}</th>
                      <th scope={"col"}>{"Host and reach"}</th>
                      <th scope={"col"}>{"Tactical use"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Companion"}</td>
                      <td>
                        {
                          "Reside in a linked Operator’s pocket core, rig or port. Reach their authorized gear and the local network through their uplink."
                        }
                      </td>
                      <td>
                        {
                          "Share the host’s initiative slot. Aim Link supports your host as a Reaction. The AI player may use its Operation for something else."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Overwatch"}</td>
                      <td>
                        {
                          "Reside on a powered core, vehicle or relay. Monitor your own network zone and up to two other zones with a working route."
                        }
                      </td>
                      <td>
                        {
                          "Roll your own d100 initiative at the start of an encounter. Give tactical assistance across your monitored zones and work on remote controls."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Isolated"}</td>
                      <td>
                        {
                          "A jam or broken route limits you to connected local ports, your current shell and physically attached gear."
                        }
                      </td>
                      <td>
                        {
                          "Use local Operations. An ally with a working relay or hardline can reconnect you."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {"A "}
                <strong>{"network zone"}</strong>
                {
                  " is a group of devices on one local controller. A corridor camera circuit and a sealed hangar each might have their own zone. A route is an authorized or breached link between zones. A relay extends a working route. A hardline joins two adjacent ports and bypasses wireless jamming. A camera feed can establish line of sight for support. It grants a hacking route only if its network connects to the target."
                }
              </p>
              {"\n"}
              <h2>{"Actions every AI knows"}</h2>
              {"\n"}
              <p>
                <strong>{"Aim Link"}</strong>
                {
                  " (Companion Reaction, 1 Bandwidth). When your willing host declares a Firearms, Melee or Pilot test, use available sensors or their optics to grant +10 Aid before the roll."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Aim Brief"}</strong>
                {
                  " (Overwatch Operation, 1 Bandwidth). Give one willing ally you can observe +10 Aid on their next Firearms, Melee or Pilot test by the end of their next turn. Specify the target or maneuver. A brief is spent on the attempted test."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Reassure"}</strong>
                {
                  " (Operation, 1 Bandwidth). Talk to a willing ally over a working link. They gain 1 Confidence or clear Shaken. Each recipient can benefit once per scene, including upgraded versions of Reassure."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Scan or watch"}</strong>
                {
                  " (Operation). Roll Scan against the scene difficulty to learn Security, a known output and one possible path for a reachable device. As Overwatch, you may instead reserve your Reaction to warn a monitored ally about a specific visible trigger. Give that ally +10 Aid on a Notice or Pilot test against that trigger before your next turn."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Drive"}</strong>
                {
                  " (Operation). Use your own shell or a seized asset’s move and one action. Apply the rules under "
                }
                <a href={"#targets"}>{"What you can control"}</a>
                {". "}
                <strong>{"Defend"}</strong>
                {" uses a Reaction as described in "}
                <a href={"#hacks"}>{"Intrusion and defense"}</a>
                {"."}
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#ai-build"}>{"← Create an AI character"}</a>
              <a className={"next"} href={"#hacks"}>
                {"Intrusion and defense →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"hacks"} hidden>
            <p className={"eyebrow"}>{"AI RULES"}</p>
            <h1 id={"hacks"} tabIndex={-1}>
              {"Intrusion and defense"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Any AI can attempt a hack. An Operator needs an interface terminal and a working route. In an encounter, pay 1 Bandwidth and an Operation as an AI, or 1 Focus and an Action as an Operator. Use the same Intrusion procedure in either case. An already-authorized control works as an ordinary interaction and still uses the appropriate action in an encounter."
                }
              </p>
              {"\n"}
              <h2>{"Choose the operation before you roll"}</h2>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Find a route."}</strong>
                  {
                    " Connect by radio to a reachable network, by a working relay to another zone, or by physical hardline at Engaged. An isolated device needs physical access unless a rule supplies a route. A manual tool has no digital controller to target."
                  }
                </li>
                <li>
                  <strong>{"Check Security and access."}</strong>
                  {
                    " Subtract 10 per Security tier. A hardline gives +10. An existing foothold gives +10 on that device. A foothold lasts through the scene, a reboot, or a purge. It also reveals one available output."
                  }
                </li>
                <li>
                  <strong>{"Declare Breach, Command, Seize or Purge."}</strong>
                  {
                    " Breach needs one degree and creates a foothold. Command needs a foothold and one degree for a single listed transient output. "
                  }
                  <strong>{"Seize"}</strong>
                  {" needs a foothold and two degrees for sustained control. "}
                  <strong>{"Purge"}</strong>
                  {
                    " needs one degree and authorized access or a foothold. It clears one intruder’s foothold and Control on that device."
                  }
                </li>
                <li>
                  <strong>{"Resolve opposition and Trace."}</strong>
                  {
                    " The target’s defender may spend a Reaction before the roll and oppose with Firewall, or Engineering if defending from an authorized crew terminal. The intruder keeps the usual Security penalty. On a defender win or an insufficient degree result, the hack fails. Spend the action and resource either way."
                  }
                </li>
              </ol>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Security"}</th>
                      <th scope={"col"}>{"Modifier"}</th>
                      <th scope={"col"}>{"Example"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"0"}</td>
                      <td>{"+0"}</td>
                      <td>
                        {"Public panel or unprotected maintenance actuator"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"1"}</td>
                      <td>{"−10"}</td>
                      <td>{"Commercial optic, camera or utility drone"}</td>
                    </tr>
                    <tr>
                      <td>{"2"}</td>
                      <td>{"−20"}</td>
                      <td>
                        {
                          "Guard turret, encrypted cargo controls or military bot"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"3"}</td>
                      <td>{"−30"}</td>
                      <td>{"Vault or restricted command system"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Trace and countermeasures"}</h2>
              {"\n"}
              <p>
                {"Track "}
                <strong>{"Trace 0–3"}</strong>
                {
                  " for each intruder on each hostile network zone. Gain 1 on a failed hack, or 2 total on a natural 96–100. A successful Seize in Security 3 adds 1. Reaching or crossing 2 alarms the network and identifies the route. Reaching 3 expels the intruder, clears their footholds and Control in that zone, and blocks remote attempts until scene end or an authorized reset. An AI loses 2 Integrity when expelled. Attempting a hardline while locked out still costs a turn and a resource. Expulsion damage triggers only on reaching 3. A reset restores Trace to 0. The GM announces the alarm and the response."
                }
              </p>
              {"\n"}
              <blockquote>
                {
                  "An AI with Intrusion 60 uses a hardline against Security 2. Breach TN is 50. On its next turn the foothold raises TN to 60. A roll of 34 succeeds by 26 and meets the two-degree requirement for Seize."
                }
              </blockquote>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#modes"}>{"← Companion and Overwatch"}</a>
              <a className={"next"} href={"#targets"}>
                {"What you can control →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"targets"} hidden>
            <p className={"eyebrow"}>{"AI RULES"}</p>
            <h1 id={"targets"} tabIndex={-1}>
              {"What you can control"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "The GM sets a device’s Security and available outputs. A single hack targets one device unless a program says otherwise. If the intended effect is unavailable, say what is possible before the player spends a turn. An access record is specific to its device, even inside a shared network zone."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Target"}</th>
                      <th scope={"col"}>{"Command with a foothold"}</th>
                      <th scope={"col"}>{"Seize with a foothold"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Smart weapon in a hand"}</td>
                      <td>
                        {
                          "Disable its optic or electronic firing for one owner turn. Physical backup operation depends on its tags."
                        }
                      </td>
                      <td>
                        {
                          "Use Command for a held weapon. The holder chooses where to aim and whether to keep holding it."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Unattended powered gun or turret"}</td>
                      <td>
                        {
                          "Lock traverse, eject its cell, or put it in standby through its controls."
                        }
                      </td>
                      <td>
                        {
                          "Drive its motorized mount and fire from its own loaded ammunition."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Non-sapient bot or drone"}</td>
                      <td>
                        {"Move it up to Move, halt it, or mute one sensor."}
                      </td>
                      <td>
                        {
                          "Drive it using its Move and one listed action on later turns."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Airlock door lights or crane"}</td>
                      <td>
                        {
                          "Pulse one actuator, toggle a light bank or move a load one band within its design."
                        }
                      </td>
                      <td>
                        {
                          "Drive one actuator per Operation. Independent physical safety locks also require a bypass."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Camera or alarm"}</td>
                      <td>
                        {
                          "View a live feed, replay its last event, or suppress one alert."
                        }
                      </td>
                      <td>
                        {
                          "Drive one authorized output per Operation while control lasts."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Sapient AI or restricted boss"}</td>
                      <td>
                        {
                          "Use a reachable subsystem as its own target, such as an optic, lift door or secondary gun."
                        }
                      </td>
                      <td>
                        {
                          "The player or GM retains agency of the sapient character. The GM can specify separately seizable subsystems."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Using a controlled asset"}</h2>
              {"\n"}
              <p>
                <strong>{"Two degrees"}</strong>
                {" give Control through the end of your next turn. "}
                <strong>{"Three degrees"}</strong>
                {
                  " give it through the end of your second next turn. A fresh Seize roll can renew Control. An intruder can control one asset at a time. Seizing a new one releases the first. Release voluntarily for free."
                }
              </p>
              {"\n"}
              <p>
                {
                  "Control replaces the asset’s normal turn with your Drive action. It does not act when first seized. On a later turn spend one Operation, or one Action for a crew operator, to use its Move and one action. Use an AI’s Gunnery or Pilot when rolling from the controls. A crew operator uses Firearms or Pilot. If a stat block gives a lower mounted weapon TN, use that TN as a cap before situational modifiers. An asset acts at most once per round and has its own Hull or Vitality and ammo. Release returns its normal turn on its next scheduled slot when it has not already acted that round."
                }
              </p>
              {"\n"}
              <p>
                {
                  "Sensors, joints, station valves and remote mounts can only produce their designed outputs. The seized bot’s owner or another intruder can attempt Purge. The GM can name accessible cables and manual releases, so the crew can contest control physically as well as over the network."
                }
              </p>
              {"\n"}
              <blockquote>
                {
                  "Mica scores 2 degrees on Seize against a turret. On the next turn, Mica Drives it and rolls Gunnery TN 55. A roll of 23 earns 2 degrees. The turret rolls 5 on 1d8 and adds 1 for the second degree, dealing 6 damage before Armor and uses one round of its ammo. Mica the Hijacker can Drive it for one more turn on their first Seize of the scene."
                }
              </blockquote>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#hacks"}>{"← Intrusion and defense"}</a>
              <a className={"next"} href={"#rivalry"}>
                {"Rival AIs and crew conflict →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"rivalry"} hidden>
            <p className={"eyebrow"}>{"AI RULES"}</p>
            <h1 id={"rivalry"} tabIndex={-1}>
              {"Rival AIs and crew conflict"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "AI players can refuse a request, negotiate for payment, keep their own counsel or serve a rival obligation. Choose at setup how far conflict can go. Agree on the stakes as players. The characters can discover the motive and culprit during the story."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Table agreement"}</th>
                      <th scope={"col"}>{"What play looks like"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Cooperative"}</td>
                      <td>
                        {
                          "Disagreements and negotiation. Resolve direct interference with other PCs as an agreed scene."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Rival objectives"}</td>
                      <td>
                        {
                          "Secret missions, competing claims and selective information can affect the shared job. Agree on any direct sabotage that affects a PC."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Open conflict"}</td>
                      <td>
                        {
                          "The table permits agreed PC-versus-PC stakes such as a weapon lockout, contested hack or brief diversion. Confirm irreversible harm for the affected player before it enters play."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Interfere using the same rules"}</h2>
              {"\n"}
              <p>
                {
                  "State the action and stakes to affected players before dice are rolled. They can agree to the risk while their characters remain unaware. Target actual reachable equipment. Crew gear defaults to Security 1 and hardened gear to Security 2. Use normal access, Intrusion, Trace and control limits. The owner can spend a Reaction to oppose via authorized Engineering or have a defending AI oppose with Firewall. A hostile success that targets gear controls the equipment. The player chooses their character’s thoughts, actions and response."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Emergency disconnect"}</strong>
                {
                  " (Reaction). An Operator or AI can sever their own voluntary Companion link when interference is declared. Remove that route and any footholds gained only through it, release Control obtained through it and resolve whether another valid route exists. The core remains intact. The AI works from its present local core if connected, or can boot from its backup at the next scene. The Operator can use manual gear, reconnect willingly or seek a physical hardline."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Example of betrayal."}</strong>
                {
                  " The AI Hal receives orders to stop the crew moving a sealed crate. At a table that allows rivalry, Hal reports its coordinates to a quiet faction. If Hal instead tries to freeze the pilot’s smart sidearm, the player states the risk to the pilot’s player first. The pilot can disconnect, contest the hack or accept the danger and reach for a mechanical backup. On a successful Command, the electronic firing lock lasts until the end of the pilot’s next turn."
                }
              </p>
              {"\n"}
              <h2>{"Example of a paired turn"}</h2>
              {"\n"}
              <p>
                {
                  "Lio and Mica share a slot. Mica acts first and spends 1 Bandwidth on Breach against a guard drone. Its Intrusion TN is 50 through a hardline and its roll of 37 establishes a foothold. Lio declares a carbine shot from cover. Mica spends another Bandwidth and its Reaction on Aim Link. Lio’s Firearms 55 becomes 65, then 55 again after the target’s partial cover. A roll of 32 earns two degrees. The carbine rolls 5 on 1d8 and adds 1 for the second degree, dealing 6 damage before Armor. Next round Mica may attempt Seize while Lio keeps acting independently."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#targets"}>{"← What you can control"}</a>
              <a className={"next"} href={"#vanguard"}>
                {"Vanguard →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"vanguard"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Take the position the rest of the crew needs to survive. At a boarding ramp, decide whether to screen the medic, lead the crossing or keep the approach covered."
              }
            </p>
            <h1 id={"vanguard"} tabIndex={-1}>
              {"Vanguard"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Hold a doorway, pull an ally out of a firefight or go first through a breach. Vanguards thrive when they can choose where the enemy meets the crew."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 15 + Body bonus. Focus 4. Train three of Athletics, Brawl, Endure, Firearms, Melee, Notice and Command. Take a Tactical Vest, Knife and either a Carbine or Breacher Shotgun."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Hold the Line."}</strong>
                {
                  " When you Guard, gain +1 Armor until the start of your next turn."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Bulwark"}
                open
              >
                <summary>{"Bulwark"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Stand beside the ally most likely to draw fire. Your line is strongest when nobody has to cross open ground alone."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, use your Reaction to take a direct hit meant for an Engaged ally. Apply your own Armor where applicable. The ally remains in place. At level 3, reduce the redirected damage by 2 after Armor. At level 5, gain 1 Confidence if the redirected hit leaves you above 0 Vitality."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Shield Step."}</strong>
                    {
                      " When you redirect a hit with Bulwark, you can move up to 10 ft into Engaged range of the ally before taking it. You need a clear path."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Take Cover."}</strong>
                    {
                      " Once per scene after you redirect a hit, the protected ally can move 7 ft into cover immediately. Their Reaction stays available."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Reinforced Guard."}</strong>
                    {
                      " When Hold the Line grants Armor, a willing ally within Engaged of you also gains +1 Armor while they remain in range. This benefit ends with your Guard."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Last Line."}</strong>
                    {
                      " Once per job when up to three allies at Near would take damage from the same attack or hazard, use your Reaction and 2 Focus to reduce each ally's damage by 6 after Armor."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Breach Trooper"}
              >
                <summary>{"Breach Trooper"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Turn a narrow entrance into a route the rest of the team can use. Go first and make room for the second person through."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, if you move at least 10 ft before attacking at Near with a shotgun, treat partial cover as open. At level 3, your first shotgun hit each turn deals +1 damage if you moved at least 10 ft first. At level 5, once per scene, that hit also Dazes its target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Shock Entry."}</strong>
                    {
                      " Once per scene after your shotgun hits with 2 degrees following a move of at least 10 ft, one other hostile creature within 7 ft of the target is Shaken if it can hear or see the breach."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Clear the Lane."}</strong>
                    {
                      " Your first qualifying shotgun attack after moving at least 10 ft in a scene treats reinforced cover as partial cover. Breach Trooper still treats ordinary partial cover as open."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Follow Through."}</strong>
                    {
                      " When your shotgun hit drops a target to 0 Vitality or Hull, move up to 10 ft immediately. Once per round."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Decisive Breach."}</strong>
                    {
                      " Once per job, spend 2 Focus when attacking with a shotgun after moving at least 10 ft. Make one attack against each of two targets within Near. Both shots must be available. Apply your level damage bonus to one hit."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Heavy Gunner"}
              >
                <summary>{"Heavy Gunner"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Cover a lane while allies move. Choose a firing position with a clear view of the approach they need."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Stable Platform."}</strong>
                    {
                      " Once per scene, ignore the Heavy penalty on a Burst attack after moving up to 10 ft on that turn. You can also take +10 once per scene on an Athletics test to anchor a heavy weapon or mount."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Fire Control."}</strong>
                    {
                      " Once per scene when your Burst hits with 2 degrees, the target is Slowed. A non-sapient mobile machine can be Slowed by the same effect."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Watch the Gap."}</strong>
                    {
                      " A Guard attack with a Burst weapon can use Burst. If you spend two shots and hit, give one willing ally who sees the attack +10 Aid on their next Firearms test against that target by the end of their next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Controlled Sweep."}</strong>
                    {
                      " Once per scene when firing a Burst, choose one visible enemy within 10 ft of the target. On a hit that earns 2 degrees, the chosen enemy is Shaken."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Steady Mount."}</strong>
                    {
                      " Take +10 on your first Burst attack each scene when you have stayed in place since the start of your current turn or fire from a stable vehicle mount."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Reserve Feed."}</strong>
                    {
                      " Your first Burst each scene adds its normal +1 base damage while spending only one shot. At least one shot must be loaded."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Lock the Corridor."}</strong>
                    {
                      " Once per job, spend 2 Focus as an Action to fire a Burst and establish Guard on the same lane. On a hit the target is Slowed. The later Guard attack spends its own ammunition and Reaction."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Driving Strike"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Make a Brawl or Melee attack. On a hit, push the target up to 7 ft after damage. On 2 or more degrees, you may step into the space it left."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Brace"}</strong>
                {
                  " (Level 1 · Reaction · 1 Focus · Self). When a direct hit would deal damage to you, reduce the damage by 3 after Armor."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Suppressive Burst"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · weapon range). Attack one target with a Burst weapon and spend two shots. Use the normal Burst damage bonus. A hit also makes the target Shaken."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Steel Step"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Self). Move up to 13 ft, then attack once with a melee weapon or sidearm. This movement follows normal terrain rules. Your attack deals 1 less damage before Armor."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Rally Line"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Near). Choose up to two willing allies who hear you. End Exposed on them and give each +1 Armor until the start of your next turn."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"At the table."}</strong>
                {
                  " A Bulwark can Guard a ladder while their AI scans the landing above. A Breach Trooper can use Steel Step to close distance, or a normal Move and shotgun attack to trigger their subclass."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Covering Sweep"}</strong>
                {
                  " (Level 8 · Action · 2 Focus · weapon range). Make one Burst attack. On a hit, the target is Shaken, and one willing ally at Near can use their Reaction to move 10 ft toward cover."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Armored Advance"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Near). Move up to your Move. Choose one ally who started within Engaged. They may use their Reaction to follow your route and gain +1 Armor until your next turn starts."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Break the Charge"}</strong>
                {
                  " (Level 16 · Reaction · 3 Focus · Engaged). When a hostile creature enters Engaged range of you, make a legal Melee or Brawl attack against it. A hit Slows it, and at 2 degrees it stops its current movement. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#rivalry"}>{"← Rival AIs and crew conflict"}</a>
              <a className={"next"} href={"#operative"}>
                {"Operative →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"psion"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Choose whose attention, perception or position matters most. Coordinate with your companion so a psychic opening comes when an ally can use it."
              }
            </p>
            <h1 id={"psion"} tabIndex={-1}>
              {"Psion"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Shape attention, transmit impressions and release bursts of psychic force. Most techniques require a mind you can perceive. An artificial mind can participate if it has a compatible sensory interface."
                }
              </p>
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 11 + Body bonus. Focus 6. Train three of Channel, Discipline, Empathy, Attunement, Notice and Influence."
                }
              </p>
              <p>
                <strong>{"Signature · Quiet channel."}</strong>
                {
                  " Once per scene, exchange one sentence silently with a willing mind at Near. The recipient may answer immediately. The link ends after the reply."
                }
              </p>
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Echo Reader"}
                open
              >
                <summary>{"Echo Reader"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Interpret the psychic impressions a scene leaves behind and distinguish a clear memory from a misleading echo."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, use an Action and roll Empathy against a willing subject at Near. Learn the strongest sensation they remember from the last hour. At level 3, you may give the remembered sensation to one willing ally at Near. They gain +10 on one check to identify its source. At level 5, you may ask the subject for a second detail from the same memory."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Long echo."}</strong>
                    {
                      " You can read a willing subject across a live two-way relay for 1 additional Focus."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Steady witness."}</strong>
                    {
                      " Once per scene, a subject who shares a memory with you may clear Shaken."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Chorus."}</strong>
                    {
                      " Two allies may benefit from Shared Recall, each on a separate check."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Living archive."}</strong>
                    {
                      " Once per job, spend 2 Focus to compare the memories of three willing witnesses and ask the GM which single detail appears in all three."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Kinetic Savant"}
              >
                <summary>{"Kinetic Savant"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Turn concentration into directed force, moving an obstacle or creating space for an ally."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, use your Reaction and 1 Focus to reduce damage to an ally at Near from falling debris by 3. At level 3, force Catch reduces damage by 4 and steadies the ally on their feet. At level 5, after Force Catch, you may shift one loose object up to 7 ft into an empty space."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Long arm."}</strong>
                    {
                      " Force Catch can protect an ally at Far if you have line of sight."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Second catch."}</strong>
                    {
                      " You can use Force Catch twice per scene, spending a Reaction and Focus each time."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Catch field."}</strong>
                    {
                      " When two allies occupy the same space, your Force Catch protects both from the same hazard."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Stillpoint."}</strong>
                    {
                      " Once per job, spend an Action and 3 Focus to suspend loose debris in a Near zone until your next turn. Allies crossing it avoid falling-debris damage for that interval."
                    }
                  </p>
                  {"\n"}
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Mind Blast"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Roll Channel at Near. Oppose the Discipline of one perceived conscious target. On a win deal 1d4 Neural damage plus degrees and give the target a penalty die on its next Notice or Scan check before your next turn."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Thought Thread"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Roll Empathy at Near. On success link two willing minds for one round. Each may send one short phrase silently, including while separated by cover."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Vector Hand"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Roll Channel at Near. On success slide one unattended object of up to 10 kg up to 10 ft to a visible empty space."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Psychic Screen"}</strong>
                {
                  " (Level 2 · Reaction · 1 Focus · Near). Roll Discipline at Near. When an ally would take neural damage, roll Discipline. On success reduce that damage by 2 after other reductions."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Borrowed Senses"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Near). Roll Empathy at Near. A willing ally lets you see or hear through one of their senses for one minute on success. Either participant can end the link."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Memory Beacon"}</strong>
                {
                  " (Level 6 · Action · 2 Focus · Near). Roll Discipline at Near. On success, a willing ally recalls one agreed landmark whenever their sense of direction changes. They gain one bonus die on their next Navigation or Anchor Sense check this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Resonant Pulse"}</strong>
                {
                  " (Level 8 · Action · 3 Focus · Near). Roll Channel at Near. Oppose up to two perceived minds separately with Discipline using the same roll. Each target you beat becomes Shaken until the end of its next turn. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Phantom Double"}</strong>
                {
                  " (Level 12 · Reaction · 2 Focus · Near). Roll Empathy at Near. When a perceived foe targets an ally, oppose the foe’s Discipline. On a win the foe perceives a second image and takes one penalty die on that attack. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Still Chorus"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · Near). Roll Discipline at Near. On success, choose up to three willing allies. Each clears Shaken and may exchange a single silent instruction with you before your next turn. Once per job."
                }
              </p>
              {"\n"}
            </div>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"operative"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Choose the route and timing of an encounter. You give the crew options by spotting danger, reaching an objective quietly or drawing a guard away from a teammate."
              }
            </p>
            <h1 id={"operative"} tabIndex={-1}>
              {"Operative"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Get past an occupied checkpoint, turn a camera away from the crew or take the shot from an unexpected position."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 10 + Body bonus. Focus 5. Train three of Stealth, Sleight, Firearms, Melee, Deceive, Investigation and Intrusion. Take Scoutweave, a Sidearm, a Knife and a Bypass Kit."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Clean Approach."}</strong>
                {
                  " Your first hit each scene against an observer you were Hidden from has Pierce 1."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Infiltrator"}
                open
              >
                <summary>{"Infiltrator"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Reach an objective without announcing the team. Learn the routines of a place and leave a way out."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, take +10 on a Deceive test when impersonating a role you have prepared. At level 3, a successful impersonation with 2 degrees also gets an incidental credential or escort that the fooled NPC could legitimately provide. At level 5, once per job, prepare a second plausible identity during a breather, with ordinary props sourced from the location."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Cover Story."}</strong>
                    {
                      " Once per scene when your prepared impersonation succeeds, one willing ally posing as your escort gets +10 Aid on the next related Deceive or Influence test that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Credential Audit."}</strong>
                    {
                      " On 2 degrees with Investigation or Deceive, ask which person can provide one real permission you need. The GM names the contact and the needed proof."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Keep the Cover."}</strong>
                    {
                      " Once per scene, reroll a failed Deceive test that would expose your prepared identity. Use the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Open the Door."}</strong>
                    {
                      " Once per job, after you succeed on Deceive with 2 degrees against a person who can authorize passage, your party can pass one checkpoint under that identity. Physical searches can still expose concealed objects."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Blade Ghost"}
              >
                <summary>{"Blade Ghost"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Work at arm’s length in the gaps between enemy positions. Isolate one threat before the fight spreads."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, a Melee hit from Hidden deals +2 damage. At level 3, that hit has Pierce 2. At level 5, it also Dazes the target if the hit earns at least 2 degrees."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · In and Out."}</strong>
                    {
                      " After a Melee attack from Hidden hits, you may move up to 7 ft into available concealment. Once per scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Silent Takedown."}</strong>
                    {
                      " When a Melee hit from Hidden drops a non-boss enemy to 0, take +10 on your next Hide test that scene if no observer has a clear line of sight to you."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Blade Cover."}</strong>
                    {
                      " Once per scene when a creature attacks an Engaged ally and you are Hidden from that attacker, use a Reaction and 1 Focus to make a legal Melee attack. Roll it after their attack resolves."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Ghost Cut."}</strong>
                    {
                      " Once per job, spend 2 Focus when you make a Melee attack from Hidden. On a hit gain Pierce 3, deal +3 damage, and Daze the target. At 2 degrees the target is also Exposed."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Recon Scout"}
              >
                <summary>{"Recon Scout"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Move ahead, mark what you can verify and report back before the team commits."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Survey Route."}</strong>
                    {
                      " Once per scene take +10 on Notice, Investigation or Survival to find a concealed approach or identify a visible trap. On success say which approach you report to the crew."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Field Report."}</strong>
                    {
                      " After you use Survey Route successfully, give one willing ally +10 Aid on a related Stealth, Notice or Survival test before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Quiet Checkpoint."}</strong>
                    {
                      " Once per scene when you successfully Hide, choose a willing Engaged ally with concealment. They get +10 Aid on their next Hide test before your next turn ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Read the Ambush."}</strong>
                    {
                      " If you succeed on Notice to identify an ambush, warn one ally who can hear you. That ally gains +10 Aid on their first defense or movement test against it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Route Memory."}</strong>
                    {
                      " When you retrace a path you personally surveyed, once per scene reroll a failed Survival or Stealth test caused by an obstacle on that path. Use the second result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Clear a Way."}</strong>
                    {
                      " Once per scene after you find a safe route with Notice or Survival, choose up to two willing allies. Each gets +10 Aid on their first test to use the route that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Undetected Entry."}</strong>
                    {
                      " Once per job, roll Stealth for an approach you have surveyed. On 2 degrees, up to three willing allies behind you can use your result against the same observers until they separate, attack or leave concealment."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Smoke Pellet"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Deploy a smoke cloud in a 10 ft radius until the start of your next turn. It provides concealment for Hide and reinforced cover against attacks that cross it. Wind or venting can clear it sooner."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Quiet Entry"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Use a Bypass Kit and roll Sleight or Engineering with +10 against a mechanical lock. On success open it. With 2 degrees, you can return the lock to its original state after passing."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Ghost Shot"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · weapon range). Make one Firearms attack against an observer you are Hidden from. If you hit, the target is Dazed. The shot reveals you normally."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Fade Out"}</strong>
                {
                  " (Level 2 · Reaction · 1 Focus · Self). After an enemy declares a direct attack on you and before it rolls, move up to 7 ft into accessible cover. Recalculate the attack using your new cover. If it no longer has a legal shot, the attacker may redirect it to another eligible target."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"False Order"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Near or comms). Oppose Deceive against one NPC’s Notice using a believable identity or command. On success they spend their next Move following a plausible instruction. They can take their Action normally. A clearly self-destructive order needs a different approach."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"At the table."}</strong>
                {
                  " Ask the AI to check logs before claiming a false identity. An Infiltrator can create access for the whole group, while a Blade Ghost can prepare cover and a clean retreat."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Long Shadow"}</strong>
                {
                  " (Level 8 · Action · 2 Focus · Self). Make a Hide test where concealment exists. On success you may move up to 13 ft while Hidden through that concealment. Observers with a clear view still see you."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Prepared Diversion"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Near). Use tools or a credible disguise to oppose Deceive against a visible NPC's Notice. On a win it uses its next Move to check one safe point you designate nearby."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Vanish from Sight"}</strong>
                {
                  " (Level 16 · Reaction · 3 Focus · Self). When a direct attack is declared against you, move up to 10 ft into physically reachable concealment or cover before the roll. If you reach concealment you can immediately attempt Hide against that attacker. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#vanguard"}>{"← Vanguard"}</a>
              <a className={"next"} href={"#ace"}>
                {"Ace →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"ace"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Treat the vehicle as part of the team. Decide where it must be next, who needs a ride and how long you can hold that position."
              }
            </p>
            <h1 id={"ace"} tabIndex={-1}>
              {"Ace"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Fly through debris, keep a shuttle out of a firing line or carry the same instincts into a close-quarters chase."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 11 + Body bonus. Focus 5. Train three of Pilot, Firearms, Notice, Athletics, Survival, Engineering and Discipline. Take Scoutweave, a Heavy Pistol, a Repair Kit and a Sealed Suit."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Seat Time."}</strong>
                {
                  " Once per scene, reroll a failed Pilot test before resolving its aftermath. Use the second result. A test can be rerolled once."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Courier"}
                open
              >
                <summary>{"Courier"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Deliver people, evidence or cargo through a closing window. Plan around what has to arrive intact."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, add 7 ft to your Move while wearing a working Sealed Suit with thrusters. Add 1 band to your vehicle’s maximum Move when personally at the helm. At level 3, once per scene, a successful risky Pilot test bypasses one obstacle without using extra Move. At level 5, after a favorable opposed Pilot result in a chase, you can open or close one additional band once per scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Traffic Line."}</strong>
                    {
                      " Once per scene when you pass an obstacle with Pilot, one following ally who receives your route gets +10 Aid on their next Pilot test to pass the same obstacle."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Hold the Course."}</strong>
                    {
                      " After a successfully contested Pilot move in your vehicle, use a Reaction and 1 Focus to reduce collision damage to your craft by 3 before the start of your next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Carry Them Through."}</strong>
                    {
                      " Once per scene when you safely pass a hazard while towing a compatible asset, the asset passes the same hazard and remains on your tow line."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Run the Blockade."}</strong>
                    {
                      " Once per job as part of your Move, spend 2 Focus and make a Pilot test to cross a contested route. On 2 degrees, advance three bands and pick one linked friendly craft that can use the passage on its next turn with +15 Aid."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Interceptor"}
              >
                <summary>{"Interceptor"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Read another craft’s intentions and take the position it needs next."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, take +10 on your first Firearms attack each scene after moving at least 10 ft or steering a craft one band. At level 3, your mounted weapon hits have Pierce 1. At level 5, once per scene, a successful attack with a mounted weapon also Slows a moving vehicle until its pilot’s next turn ends. A vehicle’s reduced Move is rounded down to a minimum of one band."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Vector Fire."}</strong>
                    {
                      " Once per scene when you hit with a mounted weapon after moving a band, expose one weakness in the target's flight path. A willing ally you can contact gets +10 Aid on their next attack against that vehicle before your next turn ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Close Pursuit."}</strong>
                    {
                      " Once per round after winning opposed Pilot in a chase, your mounted weapon attack on that quarry gains +10 until your turn ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Controlled Burst."}</strong>
                    {
                      " On your first successful mounted weapon hit in a scene, deal +2 damage if you moved at least one band this turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Clean Intercept."}</strong>
                    {
                      " Once per job when a vehicle you can reach in one band would escape pursuit at Distant, spend a Reaction and 2 Focus and oppose Pilot. On a win close one band and make one legal mounted weapon attack if that mount has yet to fire this round."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Rescue Pilot"}
              >
                <summary>{"Rescue Pilot"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Bring the ship close enough for an extraction and keep it steady until the last passenger is aboard."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Secure the Pickup."}</strong>
                    {
                      " Once per scene take +10 on Pilot to approach a stranded target or dock at a damaged airlock. On success name a safe point where rescuers can work."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Tractor Line."}</strong>
                    {
                      " Once per scene after a successful Pilot test at Engaged docking distance, tow one compatible disabled craft with a working coupling. While towing, your vehicle Move is reduced by one band, minimum one."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Brace the Passengers."}</strong>
                    {
                      " When your piloted vehicle takes collision damage, once per scene use a Reaction and 1 Focus to reduce the final damage by 3. Every passenger in a secured seat remains seated."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Tight Landing."}</strong>
                    {
                      " When using Secure the Pickup, a success with 2 degrees grants your craft partial cover from one announced direction until it next moves."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Get Them Aboard."}</strong>
                    {
                      " Once per scene, on a successful docking Pilot test, one willing adjacent character can board using their Reaction if the hatch is open and the transfer is safe."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Rescue Under Fire."}</strong>
                    {
                      " Once per scene, during your Move, spend 1 Focus to steer one band to a willing distressed craft before your normal movement. Apply any hazard test and follow normal towing limits."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Bring Them Home."}</strong>
                    {
                      " Once per job when a collision would disable your craft, use a Reaction and 2 Focus and roll Pilot. On success end with 1 Hull and complete one safe docking or landing if a reachable place exists."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Jink"}</strong>
                {
                  " (Level 1 · Reaction · 1 Focus · Self or your vehicle). Impose −15 on one declared attack before it rolls if you can maneuver and moved since the start of your last turn."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Firing Pass"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · weapon range). Move 10 ft on foot or steer your vehicle one extra band, then make one Firearms attack with a ready weapon. A risky extra band still calls for a Pilot test."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Slipstream"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near or one vehicle band). Give one willing ally +10 Aid on their next Pilot test by the end of their next turn. Show them the path using sensors, wake markers or your own movement."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Emergency Landing"}</strong>
                {
                  " (Level 2 · Reaction · 1 Focus · your vehicle). When a failed Pilot test would cause collision damage, halve that damage after Armor, rounded down. Pick a physically reachable surface or dock."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Burn Line"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · your vehicle). Roll Pilot to pass through a hazardous lane. Success lets you steer two additional bands and make one mounted Firearms attack. On failure the GM applies the announced hazard and you cannot fire with this action."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"At the table."}</strong>
                {
                  " Pair with an Overwatch Tactician to cover a chase from multiple cameras. The pilot still decides who boards, what to risk and when to abort."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Thread the Gap"}</strong>
                {
                  " (Level 8 · Action · 2 Focus · your vehicle). Roll Pilot to pass a hazardous junction. On success steer one extra band, and a separate willing passenger may use their Reaction to operate an adjacent available control."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Defensive Turn"}</strong>
                {
                  " (Level 12 · Reaction · 2 Focus · your vehicle). Before a declared mounted attack rolls against your craft, oppose Pilot against the attacker’s Pilot if the attacker is maneuvering. On a win the attack takes −20. Armor applies as usual."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Rapid Extraction"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · your vehicle). Make a Pilot test from docking distance while a safe hatch is open. On success board up to two willing people who can reach the hatch, then steer up to two bands. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#operative"}>{"← Operative"}</a>
              <a className={"next"} href={"#engineer"}>
                {"Engineer →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"engineer"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Turn a failing machine into a decision the crew can act on. At a powerless airlock, you might restore local controls, send a drone through or rig an alternate route."
              }
            </p>
            <h1 id={"engineer"} tabIndex={-1}>
              {"Engineer"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Keep failing machines alive, deploy field tools and use the station itself as leverage."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 11 + Body bonus. Focus 5. Train three of Engineering, Intrusion, Science, Investigation, Notice, Firearms and Pilot. Take Scoutweave, a Sidearm, a Tool Kit, an Interface Terminal and a Mote Drone."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Workshop Instinct."}</strong>
                {
                  " Once per scene take +10 on an Engineering test to diagnose or repair a device you can physically reach."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Dronewright"}
                open
              >
                <summary>{"Dronewright"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Extend the crew’s reach through remote bodies. Send a machine where a person cannot safely work."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, you may recover 2 Hull on an owned drone when first deploying it each scene. At level 3, you may move one linked owned drone up to 10 ft once per round for free. This movement counts against that drone’s Move if it is driven in that round. At level 5, once per scene, add +2 damage to an attack you make while driving your owned drone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Recovery Clamp."}</strong>
                    {
                      " Once per scene, an owned drone you Drive can use its action to move an Engaged unattended object of up to 40 kg into its cargo hold or to an adjacent square."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Remote Repair."}</strong>
                    {
                      " You can use Field Repair at the separation between an owned drone and its target if that drone is Engaged and has tools. Spend your Action and resource, and use the drone’s action for the round."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Armored Housing."}</strong>
                    {
                      " One owned drone you maintain during a safe rest has +1 maximum Hull per Engineer level from 17 through 20 and +1 Armor until you prepare a different drone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Field Rebuild."}</strong>
                    {
                      " Once per job, spend an Action and 3 Focus with a Tool Kit at Engaged to bring one recoverable disabled drone to half its maximum Hull, rounded up. It becomes available to Drive on a later turn."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Saboteur"}>
                <summary>{"Saboteur"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Recognize the machine a hostile plan depends on and create an opening for the team by disabling it in play."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, ignore 1 point of Trace gained from one hack you attempted over a hardline each scene. At level 3, once per scene when Command toggles a device off, you may delay its own audible or visible fault alarm until the end of your next turn. Network Trace still uses its rules. At level 5, on one hardline hack per scene, treat Security as one tier lower to a minimum of 0."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Read the Wiring."}</strong>
                    {
                      " After a successful Engineering or Science test to identify a device's functions, learn one local service port and one non-destructive shutdown method, if available."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Quiet Reset."}</strong>
                    {
                      " Once per scene when you clear a device's network lockout using its authorized reset, grant +10 Aid to the next ally who hacks that device before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Isolate the Fault."}</strong>
                    {
                      " When Purge Cable succeeds, one connected ally may immediately choose to disconnect a second nearby device they own as a free action. The ally chooses its reconnection."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Take the Grid."}</strong>
                    {
                      " Once per job, spend 3 Focus and an Action at a physically reachable controller you have authorized access to or a foothold on. On a successful Engineering test at its Security modifier, power down up to three connected non-critical fixtures until the end of your next turn."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Systems Architect"}
              >
                <summary>{"Systems Architect"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep power, controls and backups working as a whole. Decide what can go offline while the crew repairs the rest."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Reinforce a Position."}</strong>
                    {
                      " Once per scene, spend an Action with a Tool Kit at Engaged to improve an existing piece of partial cover to reinforced cover. It lasts until the scene ends or the cover is destroyed."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Safe Route."}</strong>
                    {
                      " During a breather place one working Comms Relay or Hardline Spool you own. The next ally to use that route for an authorized system check takes +10 Aid that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Spare Power."}</strong>
                    {
                      " Once per scene take +10 on Engineering to restore ordinary power to one small room, terminal or lift. Existing access restrictions still apply."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Hardened Panel."}</strong>
                    {
                      " Once per scene as an Action, use a Tool Kit at an authorized device to increase its Security by one tier, maximum 3, until the end of your next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Rapid Reinforcement."}</strong>
                    {
                      " Using Reinforce a Position can also repair a small damaged section of the cover if you have enough material nearby. One ally behind it can stand from prone as a free action."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Redundant Feed."}</strong>
                    {
                      " Spend an Action and 1 Focus at a powered core you own. A willing AI using it can recover 2 Integrity once per scene, up to their maximum."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Emergency Grid."}</strong>
                    {
                      " Once per job, spend an Action and 3 Focus at a powered control with a Tool Kit. On a successful Engineering test, restore service to one room for one scene and set up one working authorized comms route through it."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details>
                <summary>{"Drydock Rigger"}</summary>
                <p>
                  {
                    "Handle damaged fittings, awkward loads and emergency repairs where a vessel meets the dock."
                  }
                </p>
                <p>
                  <strong>{"Level 1 · Drydock Rigger."}</strong>
                  {
                    " Once per scene gain +10 on Engineering to fabricate a replacement ship fitting."
                  }
                </p>
                <p>
                  <strong>{"Level 5 · Relay instruction."}</strong>
                  {
                    " On a success, an ally gains a bonus die on their next check toward the same objective."
                  }
                </p>
                <p>
                  <strong>{"Level 13 · Split watch."}</strong>
                  {" Relay instruction can benefit a second ally."}
                </p>
                <p>
                  <strong>{"Level 20 · Emergency watch."}</strong>
                  {
                    " Once per job, reroll a failed check to fabricate a replacement ship fitting."
                  }
                </p>
              </details>
              <details>
                <summary>{"Habitat Tender"}</summary>
                <p>
                  {
                    "Keep a shelter habitable under pressure. Look after air, heat and the routes residents use to evacuate."
                  }
                </p>
                <p>
                  <strong>{"Level 1 · Habitat Tender."}</strong>
                  {
                    " Once per scene stabilize a failing life-support fixture until the end of the next round on a successful Pressure Systems check."
                  }
                </p>
                <p>
                  <strong>{"Level 3 · Practiced response."}</strong>
                  {
                    " Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."
                  }
                </p>
                <p>
                  <strong>{"Level 5 · Fallback."}</strong>
                  {
                    " Once per job, reroll a failed Pressure Systems check; keep the second result."
                  }
                </p>
                <p>
                  <strong>{"Level 9 · Extended reach."}</strong>
                  {
                    " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                  }
                </p>
                <p>
                  <strong>{"Level 13 · Cross training."}</strong>
                  {
                    " Once per scene an ally at your position may use your Pressure Systems target for one check."
                  }
                </p>
                <p>
                  <strong>{"Level 17 · Second team."}</strong>
                  {
                    " Your level 3 benefit can aid a second ally on the same objective."
                  }
                </p>
                <p>
                  <strong>{"Level 20 · Last reserve."}</strong>
                  {
                    " Once per job keep one refuge habitable for the remainder of a scene."
                  }
                </p>
              </details>
              <details className={"subclass-card"} data-subclass={"Gadgeteer"}>
                <summary>{"Gadgeteer"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Prepare an arsenal before a job and deploy field gadgets or a Mirage Unit when the crew needs a distraction, cover or a route out."
                    }
                  </p>
                  <p>
                    {
                      "You always carry the Mirage Unit regardless of Arsenal slots — it does not cost a slot. It is your most sophisticated build, too complex to improvise and too valuable to leave behind. The Mirage Unit is a compact holographic projector drone treated as an owned drone. It has Vitality 3, no attack capability, hides using your Stealth score, and can reposition up to 10 ft per round as a free action. Field Repair can restore its Vitality. Its projection range is 33 ft from its current position. Once per scene, the Mirage Unit projects a simple silent illusion — a static or looping visual. Observers who interact with it or have cause to doubt it oppose your Engineering against their Notice. On failure they treat it as real. On success they know it is false but cannot locate the Unit unless it is visible. As you level up, the Mirage Unit gains additional capabilities through your subclass progression rather than taking up gadget slots."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Field Arsenal"}</strong>
                    {
                      " Your Arsenal holds 4 prepared gadgets (3 + 1 for level 1). Choose from the Gadget List below. Once per scene per gadget, deploy it as an Action unless otherwise noted. You also learn Improvise — once per scene, build a rough single-use version of any Tier 1 gadget from the list as an Action with a successful Engineering test, using available materials. It breaks after one use."
                    }
                  </p>
                  <p>
                    <strong>{"Level 3 · Expanded Loadout"}</strong>
                    {
                      " Your Arsenal gains 1 additional slot. You may now improvise Tier 1 or Tier 2 gadgets. Additionally, once per scene when a prepared gadget's effect would end, you may spend 1 Focus to extend it by one round."
                    }
                  </p>
                  <p>
                    <strong>{"Level 5 · Mirage Upgrade — Sound Layer"}</strong>
                    {
                      " The Mirage Unit can now accompany visuals with fabricated audio — footsteps, voice loops, distant alarms. Once per scene, one observer who fails Notice against your Engineering is drawn toward the Unit's position for one round unless threatened. While this distraction is active, one willing ally gains +10 Aid on a Stealth test that round. Your Arsenal gains 1 additional slot."
                    }
                  </p>
                  <p>
                    <strong>{"Level 9 · Rapid Deploy"}</strong>
                    {
                      " Once per scene, deploy a prepared gadget as a free action instead of an Action. You still pay any Focus cost. Additionally, you may now improvise Tier 3 gadgets, though they require 2 Focus and an Engineering test at −10. Mirage Upgrade — Doubled Presence. Once per scene, project a moving likeness of you or a willing ally (10 seconds of scan time). Observers oppose your Engineering against Notice. Physical contact or inspection within 3 ft reveals it automatically. While the double is visible to at least one observer, the copied subject gains +10 to Stealth."
                    }
                  </p>
                  <p>
                    <strong>{"Level 13 · Reconfigure on the Fly"}</strong>
                    {
                      " Once per scene during a breather or a moment of downtime within a scene, swap one prepared gadget in your Arsenal for a different known gadget. Additionally, improvised gadgets no longer require an Engineering test if the gadget is Tier 1. Mirage Upgrade — Ghost Signal. Once per scene, the Unit spoofs a sensor signature — thermal, motion, or radio — causing automated systems or an NPC monitoring a feed to register false movement in a direction you choose. Automated systems are fooled automatically. An NPC operator opposes your Engineering against their Investigation. On failure, they respond to the false signal for up to 2 rounds."
                    }
                  </p>
                  <p>
                    <strong>{"Level 17 · Master Toolkit"}</strong>
                    {
                      " Your Arsenal gains 2 additional slots. Once per job, declare that one prepared gadget you use this scene has no Focus cost. Additionally, improvised gadgets of Tier 1 or Tier 2 no longer break after one use — they last the scene. Mirage Upgrade — Persistent Veil. Observers must now earn 2 degrees opposing your Engineering to see through any active Mirage Unit illusion. Once per scene, spend 1 Focus to delay an automatic reveal by one round as the projection dynamically adjusts."
                    }
                  </p>
                  <p>
                    <strong>{"Level 20 · The Full Kit"}</strong>
                    {
                      " Once per job, as an Action, deploy up to three prepared gadgets simultaneously with a single Engineering test. Each activates as if deployed individually. Focus costs are paid separately. If the Engineering test fails, only the first gadget activates. Mirage Upgrade — Total Environment. Once per job, over 1 minute of setup, construct a full scene overlay up to 33 ft × 33 ft — up to 3 looping NPC figures, false signage, false lighting, ambient audio. Observers must beat your Engineering with 2 degrees on Notice or Investigation. Casual observers fail automatically. Once per job, one NPC who fails can be redirected entirely — they leave believing the scene was routine. Physical searches or missing objects can still break the illusion."
                    }
                  </p>
                  <p>
                    {
                      "Declare your carried gadgets at job start. Swap one during a breather. Improvise once per scene with an Action, 1 Focus and an Engineering test unless a later feature changes the cost or test. Use the slots in the level progression. The Mirage Unit occupies no slot."
                    }
                  </p>
                  <h3>{"Gadget list"}</h3>
                  <p>
                    {
                      "Field tools are Tier 1, from Flashbang Capsule through Grav Anchor. Combat and recon tools are Tier 2, from Stun Web through Tether Line. Advanced systems are Tier 3, from Hardlight Barrier through Neural Spike."
                    }
                  </p>
                  <p>
                    {
                      "Flashbang Capsule · Action · 1 Focus · Near Throw at a point within Near range. All creatures within 7 ft who fail Athletics oppose your Engineering — they are Dazed until end of their next turn. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Adhesive Clamp · Action · 0 Focus · Engaged Attach to any surface or object up to 20 kg. Locks it in place until the end of the scene or until 4 damage is dealt to the clamp. Can be used to jam a door, pin a loose object, or anchor a line."
                    }
                  </p>
                  <p>
                    {
                      "Smoke Canister · Action · 1 Focus · Near Deploy a 10 ft smoke cloud at a point within Near range. All creatures within it are Obscured to ranged attackers until end of your next turn. The cloud disperses if hit by strong airflow."
                    }
                  </p>
                  <p>
                    {
                      "Signal Jammer · Action · 1 Focus · Near Suppress comms and remote signals in a 16 ft radius for one round. Drones without an operator in range must pass a Systems test or halt. Automated alarms in range are delayed by one round."
                    }
                  </p>
                  <p>
                    {
                      "Grav Anchor · Action · 1 Focus · Engaged Anchor a creature or object weighing up to 80 kg to the floor. Opposed Engineering vs. Athletics to resist. On failure, the target cannot move from its square until end of your next turn."
                    }
                  </p>
                  <p>
                    {
                      "Stun Web · Action · 1 Focus · Near Fire a conductive mesh at a target within Near range. Opposed Engineering vs. Athletics. On failure the target is Slowed and cannot use Reactions until end of their next turn. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Proximity Mine · Action · 1 Focus · Engaged Place on any surface. Triggers when a creature moves within 3 ft. Deals 3 damage in a 7 ft burst. Targets may halve damage with Athletics. Lasts until triggered or scene ends. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Recon Beetle · Action · 1 Focus · Near Deploy a tiny crawler drone with Vitality 1. It moves up to 33 ft per round on your turn, transmitting a live feed to your Interface Terminal. It has no attack and no Hull armor. Lasts until destroyed or scene ends."
                    }
                  </p>
                  <p>
                    {
                      "EMP Burst · Action · 2 Focus · Near Emit a targeted electromagnetic pulse in a 10 ft cone. All powered devices in range are Offline for one round. Drones and AI with powered cores take 2 Integrity damage. Creatures are unaffected. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Tether Line · Action · 0 Focus · Near Fire a high-tension line anchoring two points up to 10 m apart. Creates a traversable path across gaps. Supports up to 150 kg. Can also be used to trip a moving target — opposed Engineering vs. Athletics. On failure, the target falls Prone."
                    }
                  </p>
                  <p>
                    {
                      "Hardlight Barrier · Action · 2 Focus · Near Project a 7 ft solid-light wall at a point within Near range. Provides reinforced cover in one direction. Has 8 Hull and Armor 1. Lasts until destroyed or scene ends. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Disruptor Pulse · Action · 2 Focus · Near Release a wide-band pulse in a 16 ft radius. All powered devices are Offline for two rounds. Drones take 3 Integrity damage. Automated security systems in range are suppressed for the duration. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Gravity Anchor Web · Action · 2 Focus · Near Deploy a networked array of three Grav Anchors simultaneously within Near range, targeting up to three creatures or objects. Each resists separately. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Cloak Field Generator · Action · 2 Focus · Engaged Project a bending-light field around yourself or one willing Engaged ally. The target gains the Hidden condition until they attack, interact with an object, or end their turn in plain sight. Lasts up to 2 rounds. Once per scene."
                    }
                  </p>
                  <p>
                    {
                      "Neural Spike · Action · 2 Focus · Near Fire a targeted neural disruption bolt at one creature within Near range. Opposed Engineering vs. the target's Discipline. On failure the target is Stunned until end of their next turn. On 2 degrees the target also drops whatever they are holding. Once per scene."
                    }
                  </p>
                </div>
              </details>
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Field Repair"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Use a Tool Kit and roll Engineering. On success restore 2 + degrees Hull to a device or Integrity to an AI with a powered core. This ability heals a given target once per scene. An Inoperative AI requires Reboot first."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Sealant Foam"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Seal a small suit or pipe breach for the scene, or spray an enemy’s footing. For the latter, oppose Engineering against Athletics. On a win the target is Slowed."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Purge Cable"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Attach tools to a physical port. On a successful Engineering test force the device offline for one round and clear its intruders’ footholds and Control. Manual operation remains possible where it exists."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Micro Turret"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Engaged). Deploy a temporary Gun Mote with 6 Hull, Armor 0 and three shots. Drive it using the owned drone rules. It shuts down at scene end. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Demolition Charge"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Engaged). Place a charge on a surface. At the start of your next turn it deals 1d12 Blunt damage within 7 ft. Targets can halve that damage, rounded down, with a successful Athletics test. Apply Armor after halving. Once per scene."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Protective Baffle"}</strong>
                {
                  " (Level 8 · Action · 2 Focus · Near). Place a 7 ft shield from available materials at an accessible point. It provides partial cover in one direction until the scene ends or it takes 6 damage."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Reconfigure Rig"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Engaged). Roll Engineering at a disabled non-sapient device you can physically reach. On success restore 4 Hull and clear Jammed or one known hostile foothold on it. Once per scene per device."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Safe Shutdown"}</strong>
                {
                  " (Level 16 · Reaction · 3 Focus · Near). When a visible reachable machine begins an announced hazardous operation, oppose Engineering against its listed controller test or TN 60. On a win interrupt that operation and keep its manual controls available. Once per scene."
                }
              </p>
              <h2>{"Habitat Tender"}</h2>
              <p>
                <strong>{"Level 1 · Habitat Tender"}</strong>
                {
                  " Once per scene stabilize a failing life-support fixture until the end of the next round on a successful Pressure Systems check."
                }
              </p>
              <p>
                <strong>{"Level 3 · Practiced response"}</strong>
                {
                  " Once per scene after a successful Pressure Systems check, give one ally +10 on a follow-up check for the same objective."
                }
              </p>
              <p>
                <strong>{"Level 5 · Fallback"}</strong>
                {
                  " Once per job, reroll a failed Pressure Systems check; keep the second result."
                }
              </p>
              <p>
                <strong>{"Level 9 · Extended reach"}</strong>
                {
                  " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                }
              </p>
              <p>
                <strong>{"Level 13 · Cross training"}</strong>
                {
                  " Once per scene an ally at your position may use your Pressure Systems target for one check."
                }
              </p>
              <p>
                <strong>{"Level 17 · Second team"}</strong>
                {
                  " Your level 3 benefit can aid a second ally on the same objective."
                }
              </p>
              <p>
                <strong>{"Level 20 · Last reserve"}</strong>
                {
                  " Once per job keep one refuge habitable for the remainder of a scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#ace"}>{"← Ace"}</a>
              <a className={"next"} href={"#field-medic"}>
                {"Field Medic →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"field-medic"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Keep a casualty stable while the mission changes around you. Decide who needs immediate care, who can move and what the team needs for extraction."
              }
            </p>
            <h1 id={"field-medic"} tabIndex={-1}>
              {"Field Medic"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Keep the crew moving through vacuum injuries, nerve shock and the effects of unfamiliar biology."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 11 + Body bonus. Focus 5. Train three of Medicine, Science, Empathy, Endure, Discipline, Notice and Firearms. Take Scoutweave, a Sidearm and two Medkits."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Steady Hands."}</strong>
                {
                  " When your First Aid action heals Vitality, restore 1 additional Vitality. A Medkit use is still required."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Trauma Surgeon"}
                open
              >
                <summary>{"Trauma Surgeon"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep a critically injured ally alive long enough to extract. Triage scarce time between casualties."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, use a Reaction to attempt First Aid when an Engaged ally becomes Downed. Use a Medkit. At level 3, heal 2 more Vitality if the target was Downed. At level 5, a target revived by this Reaction can stand immediately and move up to 7 ft to a reachable point."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Triage Judgment."}</strong>
                    {
                      " When you attempt First Aid on a Downed ally, take +10 to Medicine. This applies whether you spend an Action or use your subclass Reaction."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Move the Casualty."}</strong>
                    {
                      " After your First Aid stabilizes or revives an ally, you may move them up to 7 ft into nearby cover with their agreement. Apply normal carry and route limits."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second Intervention."}</strong>
                    {
                      " Once per scene, you can give one ally a second use of First Aid in that scene. Spend the normal Action and Medkit use."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Emergency Theatre."}</strong>
                    {
                      " Once per job, spend an Action, 2 Focus and one Medkit use at Engaged. Restore 10 Vitality to one living ally at 0 Vitality and let them stand. They still need a free route to move."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Biohacker"}>
                <summary>{"Biohacker"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Read biological signals and adapt field treatment to unfamiliar bodies or augmentations."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene, end Slowed on an ally you heal. At level 3, when you succeed on a Medicine test to diagnose a toxin, prepare one dose of protection that gives +15 Aid on the recipient’s next Endure test against it that scene. At level 5, you may divide that protection into two doses for two recipients."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Exposure Trial."}</strong>
                    {
                      " After successful Medicine to identify a hazard, one willing ally you can reach gets +10 Aid on their next Endure test against that hazard before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Precise Dose."}</strong>
                    {
                      " When you use Stimulant, choose Endure, Athletics or Discipline for its Aid. The ally can spend it on that chosen test by the end of their next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Second Sample."}</strong>
                    {
                      " When a toxic exposure forces Endure, once per scene a willing ally you can treat with a Medkit may reroll their failed test. Spend your Reaction and one Medkit use. They keep the reroll."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Adaptive Treatment."}</strong>
                    {
                      " Once per job, spend an Action and 2 Focus to treat up to two willing Engaged allies. Each restores 6 Vitality and ends one condition caused by the biological hazard you already diagnosed."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Hazard Medic"}
              >
                <summary>{"Hazard Medic"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Reach patients in contaminated or failing environments and bring them out with the rescue team."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Rapid Assessment."}</strong>
                    {
                      " Once per scene take +10 on Medicine or Science to identify a visible environmental danger or the quickest way to protect someone from it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Pressure Seal."}</strong>
                    {
                      " Once per scene use an Action and a Medkit use at Engaged to seal a damaged Sealed Suit. The suit resumes protection if it has oxygen left."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Working in Danger."}</strong>
                    {
                      " Once per scene when applying First Aid inside an environmental hazard, give a willing recipient +10 Aid on their next Endure test against that hazard."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Exposure Kit."}</strong>
                    {
                      " Once per scene before a living ally at Engaged takes damage from fire or radiation, use a Reaction, 1 Focus and supplies to reduce that damage by 3 after Armor."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Evacuation Check."}</strong>
                    {
                      " If you succeed on Medicine to assess an unprotected casualty in a dangerous area, give one willing ally +15 Aid on a related rescue movement or treatment test that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Field Shelter."}</strong>
                    {
                      " Once per scene, spend an Action, 1 Focus and one Medkit use to set up a protective barrier at Engaged with appropriate supplies. One patient using it reduces incoming environmental damage by 3 until your next turn ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Mass Decontamination."}</strong>
                    {
                      " Once per job, spend 2 Focus and two Medkit uses at a safe treatment point. In five minutes treat up to three willing allies, restore 6 Vitality to each and clear one effect from radiation or toxins you can treat."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Trauma Patch"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Restore 4 Vitality to a living target. Each target can receive this technique once per scene. First Aid uses its own limit."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Stimulant"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). End Slowed on a willing ally and give +10 Aid on their next Athletics or Endure test by the end of their next turn. Each target can receive this technique once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Sedative"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Make contact and oppose Medicine against the target’s Endure. On a win a living target is Shaken and Slowed. A target that cannot be reached physically needs another approach."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Triage Team"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Near). Restore 2 Vitality to up to two allies you can physically reach during the action. Use this technique once per scene. In a fight, each recipient must be within Engaged when treated, and you may split your Move to reach them."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Keep Breathing"}</strong>
                {
                  " (Level 4 · Reaction · 2 Focus · Engaged). When a living ally drops to 0 Vitality, restore 1 Vitality before they fall prone. They clear the Wounds from that incident. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"At the table."}</strong>
                {
                  " Ask the AI which corridor has breathable air. Use spare time to diagnose the danger and put the right kit in the right hands."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Stabilization Line"}</strong>
                {
                  " (Level 8 · Action · 2 Focus · Engaged). Use a Medkit and roll Medicine. On success restore 7 Vitality to one living ally. At 2 degrees also end Shaken. Each target can benefit once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Hold Through Shock"}</strong>
                {
                  " (Level 12 · Reaction · 2 Focus · Near). When a willing ally who can hear you fails Endure or Discipline, give them a reroll before applying the consequences. Use the new result. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Rapid Ward"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · Engaged). Restore 6 Vitality and end Shaken or Slowed on an ally you can treat. Move up to 10 ft during this action and repeat for a second Engaged ally if you have a clear path. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#engineer"}>{"← Engineer"}</a>
              <a className={"next"} href={"#envoy"}>
                {"Envoy →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"envoy"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Learn who can change the outcome and what they need in return. In combat, an order or a negotiated pause can give a teammate room to act."
              }
            </p>
            <h1 id={"envoy"} tabIndex={-1}>
              {"Envoy"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Get people through a checkpoint, build a coalition or keep a firefight from scattering the crew."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 10 + Body bonus. Focus 5. Train three of Command, Empathy, Influence, Deceive, Streetwise, Discipline and Notice. Take Scoutweave, a Sidearm and a Comms Relay."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Read the Stakes."}</strong>
                {
                  " Once per scene after a successful Influence or Command test, ask the GM which plausible demand, fear or incentive is most important to one participant. The answer represents what you can infer from the exchange."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Commander"}
                open
              >
                <summary>{"Commander"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Give the team a shared priority and make sure the person best placed to act hears the order."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene when a Command test succeeds under pressure, one willing ally who heard you gains 1 Confidence. At level 3, one Help action can give +10 Aid to two different allies for the same objective. At level 5, once per scene, one successful ally attack using your Aid gains one degree, to a maximum of 3."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Common Signal."}</strong>
                    {
                      " Once per scene, when granting Help, one recipient may move up to 7 ft using their Reaction before attempting the task. The recipient must have a clear path."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Confident Advance."}</strong>
                    {
                      " One willing ally using your Commander's Confidence grant can also stand from prone without spending Move at the start of their next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Hold Together."}</strong>
                    {
                      " Once per scene, when a willing ally within comms becomes Shaken, use a Reaction and 1 Focus to clear Shaken or give them 1 Confidence."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Unified Push."}</strong>
                    {
                      " Once per job spend an Action and 2 Focus. Give up to three willing allies who can hear you +15 Aid on one attack or movement test each before the end of their next turn. Each ally can choose to spend their Reaction to move 7 ft now."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Diplomat"}>
                <summary>{"Diplomat"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Find the promise each side can actually keep, then turn it into an agreement."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene when you present credible leverage, gain +10 on one Influence test. At level 3, with 2 degrees on an Influence success, ask for a practical concession in addition to the original agreement, such as a window of safe passage. It must be within the NPC’s authority. At level 5, once per job after a favorable bargain, name a contact to act as guarantor if they consent."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · State the Terms."}</strong>
                    {
                      " After a successful bargain with 2 degrees, ask which one party could undermine the agreement and what they would gain from it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Reciprocity."}</strong>
                    {
                      " Once per scene when an NPC who benefited from your help negotiates with you, take +10 on Influence. Say what the benefit was."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Intervene."}</strong>
                    {
                      " Once per scene, use a Reaction and 1 Focus to give a willing ally who can hear you +10 Aid before an opposed Influence or Empathy test if you can credibly enter the conversation."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Formal Accord."}</strong>
                    {
                      " Once per job, spend 2 Focus and make an opposed Influence test while two consenting NPC representatives negotiate. On a win, settle one specific term both sides can carry out and name a way for the crew to verify it."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Fixer"}>
                <summary>{"Fixer"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Know who has a berth, a spare part or a favor to trade when official channels close."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Find a Supplier."}</strong>
                    {
                      " Once per scene take +10 on Streetwise to locate equipment, transport or a contact in a settled area. You still pay the stated cost or negotiate the favor."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Call In a Lead."}</strong>
                    {
                      " Once per job, ask a willing contact for one local lead about a particular buyer, access credential or safe meeting place. The GM states what they want in return before you accept."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Trade Fairly."}</strong>
                    {
                      " Once per job on 2 degrees with Influence during a fair transaction, reduce the price of one permitted item by 20 percent, rounded down to whole credits."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Arrange a Pickup."}</strong>
                    {
                      " Once per scene, after you coordinate with a willing contact reachable by comms, give one ally +10 Aid on the next Pilot, Influence or Streetwise test to carry out the pickup that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Check the Chain."}</strong>
                    {
                      " After a successful Investigation or Streetwise test, ask which one intermediary actually controls the shipment, document or meeting requested."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Secure a Return."}</strong>
                    {
                      " Once per job after you keep an agreed promise to a contact, that contact can arrange one temporary shelter or authorized relay for the crew if they have access to it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Call the Network."}</strong>
                    {
                      " Once per job with working comms, spend 2 Focus and roll Streetwise. A success secures one available favor from a willing contact such as a ride, common repair or introduction. The crew must still reach it and meet the agreed price."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Rally"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near or comms). A willing ally gains 1 Confidence or ends Shaken. Each target can benefit from Rally once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Reposition"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near or comms). A willing ally can spend their Reaction to move up to 10 ft immediately under normal movement rules."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Expose a Lie"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near or comms). Oppose Empathy against Deceive. On a win, the GM identifies one demonstrable inconsistency or concealed stake. The target can decide how they respond."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Coordinated Shot"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Near or comms). Give one willing ally +15 Aid on a specified weapon attack by the end of their next turn. That attack has Pierce 1 on a hit."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Ceasefire"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Near or comms). Offer a credible reason to pause. Oppose Influence or Command against the NPC leader’s Discipline. On a win they accept a one-round parley. The pause ends when someone attacks. NPCs outside that leader’s authority choose independently."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Tactical Pause"}</strong>
                {
                  " (Level 8 · Action · 2 Focus · Near or comms). Choose one willing ally. They end Shaken or gain 1 Confidence, then can use their Reaction to move 7 ft."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Read the Faction"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Near or comms). Oppose Empathy against one NPC's Deceive. On a win ask what concession could change their allegiance for this scene, or what credible risk prevents them from bargaining."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Negotiated Exit"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · Near or comms). Offer a credible exchange to a willing or persuadable NPC leader. Win Influence opposed by Discipline to obtain a one-round withdrawal corridor for named participants. The agreement ends if a participant attacks. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#field-medic"}>{"← Field Medic"}</a>
              <a className={"next"} href={"#technomancer"}>
                {"Technomancer →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"technomancer"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Use anomalous power through machinery. A live circuit, a failing generator or a prepared ward can become the point where you influence a scene."
              }
            </p>
            <h1 id={"technomancer"} tabIndex={-1}>
              {"Technomancer"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Channel energy through a focus, read power flows and reach circuitry from beyond the end of a cable."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 10 + Body bonus. Focus 6. Train three of Channel, Intrusion, Engineering, Science, Investigation, Notice and Discipline. Take Scoutweave, a Sidearm, an Interface Terminal and a Channel Focus. Learn these abilities, the "
                }
                <a href={"#tech-library"}>{"technomancy list"}</a>
                {" and "}
                <a href={"#spells"}>{"open techniques"}</a>
                {"."}
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Read the Current."}</strong>
                {
                  " Once per scene, sense whether a visible object within Near has active power and whether its signal is local, relayed or isolated. Use an Action in an encounter. A successful Science or Scan by an ally can still supply more detail."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Circuit Mage"}
                open
              >
                <summary>{"Circuit Mage"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Use a machine as the focus of anomalous power. Work where the physical and digital problems meet."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, add 1 Focus to the cost of a hack against a visible physical port within Near to create a hardline for that attempt. At level 3, once per scene, reroll a failed Intrusion test before applying Trace and use the second result. At level 5, once per scene, treat a hack’s Security as one tier lower, minimum 0."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Shared Line."}</strong>
                    {
                      " Once per scene when you create a hardline with Circuit Mage, an Engaged willing AI may spend its next Operation using the same route before the end of your next turn if both endpoints remain in view."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Trace Readout."}</strong>
                    {
                      " On a Breach success with 2 degrees, ask which connected device would relay the first alarm and how it is powered. Follow the same intrusion procedure if you target the alarm device."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Careful Override."}</strong>
                    {
                      " Once per scene on declaring a hardline Command, spend 1 additional Focus to ignore the first point of Trace that roll would add."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master Override."}</strong>
                    {
                      " Once per job, use an Action and 3 Focus to attempt a normal hack through a visible Near port as a hardline. On a successful Command with 2 degrees, use a second available utility output on the same device."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Storm Smith"}
              >
                <summary>{"Storm Smith"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Shape unstable energy into a brief advantage and leave allies a safe path around the discharge."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, when one of your damaging technomancy attacks earns 2 degrees against a powered device or a creature relying on smart gear, the target is also Jammed. At level 3, your first damaging technomancy attack each scene has Pierce 2. At level 5, once per scene when that attack hits, deal 1d6 Lightning damage to a second target within 10 ft of the first. Apply Armor."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Ground the Arc."}</strong>
                    {
                      " Once per scene after an energy attack you cast hits a powered target, reduce damage from the next energy hazard affecting you by 2 before your next turn ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Calculated Surge."}</strong>
                    {
                      " Once per scene, declare before casting one damaging technomancy attack. Give it +10 to hit against one powered target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Cascade."}</strong>
                    {
                      " If a Storm Smith secondary energy hit would disable a powered fixture, you may instead leave it active and Jam it. Once per scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Directed Storm."}</strong>
                    {
                      " Once per job, spend 3 Focus and make one Channel attack for 2d8 Lightning damage against a powered target at Far. On a hit, up to two powered secondaries within 10 ft of it take 1d8 Lightning damage subject to Armor."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Wardcrafter"}
              >
                <summary>{"Wardcrafter"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Prepare a threshold against anomalous interference. Decide what needs protection before the event begins."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Inscribed Barrier."}</strong>
                    {
                      " Once per scene, as an Action, spend 1 Focus to give one willing visible Near ally partial cover from one named direction until your next turn starts."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Ward Sense."}</strong>
                    {
                      " Once per scene take +10 on a Channel or Science test to understand a nearby arcane barrier or power surge."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Refresh the Ward."}</strong>
                    {
                      " If the ally protected by Inscribed Barrier is hit, use a Reaction and 1 Focus to reduce the damage by 2 after Armor. This ends your barrier."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Set the Angle."}</strong>
                    {
                      " When placing Inscribed Barrier, choose a second direction the ally may defend against instead. They can select one of the two directions before each attack is rolled."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Grounded Circuit."}</strong>
                    {
                      " Once per scene, use an Action and 1 Focus to shield one working visible authorized controller at Near. Its next hostile hacker takes −10 before your next turn ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Renewed Shield."}</strong>
                    {
                      " You can place Inscribed Barrier twice per scene. Each requires its own Action and Focus, and placing another ends your earlier barrier."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Ring Ward."}</strong>
                    {
                      " Once per job use an Action and 3 Focus to mark an accessible point at Near. Up to three named willing allies inside 10 ft of it get partial cover from attacks crossing the boundary until the start of your next turn. Existing stronger cover takes priority."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable technomancy"}</h2>
              {"\n"}
              <p>
                <strong>{"Arc Lash"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Make a Channel attack for 1d10 Lightning damage."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Gate Rune"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Brace a powered door or lift for one round. The next attempt to force it physically or override its controller takes −15. Use this effect on mechanisms you can see."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Static Cage"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Oppose Channel against Athletics for a bodily target or Pilot for a drone. On a win the target is Slowed. Powered targets are also Jammed at 2 degrees."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Feedback Mirror"}</strong>
                {
                  " (Level 2 · Reaction · 1 Focus · Near). When a device you can see is targeted by a hostile hack, apply −15 to the attacker before they roll. If a defender opposes the hack, resolve that roll normally."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Conduit Storm"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Far). Make a Channel attack for 2d6 Lightning damage. Declare one secondary target within 10 ft of the first. On a hit with 2 degrees, the secondary target takes 1d6 Lightning damage after applying its Armor."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Focus requirement."}</strong>
                {
                  " Use a Channel Focus for technomancy. Hacks still need a route and the intrusion roll unless a rule specifically supplies a route."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Arc Buffer"}</strong>
                {
                  " (Level 8 · Reaction · 2 Focus · Near). When you or one visible willing ally would take energy damage, reduce it by 4 after Armor. If a device carried by the ally is Jammed, the ally may put it in its manual mode where available."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signal Shutter"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Near). Choose a visible controller and roll Channel at its Security modifier. On success block a named non-critical wireless route through it until your next turn ends. Hardlines remain available."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Conduit Break"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · Far). Make a Channel attack for 2d8 Lightning damage against a powered device. On 2 degrees, it drops one named output until the end of its next turn. Restricted cores remain in control of other outputs. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#envoy"}>{"← Envoy"}</a>
              <a className={"next"} href={"#void-adept"}>
                {"Void Adept →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"void-adept"} hidden>
            <p className={"eyebrow"}>{"Operator CLASSES"}</p>
            <p>
              {
                "Read and shape the forces ordinary sensors struggle to measure. Your path determines whether the team relies on you for movement, foresight or guidance through the mind."
              }
            </p>
            <h1 id={"void-adept"} tabIndex={-1}>
              {"Void Adept"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Work directly with gravity, the silence between wavelengths and the thoughts that survive both."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Vitality 10 + Body bonus. Focus 6. Train three of Channel, Discipline, Science, Notice, Survival, Empathy and Melee. Take Scoutweave, a Shock Baton, a Channel Focus and a Sealed Suit. Learn these abilities, the "
                }
                <a href={"#spells"}>{"void spell list"}</a>
                {" and "}
                <a href={"#spells"}>{"open techniques"}</a>
                {"."}
              </p>
              {"\n"}
              <p>
                <strong>{"Signature · Anomaly Sense."}</strong>
                {
                  " Once per scene determine the direction of the strongest active gravity or psychic anomaly within Near. Use an Action during an encounter. Shielding can hide an anomaly until the crew changes position."
                }
              </p>
              {"\n"}
              <h2>{"Subclasses"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Gravitist"}
                open
              >
                <summary>{"Gravitist"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Manipulate local weight and direction to reposition people and objects."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, increase the forced movement from your gravity powers by up to 7 ft. At level 3, once per scene when a gravity power succeeds, give one willing participant it affects +10 Aid on a related Athletics or Pilot test by the end of their next turn. At level 5, once per scene reduce a gravity power’s Focus cost by 1, minimum 0."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Set Your Feet."}</strong>
                    {
                      " Once per scene, use a Reaction and 1 Focus to reduce forced movement affecting you or a willing Engaged ally by up to 10 ft."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Gravity Anchor."}</strong>
                    {
                      " When a gravity spell moves a willing character to an available anchor, they can hold position there until their next turn starts unless they release it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Change the Fall."}</strong>
                    {
                      " Once per scene, use a Reaction and 1 Focus to reduce fall or collision damage to one willing target at Near by 4 after Armor."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Bend the Corridor."}</strong>
                    {
                      " Once per job use an Action and 3 Focus to select a visible 13 ft radius within Far. Roll Channel once and compare to each unwilling occupant's Athletics. Move each opposed loser and any willing occupant up to 16 ft within the area. Apply ordinary forced movement and hazard rules."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Star Oracle"}
              >
                <summary>{"Star Oracle"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Read a pattern in uncertain events. Warn the crew early enough to change its course."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene take +10 on Notice or Investigation to interpret an anomaly or omen. At level 3, once per scene, use a Reaction and 1 Focus to let a willing ally at Near reroll a failed Discipline test. Use the second result. At level 5, once per scene after you succeed on a relevant Notice test, give one willing ally +15 Aid on a specific test you have warned them about, usable in that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Read the Drift."}</strong>
                    {
                      " After a successful Notice test about an anomaly, learn one observable sign that would tell an onlooker it is about to intensify."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Seen in Time."}</strong>
                    {
                      " Once per scene, after a visible ally at Near fails Notice, use a Reaction and 1 Focus to let them reroll before any announced consequence. Use the new result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Warn the Pilot."}</strong>
                    {
                      " Once per scene after Anomaly Sense finds a source, name a test to navigate or secure it and give one willing ally +15 Aid when they attempt that test before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Foreseen Risk."}</strong>
                    {
                      " Once per job, spend a Reaction and 2 Focus to let a willing ally within comms reroll one failed Notice, Pilot, Discipline or Channel test before its consequence. If the reroll succeeds, raise it one degree, maximum 3."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Mindwalker"}>
                <summary>{"Mindwalker"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Reach another mind across sensory confusion and guide attention through anomalous effects."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Open Channel."}</strong>
                    {
                      " You can communicate quietly with one willing visible person at Near. Once per scene take +10 on Empathy to understand a concern they choose to share."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Psychic Shelter."}</strong>
                    {
                      " Once per scene, use a Reaction and 1 Focus when a willing visible Near ally faces neural damage. Reduce that damage by 2."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Steady Thought."}</strong>
                    {
                      " Once per scene after using Open Channel to speak with a willing ally, give them +10 Aid on their next Discipline test before the end of their next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Brush of Intent."}</strong>
                    {
                      " Once per scene while speaking to a visible NPC, roll Channel opposed by Discipline to detect one immediate emotion or goal they are displaying. The GM answers from the scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Second Voice."}</strong>
                    {
                      " Open Channel can include two willing visible people. Each participant chooses what to say and can leave the conversation whenever they choose."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Guard the Mind."}</strong>
                    {
                      " Your Psychic Shelter reduces neural damage by 4. If it reduces the hit to zero, the ally can also end Shaken."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Shared Calm."}</strong>
                    {
                      " Once per job, spend an Action and 2 Focus. Choose up to three willing visible Near allies and let each end Shaken or gain 1 Confidence. Each gains +10 Aid on their next Discipline test before their next turn ends."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable spells"}</h2>
              {"\n"}
              <p>
                <strong>{"Gravity Hand"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Lift or move an unattended item up to 40 kg by 10 ft. To push an unwilling creature, oppose Channel against Athletics. On a win move them up to 10 ft."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Void Dart"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Far). Make a Channel attack for 1d10 Force damage. Apply Armor."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Mind Ward"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Give one willing ally +10 Aid on their next Discipline test and reduce their first neural hit by 3 before the end of their next turn."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Blink Step"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Near). Teleport to a visible unoccupied point with space to stand. A Guard that names your arrival can still trigger."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Gravity Well"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Far). Choose a point and a 10 ft radius. Roll Channel once. Compare that result separately against Athletics for each unwilling creature. On wins pull those targets up to 10 ft toward the point and Slow them. Willing creatures can accept the pull."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Focus requirement."}</strong>
                {
                  " Use a Channel Focus for spells. Forced movement cannot pass through a solid barrier. A creature pushed over an open ledge can spend a Reaction and succeed on Athletics to catch an available edge."
                }
              </p>
              {"\n"}
              <h2>{"Advanced abilities"}</h2>
              {"\n"}
              <p>
                <strong>{"Mass Tether"}</strong>
                {
                  " (Level 8 · Reaction · 2 Focus · Near). Choose up to two willing visible allies threatened by a fall or drift. Anchor both to physically suitable points until the start of your next turn. One can release the effect at any time."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Void Screen"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Near). A willing visible ally gains partial cover against direct power attacks from one direction until your next turn starts. The first neural hit during that window is reduced by 3."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Crush Field"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · Far). Make a Channel attack for 2d8 Force damage against one visible target. On a hit with 2 degrees move it up to 10 ft and Slow it. Forced movement rules apply. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#technomancer"}>{"← Technomancer"}</a>
              <a className={"next"} href={"#operator"}>
                {"Operator →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"operator"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Work through reachable devices. Before committing Bandwidth, identify the device, the access you have and the concrete result the field team needs."
              }
            </p>
            <h1 id={"operator"} tabIndex={-1}>
              {"AI Operator"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Turn a camera feed into a route, a route into a foothold and a foothold into a weapon that fires for the crew."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 8 + Resolve bonus. Bandwidth 6. Train three of Intrusion, Analysis, Engineering, Scan, Firewall and Gunnery."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Protocol · Read Access."}</strong>
                {
                  " Once per scene after a Breach with 2 degrees, also read one immediately accessible log or sensor snapshot from that device. This gives information during the Breach Operation."
                }
              </p>
              {"\n"}
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Exploit Specialist"}
                open
              >
                <summary>{"Exploit Specialist"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Study a fictional system’s defenses and choose the program that opens the team’s objective."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, gain +10 on your first Breach each scene. At level 3, once per scene and after you declare the cost, choose to ignore the first point of Trace that attempt would add. At level 5, once per scene take a Breach or Purge through a hardline as one Security tier lower, minimum 0."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Breach Analysis."}</strong>
                    {
                      " Once per scene on a successful Breach with 2 degrees, identify a physically accessible hardline point that reaches another device on the same zone, if one exists."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Quiet Cache."}</strong>
                    {
                      " Once per scene when your Breach succeeds with 2 degrees or more, reduce your existing Trace in that zone by 1 if it is 1 or 2."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Countermeasure Read."}</strong>
                    {
                      " Once per scene after a defender spends a Reaction against your Breach, learn which reachable system they defended from. If you have a valid route, your next attempt against that system that scene gets +10."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Master Key."}</strong>
                    {
                      " Once per job, spend an Operation and 3 Bandwidth to hack a single seizable device through a hardline. On a win with 1 degree establish a foothold. On a win with 2 or more, establish the foothold and Seize it. Resolve Security, defense, Control duration and Trace normally."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Hijacker"}>
                <summary>{"Hijacker"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Take the controls of an accessible device during a mission and use its listed functions for the crew."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, your first successful Seize each scene lasts one extra turn. At level 3, the first Gunnery or Pilot roll you make with a seized asset each scene gets +10. At level 5, once per scene on your turn, use an available non-damaging Command output on your controlled asset as a free action immediately before you voluntarily release it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Take the Controls."}</strong>
                    {
                      " Once per scene, on the first Drive of your seized bot or vehicle, give its next Pilot test during that Drive +10. It spends its normal Move."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Keep It Running."}</strong>
                    {
                      " Once per scene after a successful Engaged AI Engineering test while driving a seized device with physical tools, restore 3 Hull to it up to its maximum. The test takes its Drive action."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Stubborn Control."}</strong>
                    {
                      " Once per scene, use a Reaction and 1 Bandwidth to give Firewall +10 when opposing a Purge against an asset you control. You need access to the target controller."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Precision Drive."}</strong>
                    {
                      " Once per job, spend 2 Bandwidth when you Drive a seized asset. Its one Gunnery attack that turn gains +15 and Pierce 2. Its mount cap still applies before situational modifiers."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Network Cartographer"}
              >
                <summary>{"Network Cartographer"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Map connections and dead ends so another crew member knows where a command can reach."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Map the Zone."}</strong>
                    {
                      " Once per scene take +10 on Scan or Analysis to locate a valid route to a specific connected device. On success tell the group where that route can be reached."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Relay Plan."}</strong>
                    {
                      " Once per scene after Map the Zone succeeds, give one ally +10 Aid on the first Engineering test they make to install a relay or hardline on that route that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Extra Coverage."}</strong>
                    {
                      " In Overwatch you can monitor one additional routed zone when using a powered Comms Relay or ship sensor network."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Pin the Controller."}</strong>
                    {
                      " A successful Scan with 2 degrees can also identify one physical controller that can cut or reroute a connection in your monitored zone."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Return Route."}</strong>
                    {
                      " When Trace first reaches 2 in one of your monitored zones, tell the group one currently available alternative route out of that zone, if your sensors show it. The alarm and Trace still resolve."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Teach the Layout."}</strong>
                    {
                      " Once per scene after a successful Analysis test, share the map with up to two willing allies. Each gets +10 Aid to their first Notice or Investigation test based on that map before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Network Survey."}</strong>
                    {
                      " Once per job use an Operation and 2 Bandwidth. Roll Scan to map up to two connected devices in zones you already monitor. On success learn each one’s Security and identify one hardline point per device if available. Give one named ally per mapped device +15 Aid on their next hack of it that scene."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Deep Probe"}</strong>
                {
                  " (Level 1 · Operation · 2 Bandwidth). Attempt Breach with +10. Its cost replaces the ordinary 1 Bandwidth. A hardline and other modifiers apply normally."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Diagnostic Tap"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). On a successful Analysis test against a reachable device’s Security modifier, learn which connected zone controls it and whether its next action is scheduled or reactive. This establishes knowledge of a route. Breaching it still uses the intrusion rules."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Erase Route"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Reduce your Trace by 1 in a connected zone where it is 1 or 2. Once per scene. A zone locked at Trace 3 needs the reset or hardline rules."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Proxy Hop"}</strong>
                {
                  " (Level 2 · Operation · 1 Bandwidth). Route through a camera, bot or terminal you have seized. Its controller can carry you into one adjacent connected zone until your control of that device ends."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Dual Command"}</strong>
                {
                  " (Level 4 · Operation · 2 Bandwidth). Attempt Command for two devices in one zone with footholds on both. Use the higher Security and one defending Reaction, chosen by the defenders. One degree affects the first declared target. At 2 degrees, affect both with separate listed Command outputs."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Playing in Overwatch."}</strong>
                {
                  " Call targets by name and share the Security number. A teammate with a physical cable can turn a risky seize attempt into a reliable play."
                }
              </p>
              {"\n"}
              <h2>{"Advanced programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Quiet Relay"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Attempt Breach on a reachable camera or lighting controller. On a win with 2 degrees, establish a foothold and apply one immediate Command output for the camera or lights. Network Trace applies normally."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Split the Command"}</strong>
                {
                  " (Level 12 · Operation · 3 Bandwidth). Attempt Command at a single device on which you have a foothold. On 2 degrees use two available non-damaging outputs that do not conflict, such as unlock and mute the chime."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Cut the Signal"}</strong>
                {
                  " (Level 16 · Reaction · 3 Bandwidth). When a reachable hostile controller that you have a foothold on would use an announced output, oppose Intrusion at its Security penalty against its Firewall or Engineering. On a win stop that one output. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                {"See "}
                <a href={"#ai-advanced"}>{"Shared AI programs"}</a>
                {" for additional high-level options."}
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#void-adept"}>{"← Void Adept"}</a>
              <a className={"next"} href={"#sentinel"}>
                {"Sentinel →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"sentinel"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Protect a partner’s ability to keep operating. Watch the critical link, decide when it needs intervention and preserve a route back after a failure."
              }
            </p>
            <h1 id={"sentinel"} tabIndex={-1}>
              {"Sentinel"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Defend connected equipment, catch a signal before it hits the crew and restore damaged AI partners."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 11 + Resolve bonus. Bandwidth 5. Train three of Firewall, Engineering, Scan, Discipline, Pilot and Command."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Protocol · Watchdog."}</strong>
                {
                  " Gain +10 on Firewall when you spend your Reaction to Defend a device you are authorized to monitor."
                }
              </p>
              {"\n"}
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Shield"}
                open
              >
                <summary>{"Shield"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Interpose your processes when an allied core comes under pressure. Decide which link most needs protection."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene use a Reaction and 1 Bandwidth to reduce direct attack damage by 2 to a willing ally you can see and warn. At level 3, reduce it by 3. At level 5, you can use this twice in a scene, still spending a Reaction and Bandwidth each time."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Cover Warning."}</strong>
                    {
                      " When using Shield on an ally, if their incoming damage is reduced to zero, they may move up to 7 ft toward nearby cover immediately if they are standing and have a clear path."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Protect the Core."}</strong>
                    {
                      " Once per scene use a Reaction and 1 Bandwidth to reduce by 3 one instance of digital damage to a willing AI on an authorized reachable core link."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Follow-Up Cover."}</strong>
                    {
                      " When you use Shield, the protected ally gains +1 Armor against their next direct hit before the end of their next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Crossfire Warning."}</strong>
                    {
                      " Once per job use a Reaction and 3 Bandwidth when a single hostile attack or hazard threatens up to three willing allies you can observe and warn. Reduce damage to each chosen ally by 4 after Armor."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Counterintelligence"}
              >
                <summary>{"Counterintelligence"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Compare a message with its source and expose false orders before the crew acts on them."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, once per scene when you win a Defend test, add 1 Trace to the attacker in that zone in addition to the attack’s failure. At level 3, once per scene when you successfully Defend, you may clear the attacker’s foothold on the defended device. At level 5, when you clear a foothold this way, name the attacker’s last reachable relay if your sensors can identify it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Detect the Probe."}</strong>
                    {
                      " On a successful Defend, learn whether the hostile route uses a physical connector or wireless link if that information can be traced from the defended controller."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Patch the Opening."}</strong>
                    {
                      " Once per scene after winning a Defend, increase the defended device's Security by 1, maximum 3, until the end of your next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Keep One Path."}</strong>
                    {
                      " Once per scene when an intruder succeeds at blocking an authorized route, spend a Reaction and 1 Bandwidth to keep one existing local route through your current controller open to allies until your next turn ends. The original route is still blocked."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Hard Reset."}</strong>
                    {
                      " Once per job, use an Operation and 3 Bandwidth with authorized access to a controller you monitor. Roll Firewall opposed by one intruder. On a win, clear that intruder’s footholds and Control on up to two connected devices in its zone."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Recovery Core"}
              >
                <summary>{"Recovery Core"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Preserve a usable backup and restore essential services after a system failure."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Diagnostic Recovery."}</strong>
                    {
                      " When you handle a Reboot from an adjacent powered Diagnostic Rig, you may attempt Engineering as an Operation. On a success the target reboots with 3 Integrity."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Restore Service."}</strong>
                    {
                      " Once per scene make Engineering as an Operation and spend 1 Bandwidth over an authorized link to an active willing AI. On success restore 2 Integrity."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Known Backup."}</strong>
                    {
                      " When you boot your active character from your named backup, start with 3 Integrity and 2 Bandwidth. Standard backup accessibility and timing apply."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Check the Hardware."}</strong>
                    {
                      " Once per scene, when you succeed in a Reboot with 2 degrees, the revived ally can immediately end Jammed if the diagnostic equipment gives them a working local connection."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Quiet Startup."}</strong>
                    {
                      " The first Firewall test made by a willing AI you reboot that scene gets +10 Aid before the scene ends. Their turn and resource costs still apply."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Recovery Link."}</strong>
                    {
                      " Once per scene, use Restore Service on a willing AI through an authorized relay rather than a direct core link if that power and route are working."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Emergency Recovery."}</strong>
                    {
                      " Once per job use one Operation and 3 Bandwidth at a working Diagnostic Rig with authorized access to up to two Inoperative willing cores. Roll Engineering for each. Each success restores 4 Integrity and 1 Bandwidth to that core."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details>
                <summary>{"Watchtower"}</summary>
                <p>
                  {
                    "Watch several feeds from one station and alert the crew when a contact breaks its pattern."
                  }
                </p>
                <p>
                  <strong>{"Level 1 · Watchtower."}</strong>
                  {
                    " Once per scene gain +10 on Scan to detect movement at a connected station."
                  }
                </p>
                <p>
                  <strong>{"Level 5 · Relay instruction."}</strong>
                  {
                    " On a success, an ally gains a bonus die on their next check toward the same objective."
                  }
                </p>
                <p>
                  <strong>{"Level 13 · Split watch."}</strong>
                  {" Relay instruction can benefit a second ally."}
                </p>
                <p>
                  <strong>{"Level 20 · Emergency watch."}</strong>
                  {
                    " Once per job, reroll a failed check to detect movement at a connected station."
                  }
                </p>
              </details>
              <details>
                <summary>{"Channel Guard"}</summary>
                <p>
                  {
                    "Keep an essential communications path available under interference and prioritize the traffic it carries."
                  }
                </p>
                <p>
                  <strong>{"Level 1 · Channel Guard."}</strong>
                  {
                    " Once per scene reserve an accessible backup link. One ally can use it when its primary link drops."
                  }
                </p>
                <p>
                  <strong>{"Level 3 · Practiced response."}</strong>
                  {
                    " Once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective."
                  }
                </p>
                <p>
                  <strong>{"Level 5 · Fallback."}</strong>
                  {
                    " Once per job, reroll a failed Link Scheduling check; keep the second result."
                  }
                </p>
                <p>
                  <strong>{"Level 9 · Extended reach."}</strong>
                  {
                    " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                  }
                </p>
                <p>
                  <strong>{"Level 13 · Cross training."}</strong>
                  {
                    " Once per scene an ally at your position may use your Link Scheduling target for one check."
                  }
                </p>
                <p>
                  <strong>{"Level 17 · Second team."}</strong>
                  {
                    " Your level 3 benefit can aid a second ally on the same objective."
                  }
                </p>
                <p>
                  <strong>{"Level 20 · Last reserve."}</strong>
                  {
                    " Once per job reroute the signals of all allied devices in your zone for three rounds."
                  }
                </p>
              </details>
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Lockdown"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Raise an authorized device’s Security by one tier, maximum 3, until the end of your next turn. This changes the penalty for subsequent attempts."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Patch"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Engineering over an authorized core link. On success restore 2 + degrees Integrity to an active AI. Once per recipient per scene. Reboot an Inoperative core before using Patch."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Safe Cut"}</strong>
                {
                  " (Level 1 · Reaction · 1 Bandwidth). When a hack is declared over a wireless path you administer, visibly turn off that path before it rolls. If it was the only route, the attempt ends and its resource cost is spent. The path can be restored by an authorized Operation or physical repair. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Quarantine"}</strong>
                {
                  " (Level 2 · Operation · 2 Bandwidth). With a foothold on an active hostile controller, oppose Firewall against the defending AI’s Firewall. On a win deal 1d6 Digital damage to Integrity and block its route through that controller until the end of its next turn. Against a crew AI, use the table’s conflict rules."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Shelter Burst"}</strong>
                {
                  " (Level 4 · Operation · 2 Bandwidth). Warn up to two willing allies with a sensor feed and working comms. Each reduces damage from their next direct hit by 2 before the end of their next turn."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Playing as Companion."}</strong>
                {
                  " The same Reaction cannot Aim Link, Defend and Shield. Tell the host which threat you are watching before they take the shot."
                }
              </p>
              {"\n"}
              <h2>{"Advanced programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Raise the Firewall"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Give up to two connected authorized devices +1 Security, maximum 3, until your next turn ends."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Crash Guard"}</strong>
                {
                  " (Level 12 · Reaction · 2 Bandwidth). Before a reachable willing AI would lose Integrity to expulsion or a hostile digital attack, reduce the loss by 4. Lockout and any lost Control still apply. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Keep the Route"}</strong>
                {
                  " (Level 16 · Operation · 3 Bandwidth). Roll Engineering against the scene difficulty over an authorized controller. On success open one physically functional fallback route for your crew before your next turn ends. Hostile devices still require hacking. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                {"See "}
                <a href={"#ai-advanced"}>{"Shared AI programs"}</a>
                {" for additional high-level options."}
              </p>
              <h2>{"Channel Guard"}</h2>
              <p>
                <strong>{"Level 1 · Channel Guard"}</strong>
                {
                  " Once per scene reserve an accessible backup link. One ally can use it when its primary link drops."
                }
              </p>
              <p>
                <strong>{"Level 3 · Practiced response"}</strong>
                {
                  " Once per scene after a successful Link Scheduling check, give one ally +10 on a follow-up check for the same objective."
                }
              </p>
              <p>
                <strong>{"Level 5 · Fallback"}</strong>
                {
                  " Once per job, reroll a failed Link Scheduling check; keep the second result."
                }
              </p>
              <p>
                <strong>{"Level 9 · Extended reach"}</strong>
                {
                  " Your level 3 benefit can reach one ally on a working commlink outside your zone."
                }
              </p>
              <p>
                <strong>{"Level 13 · Cross training"}</strong>
                {
                  " Once per scene an ally at your position may use your Link Scheduling target for one check."
                }
              </p>
              <p>
                <strong>{"Level 17 · Second team"}</strong>
                {
                  " Your level 3 benefit can aid a second ally on the same objective."
                }
              </p>
              <p>
                <strong>{"Level 20 · Last reserve"}</strong>
                {
                  " Once per job reroute the signals of all allied devices in your zone for three rounds."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#operator"}>{"← Operator"}</a>
              <a className={"next"} href={"#tactician"}>
                {"Tactician →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"tactician"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Build one operational picture from several imperfect reports. Tell a gunner, pilot or signal operator what changed and when to act on it."
              }
            </p>
            <h1 id={"tactician"} tabIndex={-1}>
              {"Tactician"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Find firing angles, plot escape routes and coordinate the crew from a ship or hidden relay."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 8 + Resolve bonus. Bandwidth 5. Train three of Scan, Gunnery, Pilot, Command, Analysis and Firewall."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Protocol · Tactical Read."}</strong>
                {
                  " Once per scene take +10 on a Scan test while operating in Overwatch. On a success, the GM gives you one safe line of approach or states what hazard makes every obvious line risky."
                }
              </p>
              {"\n"}
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Fire Controller"}
                open
              >
                <summary>{"Fire Controller"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Correlate allied sensors and call a shared firing solution against a selected target."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, your Aim Brief grants +15 Aid. At level 3, an attack that uses your Aim Brief also has Pierce 1. At level 5, once per scene, you can spend 2 Bandwidth and one Operation to issue Aim Briefs to two different allies."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Track the Shot."}</strong>
                    {
                      " When using Aim Brief, if your named ally scores 2 degrees on that attack, they can identify one safe nearby firing position to the crew using your sensor feed."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Hold the Angle."}</strong>
                    {
                      " Once per scene while in Overwatch, use a Reaction and 1 Bandwidth before an ally shoots as part of Guard. Give them +10 Aid if you have a live sensor view of their target."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Clean Sightline."}</strong>
                    {
                      " Your once-per-scene Aim Brief on a target viewed from two working sensors can let one chosen recipient treat partial cover as open."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Fire Plan."}</strong>
                    {
                      " Once per job, spend one Operation and 3 Bandwidth to issue Aim Briefs to three different willing allies on one visible target before their next turns end. Existing Aim Brief bonuses apply."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Navigator"}>
                <summary>{"Navigator"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Convert uncertain bearings into a route the pilot can follow during an encounter."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, your Aim Link or Aim Brief grants +15 Aid when used for Pilot. At level 3, use a Reaction and 1 Bandwidth to reduce collision damage by 2 after Armor on a friendly observed vehicle. At level 5, after a successful Overwatch Scan, your next Aim Brief for a Pilot test that scene costs 0 Bandwidth. It takes an Operation."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Obstacle Sight."}</strong>
                    {
                      " When a successful Scan yields a hazard route, one willing monitored ally gets +10 Aid on the next Pilot test to cross that hazard before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Lead the Tow."}</strong>
                    {
                      " Once per scene, spend a Reaction and 1 Bandwidth to give a willing observed pilot +15 Aid when their tow is threatened by a collision."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Course Correction."}</strong>
                    {
                      " Once per scene when an ally within sensor reach fails Pilot, spend a Reaction and 2 Bandwidth to let them reroll. They keep the new result."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Shared Course."}</strong>
                    {
                      " Once per job after making a successful Overwatch Scan, spend 2 Bandwidth and one Operation to give up to three monitored friendly pilots +15 Aid on their next test to navigate the same named route."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Signals Coordinator"}
              >
                <summary>{"Signals Coordinator"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Keep different teams on the same clock and relay the right observation to the right station."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Keep Contact."}</strong>
                    {
                      " Once per scene take +10 to Scan or Engineering when locating a working comms route to a separated ally. A success identifies the next reachable endpoint."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Warnings Relay."}</strong>
                    {
                      " Once per scene when you reserve your Overwatch warning Reaction, choose two willing observers for the same visible trigger. Spend the Reaction once to aid either one."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Fallback Signal."}</strong>
                    {
                      " When a route you are authorized to administer is Jammed, use an Operation and 1 Bandwidth to guide one willing ally to a visible physical hardline or relay endpoint. Their next relevant Engineering test gets +10 Aid."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Relay Coverage."}</strong>
                    {
                      " While in Overwatch you can use a working powered relay to monitor one additional linked zone for Scan and warnings."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Alert Two Posts."}</strong>
                    {
                      " When spending the warning Reaction allowed by Warnings Relay, grant +10 Aid to both eligible recipients if they react to the same trigger by the end of your next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Clear the Channel."}</strong>
                    {
                      " Once per scene after succeeding on Engineering to restore a damaged comms link, let a willing ally using it clear Shaken or call for an available evacuation route."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Systemwide Warning."}</strong>
                    {
                      " Once per job use an Operation and 2 Bandwidth after a successful Scan. Warn up to three monitored allies about one announced hazard. Each may use their Reaction to move up to their Move toward a visible safe point before the hazard resolves."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Target Mark"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Scan to track a visible target through your sensors. On success one named ally gets +10 Aid on their next ranged attack against it by the end of their next turn. At 2 degrees the attack treats partial cover as open."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Threat Vector"}</strong>
                {
                  " (Level 1 · Reaction · 1 Bandwidth). If a Hidden enemy you have sensor coverage of declares an attack on a monitored ally, oppose Scan against the enemy’s original Stealth result. A win reveals the attacker and removes its Hidden attack bonus before it rolls."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Course Assist"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Give a willing ally you can track +10 Aid on their next Pilot test by the end of their next turn. This program works in either mode and can reach another Operator while you are a Companion."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Crossfire"}</strong>
                {
                  " (Level 2 · Operation · 2 Bandwidth). With two different sightlines from crew positions or working cameras, oppose Scan against a visible target’s Notice. On a win the target is Exposed. Describe the two angles to the crew."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Evacuation Route"}</strong>
                {
                  " (Level 4 · Operation · 2 Bandwidth). Choose a reachable safe point. One willing ally you can observe may use their Reaction to move up to their Move toward it. They use normal terrain rules."
                }
              </p>
              {"\n"}
              <h2>{"Advanced programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Read the Angles"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Roll Scan with two valid lines of sight. On success tell up to two willing allies where to move for partial cover against the same threat. Each receives +10 Aid on a related movement test before their next turn ends."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Covering Warning"}</strong>
                {
                  " (Level 12 · Reaction · 2 Bandwidth). When a willing monitored ally makes an announced Engineering, Notice or Pilot test against a visible hazard, grant +15 Aid. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Coordinate the Break"}</strong>
                {
                  " (Level 16 · Operation · 3 Bandwidth). Choose up to two willing monitored allies and a route in their current zone or an adjacent connected zone. On a successful Scan, each ally can use a Reaction to move 10 ft along a legal path toward that route. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                {"See "}
                <a href={"#ai-advanced"}>{"Shared AI programs"}</a>
                {" for additional high-level options."}
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#sentinel"}>{"← Sentinel"}</a>
              <a className={"next"} href={"#empath"}>
                {"Empath →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"empath"} hidden>
            <p className={"eyebrow"}>{"AI CLASSES"}</p>
            <p>
              {
                "Notice strain that a normal status feed misses. Help a partner regain their bearings or give two parties a way to understand each other."
              }
            </p>
            <h1 id={"empath"} tabIndex={-1}>
              {"Empath"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Give a frightened partner room to act, bring a faction to the table or argue for a purpose the crew would rather ignore."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Start."}</strong>
                {
                  " Integrity 9 + Resolve bonus. Bandwidth 5. Train three of Counsel, Command, Influence, Deceive, Analysis and Discipline."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Protocol · Familiar Voice."}</strong>
                {
                  " Your first Reassure each scene costs 0 Bandwidth and takes an Operation."
                }
              </p>
              {"\n"}
              <h2>{"Specializations"}</h2>
              {"\n"}
              <details
                className={"subclass-card"}
                data-subclass={"Anchor"}
                open
              >
                <summary>{"Anchor"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Help a linked partner stay oriented when fear or an anomaly disrupts their judgment."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, your Reassure grants 1 Confidence and ends Shaken for its recipient. The recipient limit applies. At level 3, once per scene use a Reaction and 1 Bandwidth to let a willing ally you can reach by comms reroll a failed Discipline test. Use the second result. At level 5, spend 1 extra Bandwidth to include one additional eligible recipient in a Reassure Operation."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Calming Routine."}</strong>
                    {
                      " Once per scene when Reassure ends Shaken, give the recipient +10 Aid on their next Discipline test before the end of their next turn."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Stay with Me."}</strong>
                    {
                      " Once per scene when a willing ally within comms becomes Shaken, use a Reaction and 1 Bandwidth to let them end Shaken if they spend 1 Confidence now."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Hold on to Hope."}</strong>
                    {
                      " Once per scene when using Reassure on an ally at zero Confidence, restore 2 Confidence to that ally instead of 1, up to their maximum."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · All Voices Heard."}</strong>
                    {
                      " Once per job, spend an Operation and 3 Bandwidth to Reassure up to three willing linked allies who have not used their scene limit. Give each 1 Confidence and end Shaken."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Liaison"}>
                <summary>{"Liaison"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Translate human intent into a request a synthetic mind can act on, and explain its answer to the crew."
                    }
                  </p>
                  <p>
                    {
                      "At level 1, with a believable public identity, take +10 on your first Influence test each scene. At level 3, after a successful Influence test with 2 degrees, learn one credible condition that would improve a pending offer. At level 5, once per job after brokering an agreement, ask a willing NPC in that deal to furnish one legitimate credential, audience or escort they can provide."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Trusted Introduction."}</strong>
                    {
                      " Once per scene after a successful Influence test with 2 degrees, a named willing ally who joins the same talk gains +10 Aid on their next relevant Influence test that scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Negotiation Record."}</strong>
                    {
                      " When you use Analysis to interpret a recorded bargain and succeed, identify one legitimate term or later witness the crew can check. Once per scene."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Speak for the Crew."}</strong>
                    {
                      " Once per scene you may use a Reaction and 1 Bandwidth to grant +15 Aid on a willing Operator's Influence test against an NPC you can reach over comms. You must have something relevant to contribute."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Secure the Agreement."}</strong>
                    {
                      " Once per job use an Operation and 2 Bandwidth when a willing NPC would accept an agreement after your successful Influence test. Ask them to name one concrete way to keep or verify their promise if they can."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <details className={"subclass-card"} data-subclass={"Mediator"}>
                <summary>{"Mediator"}</summary>
                <div className={"subclass-body"}>
                  <p>
                    {
                      "Give opposing parties a way to communicate and identify one step both sides can accept."
                    }
                  </p>
                  <p>
                    <strong>{"Level 1 · Hear Both Sides."}</strong>
                    {
                      " Once per scene take +10 on Counsel to understand a conflict described by two willing participants. They choose what to disclose. On success select a point to help them address in discussion."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 3 · Establish a Pause."}</strong>
                    {
                      " After Hear Both Sides succeeds, one willing participant who can hear you gains +10 Aid on a related Empathy, Influence or Discipline test before the scene ends."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 5 · Fair Warning."}</strong>
                    {
                      " Once per scene when a willing ally in comms begins a negotiation with a potentially hostile NPC, name one risk identified in conversation. Give the ally +10 Aid on their first Notice or Discipline test against it."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 9 · Name the Trade."}</strong>
                    {
                      " On a successful Counsel test with two willing sides, identify one concession each has actually put forward that could be exchanged. The players decide whether to bargain."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 13 · Steady Negotiation."}</strong>
                    {
                      " When a willing ally rolls Discipline during a conversation you can hear, once per scene you may spend a Reaction and 1 Bandwidth to give them +15 Aid."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 17 · Exit Terms."}</strong>
                    {
                      " Once per job after you succeed on Influence to broker an exit, learn one remaining warning or obligation that the NPC parties can describe before anyone leaves."
                    }
                  </p>
                  {"\n"}
                  <p>
                    <strong>{"Level 20 · Common Ground."}</strong>
                    {
                      " Once per job use one Operation and 2 Bandwidth to speak with willing representatives in a dispute over working comms. On a successful Counsel or opposed Influence test, agree on a one-round pause with participating NPCs, and let up to two willing crew allies clear Shaken."
                    }
                  </p>
                </div>
              </details>
              {"\n"}
              <h2>{"Learnable programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Sense Distress"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Counsel while speaking to a willing ally. On success grant +10 Aid on their next Discipline test by the end of their next turn. The player decides what their character shares."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Careful Words"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Roll Influence when you can speak to an NPC. If they oppose, they roll Discipline. Success gets a truthful answer to one reasonable question or a clear statement of what they would need to answer it."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Mask Identity"}</strong>
                {
                  " (Level 1 · Operation · 1 Bandwidth). Oppose Deceive against the Notice of a viewer who can see your avatar or hear your voice. On a win your prepared identity passes that inspection. Credential checks still use the actual access you hold."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Hold Fast"}</strong>
                {
                  " (Level 2 · Reaction · 2 Bandwidth). After a willing ally within comms fails Endure or Discipline, allow a reroll before consequences resolve. Use the second result. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Crew Chorus"}</strong>
                {
                  " (Level 4 · Operation · 2 Bandwidth). End Shaken on up to three willing allies who can hear you and give one of them 1 Confidence. Each counted ally uses their Reassure benefit for the scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Playing a rival."}</strong>
                {
                  " Choose a specific obligation. You can credibly disagree about where a rescued AI belongs while still helping the partner who trusts you."
                }
              </p>
              {"\n"}
              <h2>{"Advanced programs"}</h2>
              {"\n"}
              <p>
                <strong>{"Steady the Link"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Choose a willing reachable ally. Roll Counsel. On a success they clear Shaken or gain 1 Confidence, and take +10 Aid on their next Discipline test before their next turn ends. This counts as their Reassure benefit for this scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Name the Stakes"}</strong>
                {
                  " (Level 12 · Operation · 2 Bandwidth). Oppose Influence against one NPC’s Discipline over an appropriate channel. On a win they describe one acceptable compromise or, if they cannot bargain, the constraint stopping them."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Composure Check"}</strong>
                {
                  " (Level 16 · Reaction · 3 Bandwidth). When a willing allied Operator over comms fails a Discipline test, allow a reroll before its consequence. They keep the new result and gain 1 Confidence if it succeeds. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                {"See "}
                <a href={"#ai-advanced"}>{"Shared AI programs"}</a>
                {" for additional high-level options."}
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#tactician"}>{"← Tactician"}</a>
              <a className={"next"} href={"#spells"}>
                {"Open techniques and void spells →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"spells"} hidden>
            <p className={"eyebrow"}>{"POWERS"}</p>
            <h1 id={"spells"} tabIndex={-1}>
              {"Open techniques and void spells"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Any crew class can learn open techniques. A Void Adept can also learn the shared void spells on this page. You must meet the level requirement whenever you learn an ability. An ability with an Action or Reaction cost uses that part of your normal turn. Each ability can be used once per round. Limits stated per scene or job also apply."
                }
              </p>
              {"\n"}
              <h2>{"Open techniques"}</h2>
              {"\n"}
              <p>
                <strong>{"Covering Fire"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · weapon range). Fire twice with a Burst weapon at one target. Resolve a normal Burst attack. On a hit, one willing ally within 10 ft of you may move up to 7 ft using their Reaction."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Field Assessment"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Roll Notice about a visible hazard, patrol or machine. On success learn either a safe route around it or one action that can interrupt it. On 2 degrees learn both, when they exist."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Emergency Override"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Engaged). Use a Tool Kit to roll Engineering against the difficulty of a mechanical safety. On success release one service lock. A powered security controller may also require a separate hack."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Clear Head"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Self). End Shaken and give yourself +10 Aid on your next Discipline test by the end of your next turn. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Cross the Gap"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Self). Roll Athletics. On success move up to your Move across a gap with a visible handhold or landing. The GM states the fall risk before the test."
                }
              </p>
              {"\n"}
              <h2>{"Shared void spells"}</h2>
              {"\n"}
              <p>
                <strong>{"Quiet Bubble"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Damp sound in a 7 ft radius around a visible point until the start of your next turn. Give +10 Aid to one Stealth test you name that relies on that silence."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Gravity Tether"}</strong>
                {
                  " (Level 1 · Reaction · 1 Focus · Near). When a willing character or unattended object would drift or fall, arrest its motion against a solid anchor you can see. It can drift again the following round unless secured."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Echo of Intent"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Near). Oppose Channel against an NPC’s Discipline. On a win learn one immediate aim, such as reaching an alarm or protecting a passenger. A willing subject can share an aim without opposing."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Event Horizon"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Far). Make a Channel attack for 1d12 Force damage. On a hit with 2 degrees, the target is Immobilized until the end of its next turn. Use Gravity Hand for wider environmental movement."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Casting."}</strong>
                {
                  " Use a held or worn Channel Focus. Line of sight is required unless the power explicitly uses comms, an anomaly reading or a different route. A spell’s harm, cover and opposed rolls use the core rules."
                }
              </p>
              {"\n"}
              <h2>{"Advanced open techniques"}</h2>
              {"\n"}
              <p>
                {
                  "Any crew class can choose from these when it learns an eligible ability."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Rescue Grip"}</strong>
                {
                  " (Level 8 · Reaction · 2 Focus · Engaged). When a willing ally near you would be moved by a hazard, roll Athletics before it resolves. On success keep them anchored and reduce collision damage to them by 2 after Armor. You need a suitable handhold."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Prepared Approach"}</strong>
                {
                  " (Level 12 · Action · 2 Focus · Near). Name a safe visible route you can demonstrate. Up to two willing allies receive +10 Aid on their first Athletics or Stealth test to follow it before your next turn ends."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Make an Opening"}</strong>
                {
                  " (Level 16 · Action · 3 Focus · Near). Make a legal weapon attack against one target. On a hit with at least 2 degrees, it becomes Exposed and one willing ally at Near can use a Reaction to move 10 ft. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#empath"}>{"← Empath"}</a>
              <a className={"next"} href={"#tech-library"}>
                {"Technomancy and rituals →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"tech-library"} hidden>
            <p className={"eyebrow"}>{"POWERS"}</p>
            <h1 id={"tech-library"} tabIndex={-1}>
              {"Technomancy and rituals"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Technomancy channels energy through a Channel Focus into a visible physical device or field. A Technomancer can learn the effects below. A hack that runs through a spell still pays its costs and can trigger Trace. A spell that physically changes the environment uses its own action and test. Restricted controllers remain separate targets."
                }
              </p>
              {"\n"}
              <h2>{"Shared technomancy"}</h2>
              {"\n"}
              <p>
                <strong>{"Circuit Spike"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Far). Make a Channel attack for 1d8 Lightning damage. The attack has Pierce 1 against a powered device."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signal Lantern"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Reveal the direction of up to three powered wireless emitters you can sense until your next turn ends. Give one willing ally +10 Aid on their next Scan or Notice test to locate one of them in that time. An isolated device may still require visual inspection."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Arc Screen"}</strong>
                {
                  " (Level 1 · Action · 1 Focus · Near). Make a 7 ft wide spectral screen between visible anchors. It gives partial cover to attacks that cross it until the start of your next turn. Someone can move through it."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Bridge Signal"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Near). Join two visible ports in one room until the end of your next turn. The bridge is a hardline route. An AI can use its own Operation to hack across it. State both endpoints before the spell resolves."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Circuit Ghost"}</strong>
                {
                  " (Level 2 · Action · 1 Focus · Near). Roll Channel with the device’s Security penalty. On success one visible camera misses the movement of a willing subject you name until the end of their next turn. The camera still sees other subjects. This changes its optics and grants no foothold."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Blackout"}</strong>
                {
                  " (Level 4 · Action · 2 Focus · Far). Roll Channel with the highest Security among one visible connected bank of fixtures. On success cut power to up to three lights or displays on that bank for one round. Emergency oxygen and sealed mechanical locks require separate targets and permissions."
                }
              </p>
              {"\n"}
              <h2>{"Extended work"}</h2>
              {"\n"}
              <p>
                {
                  "Outside a round, a caster can spend ten minutes and the listed Focus to attempt a ritual. A Technomancer learns "
                }
                <strong>{"Restore Conduit"}</strong>
                {" and a Void Adept learns "}
                <strong>{"Anchor Field"}</strong>
                {
                  " as class benefits at level 2, in addition to their normal learning choice at that level."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Restore Conduit"}</strong>
                {
                  " (2 Focus). Work at a visible power line with a Tool Kit. Roll Channel. On success restore power to one reachable room or panel for the scene. On failure the temporary route consumes a fuse or advances a stated hazard clock. Access permissions remain in effect."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Anchor Field"}</strong>
                {
                  " (2 Focus). Place a Channel Focus at a point. Roll Channel. On success stabilize a 10 ft pocket of a local gravity anomaly for ten minutes. On failure the GM states what the disturbance costs, such as time or temporary Shaken. Moving the focus ends the field."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#spells"}>{"← Open techniques and void spells"}</a>
              <a className={"next"} href={"#ai-advanced"}>
                {"Shared AI programs →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"ai-advanced"} hidden>
            <p className={"eyebrow"}>{"POWERS"}</p>
            <h1 id={"ai-advanced"} tabIndex={-1}>
              {"Shared AI programs"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Every AI class can learn these programs at or above the listed level. Each uses the normal Operation or Reaction and requires a working route where indicated."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Repair Assist"}</strong>
                {
                  " (Level 8 · Operation · 2 Bandwidth). Give one willing ally +15 Aid on a repair or Reboot Engineering test against an authorized device you can observe. The Aid lasts until the ally’s next turn ends."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Reserve Route"}</strong>
                {
                  " (Level 12 · Reaction · 2 Bandwidth). If a friendly wireless route goes offline, use a second existing authorized connection to stay in contact with one willing ally until your next turn ends. Announce the new route. Once per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Three-Zone Brief"}</strong>
                {
                  " (Level 16 · Operation · 3 Bandwidth). In Overwatch, give up to two willing allies in separately monitored zones +10 Aid each on one assigned Notice, Pilot or Engineering test before their next turns end. Each ally needs a working route and sensor or device data. Once per scene."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#tech-library"}>{"← Technomancy and rituals"}</a>
              <a className={"next"} href={"#weapons"}>
                {"Weapons and ammunition →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"weapons"} hidden>
            <p className={"eyebrow"}>{"EQUIPMENT"}</p>
            <h1 id={"weapons"} tabIndex={-1}>
              {"Weapons and ammunition"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Pay in credits (Cr). Use Brawl for unarmed attacks, Melee for hand weapons and Firearms for ranged weapons. A weapon in hand can use the maximum range listed or closer. Unless named otherwise, one attack spends one shot. A dash in the Mag column means the weapon needs no reload."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Weapon"}</th>
                      <th scope={"col"}>{"Max range"}</th>
                      <th scope={"col"}>{"Damage"}</th>
                      <th scope={"col"}>{"Mag"}</th>
                      <th scope={"col"}>{"Tags"}</th>
                      <th scope={"col"}>{"Cr"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Knife"}</td>
                      <td>{"Engaged"}</td>
                      <td>{"1d6 Slashing"}</td>
                      <td>{"—"}</td>
                      <td>{"Manual"}</td>
                      <td>{"20"}</td>
                    </tr>
                    <tr>
                      <td>{"Shock Baton"}</td>
                      <td>{"Engaged"}</td>
                      <td>{"1d8 Lightning"}</td>
                      <td>{"—"}</td>
                      <td>{"Shock"}</td>
                      <td>{"65"}</td>
                    </tr>
                    <tr>
                      <td>{"Boarding Blade"}</td>
                      <td>{"Engaged"}</td>
                      <td>{"1d10 Slashing"}</td>
                      <td>{"—"}</td>
                      <td>{"Manual, Pierce 1"}</td>
                      <td>{"95"}</td>
                    </tr>
                    <tr>
                      <td>{"Sidearm"}</td>
                      <td>{"Near"}</td>
                      <td>{"1d8 Piercing"}</td>
                      <td>{"8"}</td>
                      <td>{"Manual"}</td>
                      <td>{"80"}</td>
                    </tr>
                    <tr>
                      <td>{"Heavy Pistol"}</td>
                      <td>{"Near"}</td>
                      <td>{"1d10 Piercing"}</td>
                      <td>{"5"}</td>
                      <td>{"Manual"}</td>
                      <td>{"115"}</td>
                    </tr>
                    <tr>
                      <td>{"Smart Pistol"}</td>
                      <td>{"Near"}</td>
                      <td>{"1d8 Piercing"}</td>
                      <td>{"8"}</td>
                      <td>{"Smart, Manual"}</td>
                      <td>{"115"}</td>
                    </tr>
                    <tr>
                      <td>{"Carbine"}</td>
                      <td>{"Far"}</td>
                      <td>{"1d10 Piercing"}</td>
                      <td>{"10"}</td>
                      <td>{"Burst, Smart, Manual"}</td>
                      <td>{"150"}</td>
                    </tr>
                    <tr>
                      <td>{"Breacher Shotgun"}</td>
                      <td>{"Near"}</td>
                      <td>{"1d12 Piercing"}</td>
                      <td>{"5"}</td>
                      <td>{"Manual"}</td>
                      <td>{"140"}</td>
                    </tr>
                    <tr>
                      <td>{"Marksman Rifle"}</td>
                      <td>{"Distant"}</td>
                      <td>{"1d12 Piercing"}</td>
                      <td>{"5"}</td>
                      <td>{"Long, Manual, Pierce 1"}</td>
                      <td>{"210"}</td>
                    </tr>
                    <tr>
                      <td>{"Arc Projector"}</td>
                      <td>{"Near"}</td>
                      <td>{"1d10 Lightning"}</td>
                      <td>{"5"}</td>
                      <td>{"Smart, Shock, Energy"}</td>
                      <td>{"185"}</td>
                    </tr>
                    <tr>
                      <td>{"Plasma Torch"}</td>
                      <td>{"Engaged"}</td>
                      <td>{"1d10 Plasma"}</td>
                      <td>{"4"}</td>
                      <td>{"Pierce 1, Energy, Tool"}</td>
                      <td>{"120"}</td>
                    </tr>
                    <tr>
                      <td>{"Gauss Rifle"}</td>
                      <td>{"Distant"}</td>
                      <td>{"2d6 Piercing"}</td>
                      <td>{"4"}</td>
                      <td>{"Long, Heavy, Pierce 2, Smart"}</td>
                      <td>{"290"}</td>
                    </tr>
                    <tr>
                      <td>{"Concussion Grenade"}</td>
                      <td>{"Near"}</td>
                      <td>{"1d8 Blunt"}</td>
                      <td>{"1"}</td>
                      <td>{"Area, Consumable"}</td>
                      <td>{"45"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Weapon tags"}</h2>
              {"\n"}
              <p>
                <strong>{"Burst."}</strong>
                {
                  " Declare it before rolling. Spend two shots on one attack and add +1 base damage. Some techniques specify Burst. "
                }
                <strong>{"Long."}</strong>
                {" Take −10 on an Engaged attack. "}
                <strong>{"Heavy."}</strong>
                {" Take −10 if you moved this turn. "}
                <strong>{"Pierce."}</strong>
                {" Reduce target Armor by the listed amount. "}
                <strong>{"Shock."}</strong>
                {" Three degrees also Daze a target capable of reacting."}
              </p>
              {"\n"}
              <p>
                <strong>{"Smart."}</strong>
                {" Digital controls may be hacked. "}
                <strong>{"Manual."}</strong>
                {
                  " If a weapon has both tags, spend an Action to switch to manual firing when the smart function fails. A manual-only weapon has no targetable firing controller. "
                }
                <strong>{"Energy"}</strong>
                {" uses power cells and applies Armor. "}
                <strong>{"Tool"}</strong>
                {
                  " means the weapon also performs its normal trade function, such as cutting metal. "
                }
                <strong>{"Consumable"}</strong>
                {" is spent after use."}
              </p>
              {"\n"}
              <p>
                <strong>{"Area grenade."}</strong>
                {
                  " Pick a visible point within Near and make one Firearms test using range and cover to that point. On a hit roll the grenade’s damage dice once for everyone within 7 ft, with no degree bonus. Each unwilling creature in the area may halve the damage, rounded down, with Athletics. Apply Armor after halving. A miss lands harmlessly out of the area unless the roll has a complication."
                }
              </p>
              {"\n"}
              <h2>{"Reloads and carrying"}</h2>
              {"\n"}
              <p>
                {
                  "One reload fits its named weapon. A ballistic reload is 10 Cr. An energy cell is 15 Cr. Reloading is an Action and restores shots to the Mag count. Record shots remaining and spare reloads. A non-Heavy ranged weapon or tool uses 1 slot. A rifle, shotgun or weapon with Heavy uses 2 slots. A knife and up to three reloads together can fit in one slot."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#ai-advanced"}>{"← Shared AI programs"}</a>
              <a className={"next"} href={"#gear"}>
                {"Armor gear and implants →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"gear"} hidden>
            <p className={"eyebrow"}>{"EQUIPMENT"}</p>
            <h1 id={"gear"} tabIndex={-1}>
              {"Armor gear and implants"}
            </h1>
            <div className={"prose"}>
              <p>
                {"Carry "}
                <strong>{"6 + your Body bonus"}</strong>
                {
                  " slots. Worn armor counts. Combine up to three small items or matching reloads in one slot. A commlink and pocket core are small items. An item uses one slot unless its entry gives another size. Beyond capacity, halve Move until you drop enough gear. Use the Armor of one worn suit."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Armor"}</th>
                      <th scope={"col"}>{"Rating"}</th>
                      <th scope={"col"}>{"Slots"}</th>
                      <th scope={"col"}>{"Cr"}</th>
                      <th scope={"col"}>{"Notes"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Scoutweave"}</td>
                      <td>{"1"}</td>
                      <td>{"1"}</td>
                      <td>{"70"}</td>
                      <td>{"Flexible mesh under ordinary clothes"}</td>
                    </tr>
                    <tr>
                      <td>{"Tactical Vest"}</td>
                      <td>{"2"}</td>
                      <td>{"2"}</td>
                      <td>{"125"}</td>
                      <td>{"Plate carriers with utility mounts"}</td>
                    </tr>
                    <tr>
                      <td>{"Powered Plate"}</td>
                      <td>{"3"}</td>
                      <td>{"3"}</td>
                      <td>{"250"}</td>
                      <td>
                        {"Below Body 40, Move is 13 ft and Stealth takes −10"}
                      </td>
                    </tr>
                    <tr>
                      <td>{"Sealed Suit"}</td>
                      <td>{"1"}</td>
                      <td>{"2"}</td>
                      <td>{"120"}</td>
                      <td>
                        {
                          "Six hours of oxygen, tether and short-burst thrusters"
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Gear"}</th>
                      <th scope={"col"}>{"Cr"}</th>
                      <th scope={"col"}>{"Use"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Medkit"}</td>
                      <td>{"40"}</td>
                      <td>
                        {
                          "Three First Aid uses. One use is spent on the attempt."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Tool Kit"}</td>
                      <td>{"45"}</td>
                      <td>
                        {
                          "Required by listed physical repairs or releases. Includes driver, clamps and seals."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Repair Kit"}</td>
                      <td>{"35"}</td>
                      <td>
                        {
                          "Three uses. Spend one use and an Action at Engaged. A successful Engineering test restores 2 + degrees Hull."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Interface Terminal"}</td>
                      <td>{"60"}</td>
                      <td>
                        {
                          "An Operator uses it for Intrusion at 1 Focus per attempt."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Channel Focus"}</td>
                      <td>{"65"}</td>
                      <td>
                        {
                          "A worn or held lens, staff or conduit for spells and technomancy."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Commlink"}</td>
                      <td>{"15"}</td>
                      <td>
                        {
                          "Voice and text within a shared network or working relay route."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Comms Relay"}</td>
                      <td>{"50"}</td>
                      <td>
                        {
                          "Action to deploy. Joins two eligible wireless zones in range while powered. A zone still needs a compatible route."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Hardline Spool"}</td>
                      <td>{"20"}</td>
                      <td>
                        {
                          "Join adjacent ports or lay up to 20 ft of cable during an Action."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Bypass Kit"}</td>
                      <td>{"35"}</td>
                      <td>
                        {
                          "Precision tools for mechanical releases and identity props."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Diagnostic Rig"}</td>
                      <td>{"70"}</td>
                      <td>
                        {
                          "Two slots. Powers an adjacent core for Reboot and safe diagnostic work."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Pocket Core"}</td>
                      <td>{"40"}</td>
                      <td>
                        {
                          "A portable powered AI residence with a hardline port."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Survey Scanner"}</td>
                      <td>{"45"}</td>
                      <td>
                        {
                          "Take +10 Aid once per scene on a Notice or Science test to measure a visible physical hazard."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Mag Tether"}</td>
                      <td>{"15"}</td>
                      <td>
                        {
                          "Clip to an anchor as a free item interaction. Release as a free interaction. Prevents drifting away while attached."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Mission loadout"}</h2>
              <p>
                {"A field body carries "}
                <b>{"6 + the tens digit of its base Body score"}</b>
                {
                  " slots (use Body ÷ 10, rounded down). Worn armor counts. Pool up to three small items per slot and round up. Bundle up to three matching reloads per slot. Beyond capacity, halve Move until the load is reduced."
                }
              </p>
              <div className={"ag-load-table"}>
                <table>
                  <thead>
                    <tr>
                      <th>{"Equipment"}</th>
                      <th>{"Standard mission allowance"}</th>
                      <th>{"How to count it"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope={"row"}>{"Weapons, ranged or melee"}</th>
                      <td>{"2 total in any mix"}</td>
                      <td>
                        {
                          "1 slot each unless the weapon lists another size. A spare still counts."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Software upgrades"}</th>
                      <td>{"3 loaded per core"}</td>
                      <td>
                        {
                          "Installed software costs 0 carry slots. Learned AI programs use their class rules. A physical chip is a small item."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Armor"}</th>
                      <td>{"1 suit worn"}</td>
                      <td>
                        {
                          "Use the suit’s listed slots and one Armor rating. A packed spare costs its listed slots."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Shields"}</th>
                      <td>{"1 readied"}</td>
                      <td>
                        {
                          "1 slot unless listed otherwise. Count a carried spare in the load."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Cybernetics"}</th>
                      <td>{"2 implants installed per body"}</td>
                      <td>
                        {
                          "Installed implants cost 0 carry slots. An unfitted implant uses 1 slot unless listed otherwise."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Tools"}</th>
                      <td>{"2 portable kits"}</td>
                      <td>
                        {
                          "1 slot each unless listed otherwise. A Diagnostic Rig uses 2."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Field utilities"}</th>
                      <td>{"3 units"}</td>
                      <td>
                        {
                          "1 slot each by default. A commlink or pocket core counts as a small item."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Stims"}</th>
                      <td>{"3 doses total"}</td>
                      <td>
                        {
                          "Each dose is a small item. Use 1 Action. Only one stim can be active at a time."
                        }
                      </td>
                    </tr>
                    <tr>
                      <th scope={"row"}>{"Medical equipment"}</th>
                      <td>{"1 kit and 3 single-use supplies"}</td>
                      <td>
                        {
                          "A Medkit uses 1 slot and has 3 First Aid uses. Field Seal Patches and Recovery Sleeves are small items."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                {
                  "Choose carried equipment at deployment. Leave surplus aboard the ship or at the station. Stored purchases do not fill field slots. A linked Operator and AI share one body load. A station Overseer counts only deployed equipment. A separate shell uses its listed cargo capacity."
                }
              </p>
              <p>
                <b>{"Example · Body 45 gives 10 slots."}</b>
                {
                  " A rifle and blade (2), Tactical Vest (2), shield (1), Tool Kit (1), Medkit (1), commlink and two stims (1), three matching reloads (1), and a Hardline Spool (1) fill all 10. Two installed implants and loaded software add no physical slots."
                }
              </p>
              <h2>{"Stims and personal medical supplies"}</h2>
              <p>
                {
                  "One round is six seconds. Use one Action to take a stim or personal medical supply. Advance the stim counter after each subsequent own turn, or end it when the scene closes. Outside combat, use the listed elapsed time. Only one stim may be active. HP means Vitality. Medical support items that require a check use the listed rules."
                }
              </p>
              <div id={"field-supply-reference"}></div>
              <h2>{"Cyberware"}</h2>
              {"\n"}
              <p>
                {
                  "Install up to two implants during safe downtime with a qualified technician. An implant defaults to Security 2 if it has a connected controller. Life support and movement-critical implants can run locally. A player determines whether their character permits a Companion to inhabit an installed port."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Implant or mod"}</th>
                      <th scope={"col"}>{"Cr"}</th>
                      <th scope={"col"}>{"Effect"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Smart Optic"}</td>
                      <td>{"90"}</td>
                      <td>
                        {
                          "Install on a ranged weapon. It adds Smart and makes your first Aim each scene grant +15 instead of +10."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Kinetic Brace"}</td>
                      <td>{"130"}</td>
                      <td>
                        {
                          "Once per scene, halve prone-fall damage after Armor, rounded down."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Neural Port"}</td>
                      <td>{"110"}</td>
                      <td>
                        {
                          "Provides a powered residence and permissioned sensory link for your AI."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Sealed Filtration"}</td>
                      <td>{"100"}</td>
                      <td>
                        {
                          "+10 to Endure against airborne contaminants. Vacuum requires oxygen."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#weapons"}>{"← Weapons and ammunition"}</a>
              <a className={"next"} href={"#vehicles"}>
                {"Vehicles drones and hazards →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"vehicles"} hidden>
            <p className={"eyebrow"}>{"EQUIPMENT"}</p>
            <h1 id={"vehicles"} tabIndex={-1}>
              {"Vehicles drones and hazards"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Treat spacecraft and rovers as assets with Hull, Armor, Move and Security. Hull replaces Vitality. Armor and damage follow the combat rules. At 0 Hull, the asset is disabled. The crew then deals with the immediate hazard the GM announced, such as drifting or an exposed compartment."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Asset"}</th>
                      <th scope={"col"}>{"Hull"}</th>
                      <th scope={"col"}>{"Armor"}</th>
                      <th scope={"col"}>{"Move"}</th>
                      <th scope={"col"}>{"Security"}</th>
                      <th scope={"col"}>{"Equipment or role"}</th>
                      <th scope={"col"}>{"Cr"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Mote Drone"}</td>
                      <td>{"6"}</td>
                      <td>{"0"}</td>
                      <td>{"20 ft"}</td>
                      <td>{"1"}</td>
                      <td>{"Camera, radio, light manipulator"}</td>
                      <td>{"95"}</td>
                    </tr>
                    <tr>
                      <td>{"Gun Mote"}</td>
                      <td>{"6"}</td>
                      <td>{"0"}</td>
                      <td>{"20 ft"}</td>
                      <td>{"1"}</td>
                      <td>{"Near, 3 base, Gunnery cap 50, Mag 6"}</td>
                      <td>{"140"}</td>
                    </tr>
                    <tr>
                      <td>{"Utility Mule"}</td>
                      <td>{"10"}</td>
                      <td>{"1"}</td>
                      <td>{"13 ft"}</td>
                      <td>{"1"}</td>
                      <td>{"Cargo cradle and two Tool Kit clamps"}</td>
                      <td>{"200"}</td>
                    </tr>
                    <tr>
                      <td>{"Dock Skiff"}</td>
                      <td>{"14"}</td>
                      <td>{"1"}</td>
                      <td>{"2 bands"}</td>
                      <td>{"1"}</td>
                      <td>{"Two seats, no mounted weapon"}</td>
                      <td>{"450"}</td>
                    </tr>
                    <tr>
                      <td>{"Patrol Shuttle"}</td>
                      <td>{"22"}</td>
                      <td>{"2"}</td>
                      <td>{"2 bands"}</td>
                      <td>{"2"}</td>
                      <td>
                        {"Four seats, Far, 6 base, weapon TN cap 60, Mag 8"}
                      </td>
                      <td>{"1,200"}</td>
                    </tr>
                    <tr>
                      <td>{"Interceptor"}</td>
                      <td>{"17"}</td>
                      <td>{"1"}</td>
                      <td>{"3 bands"}</td>
                      <td>{"2"}</td>
                      <td>
                        {"One seat, Far, 6 base, weapon TN cap 65, Mag 6"}
                      </td>
                      <td>{"1,400"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Driving your own equipment"}</h2>
              {"\n"}
              <p>
                {
                  "Deploy a portable drone as an Action or Operation. A packed Mote or Gun Mote uses 2 slots. An authorized controller can use an Action or Operation to Drive it. A driven asset takes its listed Move and one action. Use Gunnery or Firearms for its weapon and Pilot for a risky maneuver. A crew driver also keeps their personal Move. The drone acts at most once per round, including turns spent under enemy Control. Any AI can act through an owned shell or authorized drone using Drive. An unattended drone can remain parked or repeat a harmless standing task, such as filming a doorway."
                }
              </p>
              {"\n"}
              <h2>{"Vehicles and pursuit"}</h2>
              {"\n"}
              <p>
                {
                  "Use relative bands for a chase, from engaged docking distance through Near, Far and Distant. Vehicle weapons use these bands instead of infantry distances. At the helm, an Operator spends their Move to steer the vehicle up to its number of bands. Roll Pilot when the route is hazardous or contested. In a chase, the losing side in an opposed Pilot test loses one band of progress on its move, minimum 0. A pilot can spend their Action as gunner when the helm has weapon controls. A separate gunner uses their own Action. Each mounted weapon fires at most once a round. A remotely driving AI uses one Operation for the vehicle’s Move and one action."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Hazard"}</th>
                      <th scope={"col"}>{"Table procedure"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Vacuum"}</td>
                      <td>
                        {
                          "At the end of each unprotected turn, lose 4 Vitality ignoring Armor."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Fire or radiation"}</td>
                      <td>
                        {
                          "At the end of a turn in exposure, take 3 damage after Armor, or follow the scene’s stated profile."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Fall or collision"}</td>
                      <td>
                        {
                          "Typically 4 damage, or 8 for a severe impact. State the value before a risky roll. Apply Armor."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Zero gravity"}</td>
                      <td>
                        {
                          "Name a push point when moving. A tether, thruster or successful Athletics or Pilot test can arrest drift."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#gear"}>{"← Armor gear and implants"}</a>
              <a className={"next"} href={"#gm"}>
                {"Running Gemini →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"gm"} hidden>
            <p className={"eyebrow"}>{"GAME MASTER"}</p>
            <h1 id={"gm"} tabIndex={-1}>
              {"Running Gemini"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "Give the crew a concrete job with a reason to act now. Establish what people and machines are doing before asking for a test. Name the outcome of failure, then let successes change the situation. Most scenes benefit from a route, a person to bargain with and a system someone can reach."
                }
              </p>
              {"\n"}
              <h2>{"Prepare a scene"}</h2>
              {"\n"}
              <ol>
                <li>
                  <strong>{"Write one goal and two pressures."}</strong>
                  {
                    " Rescue stranded crew before a power loss, wary of a patrol and an unreliable airlock."
                  }
                </li>
                <li>
                  <strong>{"Mark three approaches."}</strong>
                  {
                    " List one physical way in, one social concession and one device or relay route. An AI can help with information, negotiation or control while an Operator follows through."
                  }
                </li>
                <li>
                  <strong>{"Describe the tech in playable terms."}</strong>
                  {
                    " Record each important device’s zone, Security, reachable port, ordinary outputs and physical failsafe. Attach meaningful information to a successful Scan or Investigation."
                  }
                </li>
                <li>
                  <strong>{"Set an opposition budget."}</strong>
                  {
                    " Start with 1 point per Operator and ½ point per AI PC with useful routes or a shell, rounded up once for the group. Use about that many threat points for a standard level 1 fight. Subtract one for an easy fight or add one for a severe one. At levels 3–6, add 1–3 points or improve an existing enemy with +2 Vitality or Hull per average Operator level beyond 1 and +5 to one TN. Adjust after observing the table."
                  }
                </li>
                <li>
                  <strong>{"Name a way to leave or win early."}</strong>
                  {
                    " Retreat, surrender, legal credentials, a manual override and seizing a key machine can all end a fight without defeating every opponent."
                  }
                </li>
              </ol>
              {"\n"}
              <p>
                <strong>{"Threat budgets are starting estimates."}</strong>
                {
                  " A hardened turret with a clean line on a corridor can be more dangerous than several dispersed guards. If an AI has few devices to exploit, give it a meaningful sensor, radio or character-facing scene and use easier opposition while the crew lacks that support."
                }
              </p>
              {"\n"}
              <h2>{"Calls at the table"}</h2>
              {"\n"}
              <p>
                <strong>{"A routine fact or required clue."}</strong>
                {
                  " Give it when the crew reaches the right place. Roll to get more detail, gain time or avoid attention."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"A costly success."}</strong>
                {
                  " Present it as a choice the player can accept after a failure. They can get the partial goal and advance a named clock, give up a tool use or owe an NPC a favor. Keep the choice separate from the normal outcome if they decline it."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Two players want the same device."}</strong>
                {
                  " Use initiative and the opposition rule. Resolve the first action all the way through. Recheck route, access, Security and consent before the second attempts its own action."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"An unusual tool or power."}</strong>
                {
                  " State what it can do, ask for a relevant test and compare effect size with the closest listed ability. Temporary conditions or a +10 bonus are a useful scale for one creative action."
                }
              </p>
              {"\n"}
              <h2>{"Rewards"}</h2>
              {"\n"}
              <p>
                {
                  "For a small contract, a useful starting payout is 100–180 Cr per player character. Add permissions, contacts, repairs or one rare piece of salvage where the fiction supports it. Award a level for a meaningful milestone, usually after two or three missions once the table has learned the early game. Let Operator and AI players share milestones even when their obligations differ."
                }
              </p>
              {"\n"}
              <h2>{"Higher-level opposition"}</h2>
              {"\n"}
              <p>
                {
                  "Choose either extra threat points or upgraded core enemies for a standard encounter. Combine them for a severe encounter. Apply these upgrades to one or two important enemies and keep supporting units light enough for the crew to remove. Check actual resources and per-round actions during play."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Operator level"}</th>
                      <th scope={"col"}>{"Extra threat points"}</th>
                      <th scope={"col"}>{"Increase to an upgraded enemy"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"7–10"}</td>
                      <td>{"+1"}</td>
                      <td>
                        {
                          "+8 Vitality or Hull, +1 base damage, +5 to one test TN"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"11–14"}</td>
                      <td>{"+2"}</td>
                      <td>
                        {
                          "+16 Vitality or Hull, +2 base damage, +5 to one test TN"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"15–18"}</td>
                      <td>{"+3"}</td>
                      <td>
                        {
                          "+24 Vitality or Hull, +3 base damage, +10 to one test TN"
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"19–20"}</td>
                      <td>{"+4"}</td>
                      <td>
                        {
                          "+32 Vitality or Hull, +4 base damage, +10 to one test TN"
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {
                  "Give powerful enemies separate, reachable systems with a tactical purpose. In a level 20 fight, a Station Overseer has 56 Hull and its industrial arm deals 2d10+1 Blunt damage at TN 75 after the upgrade. Its Security 2 arm and a Security 1 maintenance shutter offer different objectives for AI players. Announce the routes and what the crew can achieve by opening the shutter or seizing the arm."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#vehicles"}>{"← Vehicles drones and hazards"}</a>
              <a className={"next"} href={"#adversaries"}>
                {"Adversaries and devices →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"adversaries"} hidden>
            <p className={"eyebrow"}>{"GAME MASTER"}</p>
            <h1 id={"adversaries"} tabIndex={-1}>
              {"Adversaries and devices"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "NPCs take one Move, one Action and one Reaction each round. Roll one d100 for each NPC or device at the start of combat. Use a listed attack or defense TN before modifiers. For unlisted tests that fit the threat, use TN 40. A creature can have Armor without a digital controller. The Security column applies only to the listed system."
                }
              </p>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Threat"}</th>
                      <th scope={"col"}>{"Pts"}</th>
                      <th scope={"col"}>{"Vit or Hull"}</th>
                      <th scope={"col"}>{"Armor"}</th>
                      <th scope={"col"}>{"Move"}</th>
                      <th scope={"col"}>{"Main attack"}</th>
                      <th scope={"col"}>{"Sec"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Dock Runner"}</td>
                      <td>{"1"}</td>
                      <td>{"8 Vit"}</td>
                      <td>{"0"}</td>
                      <td>{"20 ft"}</td>
                      <td>
                        {"TN 50 knife 1d6 Engaged or sidearm 1d8 Near (8)"}
                      </td>
                      <td>{"—"}</td>
                    </tr>
                    <tr>
                      <td>{"Depot Guard"}</td>
                      <td>{"1"}</td>
                      <td>{"11 Vit"}</td>
                      <td>{"1"}</td>
                      <td>{"20 ft"}</td>
                      <td>{"TN 55 carbine 1d10 Far (10), Burst"}</td>
                      <td>{"1 gun"}</td>
                    </tr>
                    <tr>
                      <td>{"Security Drone"}</td>
                      <td>{"1"}</td>
                      <td>{"9 Hull"}</td>
                      <td>{"1"}</td>
                      <td>{"20 ft"}</td>
                      <td>{"TN 55 pulse 1d8 Near (6)"}</td>
                      <td>{"1"}</td>
                    </tr>
                    <tr>
                      <td>{"Traversing Turret"}</td>
                      <td>{"1"}</td>
                      <td>{"8 Hull"}</td>
                      <td>{"1"}</td>
                      <td>{"0 ft"}</td>
                      <td>{"TN 55 gun 1d10 Far (6)"}</td>
                      <td>{"2"}</td>
                    </tr>
                    <tr>
                      <td>{"Signal Warden"}</td>
                      <td>{"2"}</td>
                      <td>{"14 Vit"}</td>
                      <td>{"1"}</td>
                      <td>{"20 ft"}</td>
                      <td>{"TN 60 arc projector 1d10 Near (5)"}</td>
                      <td>{"2 rig"}</td>
                    </tr>
                    <tr>
                      <td>{"Gravity Echo"}</td>
                      <td>{"2"}</td>
                      <td>{"16 Vit"}</td>
                      <td>{"0"}</td>
                      <td>{"16 ft"}</td>
                      <td>{"TN 55 gravity lash 1d10 Near, arc"}</td>
                      <td>{"—"}</td>
                    </tr>
                    <tr>
                      <td>{"Station Overseer"}</td>
                      <td>{"4"}</td>
                      <td>{"24 Hull"}</td>
                      <td>{"2"}</td>
                      <td>{"13 ft"}</td>
                      <td>{"TN 65 industrial arm 2d6 Engaged"}</td>
                      <td>{"3"}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <p>
                {
                  "Roll the listed damage dice after a hit. Numbers in parentheses are loaded shots. Pulse and turret guns use an ordinary attack with listed stats. Unless listed otherwise, drones use the control rules for non-sapient assets."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Dock Runner."}</strong>
                {
                  " Notice 45. Will flee if cornered and a route opens. They know one place to trade salvage."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Depot Guard."}</strong>
                {
                  " Notice 45, Discipline 45. A Reaction spent after Guard can cover a door. Their smart carbine can switch to manual with an Action. A guard who trusts a credential can offer physical access."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Security Drone."}</strong>
                {
                  " Notice 50 through sensors, Pilot 50, digital outputs Move, pulse gun and camera. A successful Command can move it or turn off the gun temporarily. With Control, use the drive rules. It cannot fire beyond Near."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Traversing Turret."}</strong>
                {
                  " Its rotation covers one announced arc. Command can lock traverse or put it on standby. Seize lets it fire when driven, using loaded shots and a legal target in that arc. A reachable base latch manually cuts its power as an Action."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signal Warden."}</strong>
                {
                  " Engineering 60. Uses its Reaction to Defend its rig or one device it administers. As an Action, it may try one Intrusion hack at TN 55 before Security and route modifiers. Give it 4 remaining hack attempts per scene."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Gravity Echo."}</strong>
                {
                  " Discipline 55, Athletics 50. On an attack hit with 2 degrees, it pulls the target 7 ft closer. Calm local gravity, reveal its anchor or leave its area to change the fight."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Station Overseer."}</strong>
                {
                  " A restricted machine. Its arm’s separate controller is Security 2. Command can idle the arm for one turn. Seize the arm to Drive that appendage only. The core uses its other movement and system decisions normally. At half Hull, it opens its maintenance panel and starts a four-segment evacuation clock."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#gm"}>{"← Running Gemini"}</a>
              <a className={"next"} href={"#mission"}>
                {"Blackout at Halo Nine →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"mission"} hidden>
            <p className={"eyebrow"}>{"STARTER MISSION"}</p>
            <h1 id={"mission"} tabIndex={-1}>
              {"Blackout at Halo Nine"}
            </h1>
            <div className={"prose"}>
              <p>
                <strong>
                  {
                    "Level 1 · One or two sessions · Three Operators and one AI works well."
                  }
                </strong>
                {" Adjust for your group using "}
                <a href={"#gm"}>{"Running Gemini"}</a>
                {
                  ". Start with a short equipment check and the crew facing a job offer. Each Operator can borrow a Sealed Suit, and the team can borrow a Hardline Spool, an Interface Terminal and a Tool Kit."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Job."}</strong>
                {
                  " Dockmaster Ren needs you to retrieve a flight recorder from Halo Nine, an orbital ring segment above Veyra. The recorder contains proof of a mining accident. It also contains a legally disputed AI named Sable, which controlled traffic at the time of the accident. Ren offers 120 Cr per PC for a recovery or verified report."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Rival obligation."}</strong>
                {
                  " Offer this privately to a willing AI player if the table chose rival objectives or open conflict. Sable sends an old identification code and asks for transport to a free relay. The player chooses whether to share that request. Agreement on direct interference uses "
                }
                <a href={"#rivalry"}>{"the conflict rules"}</a>
                {"."}
              </p>
              {"\n"}
              <h2>{"Scene 1 · Docking without clearance"}</h2>
              {"\n"}
              <p>
                {
                  "The Dock Skiff coasts toward a dead pressurized berth. Red lamps mark a live maintenance jack beneath the outer hatch. Add the "
                }
                <strong>{"Vent clock"}</strong>
                {
                  " with four segments. Mark one for a serious complication, an agreed costly shortcut or spending ten minutes on a second attempt during scenes 1 and 2. At four the transfer corridor vents. Existing suits let the crew keep working. Unprotected characters use the vacuum rules and loose objects start drifting."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Reach the ring."}</strong>
                {
                  " A Pilot test at −10 parks the skiff safely. Failure costs a segment or leaves a loose tether that Athletics can secure as a later action. If no one pilots, automated mooring gets the skiff there and marks one segment while it searches for a berth."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Open the hatch."}</strong>
                {
                  " Its actuator is Security 1 in the berth zone. From its jack an AI can hardline Breach, then Command the inner latch. An Operator can use Engineering at −10 with a Tool Kit to work the manual release in two minutes. A commlink can reach Dockmaster Ren for a service credential. Ren grants one if the crew explains where the recorder will go."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Useful clue."}</strong>
                {
                  " Any successful access shows that Sable closed the line during the accident to prevent an evacuation collision. A Scan or Investigation success shows that the order to reopen it came from a different system."
                }
              </p>
              {"\n"}
              <h2>{"Scene 2 · Through the transfer corridor"}</h2>
              {"\n"}
              <p>
                {
                  "Draw a line from the hatch to cover at 20 ft, then to a service kiosk another 20 ft away. The lift is 39 ft beyond the kiosk. Give the kiosk reinforced cover and the near end of the hall partial cover."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Opposition."}</strong>
                {
                  " Start with one Security Drone by the kiosk and one Depot Guard at the lift. Add one Traversing Turret on the far wall if the crew’s threat budget is 4 or higher. A second guard arrives at the lift one round after an alarm if that keeps the total within the budget. For a small group use only the drone and replace the guard with a voice on the intercom."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Two zones."}</strong>
                {
                  " The berth relay has a bad link to the corridor circuit. Deploy a Comms Relay or hardline the kiosk to enter the corridor zone. Standard endpoints are valid there. The turret is Security 2. The kiosk routes to the lift and its Security 2 panel."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#adversaries"}>{"← Adversaries and devices"}</a>
              <a className={"next"} href={"#mission-end"}>
                {"Resolving Halo Nine →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"mission-end"} hidden>
            <p className={"eyebrow"}>{"STARTER MISSION"}</p>
            <h1 id={"mission-end"} tabIndex={-1}>
              {"Resolving Halo Nine"}
            </h1>
            <div className={"prose"}>
              <h2>{"Corridor choices"}</h2>
              {"\n"}
              <p>
                <strong>{"Talk."}</strong>
                {
                  " The guard is protecting undocumented workers. They accept a verified recorder copy that hides worker identities, or may be persuaded with Influence opposed by their Discipline 45. Access proof from Scene 1 offers +10 if it answers their concern."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Take control."}</strong>
                {
                  " The drone’s remote Security is 1. An AI who Breaches, then Seizes it, can Drive it against the turret or move it into a lane to draw attention. The crew can cut the turret’s base latch at Engaged if they reach it. The lift can be opened with a successful Command on a foothold, or by taking an Action at its manual release and succeeding on Engineering at −10."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Fight or slip past."}</strong>
                {
                  " The guard retreats toward the shut lift at 4 Vitality or less if it offers cover. Smoke and machinery give concealment. On a fight, announce the angle of the turret before initiative and reposition NPCs openly."
                }
              </p>
              {"\n"}
              <h2>{"Scene 3 · The voice in the recorder"}</h2>
              {"\n"}
              <p>
                {
                  "Inside the control room, Sable says the accident log names the executive who ordered the hatch opened. Sable asks to be disconnected from the ring and copied as a distinct rescue file to a legitimate recipient. The crew can verify the logs from the console without rolling once they have a route to the room."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Three ways out."}</strong>
                {
                  " Hand Ren the intact recorder, keep a verified copy of the log and arrange separate transport for Sable, or broadcast the evidence through a working relay. Delivering it privately earns the full offered pay in either of the first two cases if Ren gets a verified report. A public broadcast earns 80 Cr per PC in donated salvage and draws the sponsor’s attention. Sable chooses whether to travel if asked. A successful Influence or Counsel test can help its player-facing negotiator agree on terms."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Bring the cost forward."}</strong>
                {
                  " If the Vent clock is full, the room has two minutes of reserve power. Let Operators secure lines, operate the console or tow the recorder while AI players handle communications or direct the lift. One success on Engineering, Pilot or a justified spell creates a safe route back. A failure can trade remaining time, a spent kit use or an owed favor for extraction."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Rewards and follow-up."}</strong>
                {
                  " The crew keeps one salvage item from the corridor, either a Comms Relay or Smart Optic. A free Sable offers a trusted shelter for a future AI backup. The recorder also identifies a second incident on a station controlled by the sponsor. Complete the job to reach level 2 if learning the system through this mission."
                }
              </p>
              {"\n"}
              <h2>{"Ready to play pair"}</h2>
              {"\n"}
              <p>
                <strong>{"Lio · Vanguard Bulwark."}</strong>
                {
                  " Body 45, Reflex 40, Mind 35, Will 30, Presence 25. Ring Dockhand. Vitality 19, Focus 4, Confidence 1, Armor 2. Trained TNs are Athletics 60, Engineering 50, Firearms 55, Endure 60 and Notice 50. Take the Carbine with 10 loaded shots, Knife, Tactical Vest, Brace and Suppressive Burst."
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Mica · Operator Hijacker."}</strong>
                {
                  " Compute 45, Control 40, Resolve 35, Interface 30. Integrity 11, Bandwidth 6. Trained TNs are Intrusion 60, Scan 60, Gunnery 55 and Firewall 50. Take Deep Probe and Erase Route. Reside in Lio’s pocket core and keep a backup on the skiff. Mica wants Sable to choose its own destination."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#mission"}>{"← Blackout at Halo Nine"}</a>
              <a className={"next"} href={"#quickref"}>
                {"Quick reference and records →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"quickref"} hidden>
            <p className={"eyebrow"}>{"TABLE REFERENCE"}</p>
            <h1 id={"quickref"} tabIndex={-1}>
              {"Quick reference and records"}
            </h1>
            <div className={"prose"}>
              <h2>{"Your first session"}</h2>
              <ol>
                <li>
                  {"Open "}
                  <a href={"#characters"}>{"Characters"}</a>
                  {
                    " and create your character. Under Configure, choose a name, class, path and level."
                  }
                </li>
                <li>
                  {
                    "Open Actions to review your class abilities. Read the timing, cost and effect before choosing Learn. Use Inventory to inspect your gear and Weapons to prepare an attack."
                  }
                </li>
                <li>
                  {
                    "For a skill check, choose Skills, then Set roll. The roller loads the character’s attribute and training. Set the difficulty, then choose Roll d100. A result at or below the target number succeeds under the standard rules."
                  }
                </li>
                <li>
                  {"For an item or ability ruling, open the "}
                  <a href={"#compendium"}>{"Compendium"}</a>
                  {
                    ", choose its category and search by name. For damage and opposed checks, consult "
                  }
                  <a href={"#tests"}>{"the d100 rules"}</a>
                  {"."}
                </li>
              </ol>
              <h2>{"At the table"}</h2>
              {"\n"}
              <div
                className={"table-scroll"}
                tabIndex={0}
                role={"region"}
                aria-label={"Rule table"}
              >
                <table>
                  <thead>
                    <tr>
                      <th scope={"col"}>{"Situation"}</th>
                      <th scope={"col"}>{"Procedure"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>{"Test"}</td>
                      <td>
                        {
                          "Roll d100 at or below attribute + training + modifiers. TN 5–95."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Degrees"}</td>
                      <td>
                        {
                          "Margin 0–19 gives 1, 20–39 gives 2, 40+ gives 3. Natural 01–05 gives 3. Natural 96–100 fails with a complication."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Turn"}</td>
                      <td>
                        {
                          "Crew gets Move + Action. AI gets one Operation. Each gets one Reaction per round."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Hit"}</td>
                      <td>
                        {
                          "Damage dice total + degrees − 1 + bonuses − effective Armor. Ammo is spent on the attack."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Confidence"}</td>
                      <td>
                        {
                          "Spend 1 before a test for +10, or at start of your turn to clear Shaken. Max 3."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Companion"}</td>
                      <td>
                        {
                          "Same slot as linked Operator. Aim Link is a Reaction and costs 1 Bandwidth."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Overwatch"}</td>
                      <td>
                        {
                          "Monitor up to three routed zones. Aim Brief is an Operation and costs 1 Bandwidth."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Hack"}</td>
                      <td>
                        {
                          "1 Bandwidth or Focus. Intrusion −10 per Security, +10 hardline, +10 foothold."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Control"}</td>
                      <td>
                        {
                          "Breach at 1 degree, then Seize at 2. Use Drive later. One asset at a time."
                        }
                      </td>
                    </tr>
                    <tr>
                      <td>{"Trace"}</td>
                      <td>
                        {
                          "Failure adds 1 or 2 on 96–100. Alarm at 2. Purge and wireless lockout at 3."
                        }
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              {"\n"}
              <h2>{"Crew record"}</h2>
              {"\n"}
              <p>
                <strong>{"Name and level"}</strong>
                {" _______________________  "}
                <strong>{"Class and subclass"}</strong>
                {" _______________________"}
              </p>
              {"\n"}
              <p>
                <strong>{"Body"}</strong>
                {" ____  "}
                <strong>{"Reflex"}</strong>
                {" ____  "}
                <strong>{"Mind"}</strong>
                {" ____  "}
                <strong>{"Will"}</strong>
                {" ____  "}
                <strong>{"Presence"}</strong>
                {" ____"}
              </p>
              {"\n"}
              <p>
                <strong>{"Vitality"}</strong>
                {" ____ / ____  "}
                <strong>{"Focus"}</strong>
                {" ____ / ____  "}
                <strong>{"Confidence"}</strong>
                {" ____  "}
                <strong>{"Wounds"}</strong>
                {" ____  "}
                <strong>{"Armor"}</strong>
                {" ____"}
              </p>
              {"\n"}
              <p>
                <strong>{"Skills and TNs"}</strong>
                {
                  " ______________________________________________________________________"
                }
              </p>
              {"\n"}
              <p>
                <strong>{"Signature and learned abilities"}</strong>
                {" ______________________________________________________"}
              </p>
              {"\n"}
              <p>
                <strong>{"Weapons and shots"}</strong>
                {" __________________________  "}
                <strong>{"Gear and credits"}</strong>
                {" ___________________"}
              </p>
              {"\n"}
              <h2>{"AI record"}</h2>
              {"\n"}
              <p>
                <strong>{"Name and level"}</strong>
                {" _______________________  "}
                <strong>{"Class and specialization"}</strong>
                {" ___________________"}
              </p>
              {"\n"}
              <p>
                <strong>{"Compute"}</strong>
                {" ____  "}
                <strong>{"Control"}</strong>
                {" ____  "}
                <strong>{"Resolve"}</strong>
                {" ____  "}
                <strong>{"Interface"}</strong>
                {" ____"}
              </p>
              {"\n"}
              <p>
                <strong>{"Integrity"}</strong>
                {" ____ / ____  "}
                <strong>{"Bandwidth"}</strong>
                {" ____ / ____  "}
                <strong>{"Mode and host"}</strong>
                {" ______________________"}
              </p>
              {"\n"}
              <p>
                <strong>{"Skills and programs"}</strong>
                {" __________________________  "}
                <strong>{"Backup"}</strong>
                {" ___________________________"}
              </p>
              {"\n"}
              <p>
                <strong>{"Zone and Trace"}</strong>
                {" ________________  "}
                <strong>{"Footholds"}</strong>
                {" __________________  "}
                <strong>{"Control until"}</strong>
                {" ______"}
              </p>
              {"\n"}
              <p>
                <strong>{"From level 7."}</strong>
                {
                  " Apply your level damage bonus to one qualifying hit. At levels 9, 13, 17 and 20 use the new features on your chosen path. Open "
                }
                <a href={"#ranks"}>{"Levels and recovery"}</a>
                {" for the full advancement table."}
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#mission-end"}>{"← Resolving Halo Nine"}</a>
              <a className={"next"} href={"#references"}>
                {"Design references →"}
              </a>
            </nav>
          </article>
          {"\n"}
          <article className={"article"} data-chapter={"references"} hidden>
            <p className={"eyebrow"}>{"REFERENCES"}</p>
            <h1 id={"references"} tabIndex={-1}>
              {"Design references"}
            </h1>
            <div className={"prose"}>
              <p>
                {
                  "This playtest uses original classes, powers, equipment values and encounter rules for Astari Gemini. The references below informed specific design decisions. The book contains the procedures needed to run the included mission."
                }
              </p>
              {"\n"}
              <p>
                <strong>
                  {"Chaosium · Basic Roleplaying Universal Game Engine."}
                </strong>
                {
                  " The percentile checks and skill-forward character sheets provided the starting point for Gemini’s d100 resolution. Gemini uses its own three fixed success thresholds and damage numbers. "
                }
                <a
                  href={
                    "https://www.chaosium.com/content/orclicense/BasicRoleplaying-ORC-Content-Document.pdf"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Basic Roleplaying ORC Content Document"}
                </a>
                {" · "}
                <a
                  href={
                    "https://www.chaosium.com/blogdownload-your-free-copy-of-the-basic-roleplaying-universal-game-engine-quickstart/"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Quickstart"}
                </a>
              </p>
              {"\n"}
              <p>
                <strong>
                  {"Wizards of the Coast · D&D Beyond Basic Rules."}
                </strong>
                {
                  " Character creation, classes and advancement informed the class-and-subclass structure, backgrounds and starter mission. "
                }
                <a
                  href={
                    "https://www.dndbeyond.com/sources/dnd/br-2024/creating-a-character"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Creating a Character"}
                </a>
                {" · "}
                <a
                  href={
                    "https://www.dndbeyond.com/sources/dnd/br-2024/character-classes"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Character Classes"}
                </a>
              </p>
              {"\n"}
              <p>
                <strong>
                  {
                    "Posthuman Studios · Eclipse Phase Second Edition Quick-Start Rules."
                  }
                </strong>
                {
                  " The mesh and helper AIs informed the use of device routes and opposed intrusion. Gemini gives AI players their own turns, classes, resources and objectives. "
                }
                <a
                  href={
                    "https://eclipsephase.com/wp-content/uploads/2024/02/PS10001_EclipsePhaseSecondEdition_QuickStartRulesAcrimony_Nov2023.pdf#page=11"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Quick-Start Rules, Using the Mesh"}
                </a>
              </p>
              {"\n"}
              <p>
                <strong>{"Massif Press · Lancer Core Book."}</strong>
                {
                  " Its treatment of pilots, hardware and tactical tech actions informed Gemini’s vehicle roles and electronic options in combat. "
                }
                <a
                  href={"https://massif-press.itch.io/corebook-pdf-free"}
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Lancer Core Book free player edition"}
                </a>
              </p>
              {"\n"}
              <p>
                <strong>{"Evil Hat Productions · Fate Core."}</strong>
                {
                  " The idea that a character can change a scene for an ally informed Aid, sensor guidance and morale support. "
                }
                <a
                  href={
                    "https://fate-srd.com/fate-core/four-actions#create-an-advantage"
                  }
                  target={"_blank"}
                  rel={"noopener noreferrer"}
                >
                  {"Four Actions, Create an Advantage"}
                </a>
              </p>
              {"\n"}
              <h2>{"Playtest notes"}</h2>
              {"\n"}
              <p>
                {
                  "Start by tracking four things over a mission: how often AI players have a useful Operation, how long Seize takes to matter, how fast Focus and Bandwidth run out, and whether every class can contribute outside combat. Record which abilities were actually used and what their players wanted to do when they ran out of resources."
                }
              </p>
            </div>
            <nav className={"article-footer"} aria-label={"Adjacent chapters"}>
              <a href={"#quickref"}>{"← Quick reference and records"}</a>
            </nav>
          </article>
        </div>
        {"\n      "}
      </div>
      {"\n    "}
    </section>
  );
}
