'use strict'

const { randomUUID } = require('crypto')

function seedDatabase(db) {
  const now = Math.floor(Date.now() / 1000)

  const insertNode = db.prepare(`INSERT INTO nodes (id, parent_id, title, node_type, position, status, metadata, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`)
  const insertContent = db.prepare(`INSERT INTO node_content (id, node_id, content, version, created_at) VALUES (?, ?, ?, 1, ?)`)
  const insertEpisode = db.prepare(`INSERT INTO episodes (id, season, episode_number, title, na_tradition, dual_meaning, arc_summary, thematic_core, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
  const insertCharacter = db.prepare(`INSERT INTO characters (id, name, role, status_at_open, arc_season_1, arc_season_2, arc_season_3, what_they_carry, end_state, position, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`)
  const insertDecision = db.prepare(`INSERT INTO decisions (id, tier, title, question, why_first, blocks, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, 'open', ?, ?)`)
  const insertQuestion = db.prepare(`INSERT INTO questions (id, question, urgency, status, context, created_at, updated_at) VALUES (?, ?, ?, 'open', ?, ?, ?)`)

  function node(parent_id, title, node_type, position, status, content, metadata) {
    const id = randomUUID()
    insertNode.run(id, parent_id, title, node_type, position, status || 'developing', JSON.stringify(metadata || {}), now, now)
    if (content) insertContent.run(randomUUID(), id, content, now)
    return id
  }

  // PART 1: THE SERIES
  const p1 = node(null, 'Part One: The Series', 'part', 1, 'developing', '', {})
  node(p1, 'Logline', 'section', 1, 'locked', `When a deliberately contaminated heroin supply turns Narcan into an activation mechanism for a transformative virus, a newly sober paramedic in a rust belt city becomes the unknowing architect of an outbreak that forces America to confront the question it has been avoiding for decades: did we ever actually want to save these people?`)
  node(p1, 'Format', 'section', 2, 'locked', `**Type:** Limited Series — Hard Stop\n**Structure:** 3 Seasons / 8 Episodes Per Season / 24 Episodes Total\n**Episode Runtime:** 52-58 minutes\n**Platform Target:** Premium streaming (HBO/Netflix/Apple TV+)\n**Tone:** Flanagan register — human, systemic, emotionally resolving without literal resolution.`)
  node(p1, 'The Premise', 'section', 3, 'locked', `A paramedic named Megan Chase has been sober for nine months. She administers Narcan to her sponsor, Diane, in a parking lot. Megan saves her life. She has also infected her.\n\nThe heroin Diane used was contaminated — not accidentally. It was engineered. The contamination itself is inert until Narcan interacts with it, activating a dormant retroviral payload that begins rewriting the host's neurological and behavioral architecture. The virus does not kill. It transforms.\n\nMegan does not know any of this. She is the architect of the outbreak. She is also the only person who can see it clearly. And someone has been waiting for her to find it.`)
  node(p1, 'The Central Question', 'section', 4, 'locked', `**Did we ever actually want to save these people?**\n\nThe series does not answer this with a speech. It answers it with what the country does when it can no longer look away. The answer is different for different characters. The tragedy is that some of those answers are yes.`)
  node(p1, 'The Three Season Arguments', 'section', 5, 'locked', `**Season 1 — DIAGNOSIS:** "What is already wrong."\nThe outbreak begins and spreads through the systems built to prevent it. Nobody understands what is happening. The horror operates through misreading. The institutions function exactly as designed, which is the problem.\nSeason 1 answers: This is what was already here.\n\n**Season 2 — CONFRONTATION:** "What happens when it can no longer be ignored."\nThe outbreak goes national. The infected are no longer only the people society had already written off. Caroline's role becomes known. Megan's expertise makes her both essential and hunted.\nSeason 2 answers: This is what we do when we can no longer look away.\n\n**Season 3 — CONSEQUENCE:** "What we build in the aftermath and whether it's any different."\nThe outbreak resolves — not triumphantly. What gets built in its wake? Who gets blamed? What gets funded and what gets cut?\nSeason 3 answers: This is who we decided to be.`)
  node(p1, "Show's DNA Statement", 'section', 6, 'needed', `*This document needs to be created. A single paragraph capturing what the show fundamentally IS at the level of instinct — not what it argues, what it is. See Writing Guide for guidance.*`)
  node(p1, 'Series Thesis Statement', 'section', 7, 'needed', `*This document needs to be created. One page. The argument the show is making stated as directly as possible, as if explaining it to a skeptic. Not the logline — the actual belief. See Writing Guide.*`)
  node(p1, 'Emotional Promise', 'section', 8, 'needed', `*This document needs to be created. What is the show promising its audience in Episode 1 and delivering in Episode 24? Not plot — emotional experience. A single paragraph.*`)
  node(p1, 'What This Show Is Not', 'section', 9, 'needed', `*This document needs to be created. Definitive list:\n- Not a procedural about stopping the outbreak\n- Not a redemption narrative where recovery saves everyone\n- Not a villain origin story where Caroline is the primary subject\n- Not a zombie narrative or body horror franchise\n- Not a policy documentary in dramatic form\n- Not a show that mistakes suffering for storytelling\n- Not a show that lets systems off the hook through individual focus\n- Not a show that lets individuals off the hook through systemic focus\n- Not a show that mistakes bleakness for honesty*`)
  node(p1, 'The "Why Now" Document', 'section', 10, 'needed', `*This document needs to be created. Why does this show need to exist right now? What is happening in the culture, in public health policy, in the political treatment of addiction and harm reduction, that makes this the right moment?*`)
  node(p1, 'The "Why This Writer" Document', 'section', 11, 'needed', `*This document needs to be created. The writer is in recovery. This is not a research advantage — it is a creative authority that most writers in this genre do not have and cannot acquire. Document the specific authority to tell this story.*`)

  // PART 2: THE WORLD
  const p2 = node(null, 'Part Two: The World', 'part', 2, 'developing', '', {})
  const s21 = node(p2, 'Setting', 'section', 1, 'developing', '', {})
  node(s21, 'Season 1 — The Rust Belt City', 'subsection', 1, 'locked', `**Model:** Huntington, WV or fictional equivalent. The overdose capital. Harm reduction infrastructure is visible and permanent because the alternative was documented mass death.\n\n**What This Setting Does Thematically:** The virus does not go where addiction is worst. It goes where the help is. Narcan is the vector. The infrastructure of care is the superhighway.\n\n**Key Locations:**\n- The Station — Megan and Ray's EMS base. Fluorescent, functional, exhausted.\n- The Church Basement — NA meeting space. Folding chairs, burnt coffee, banner: IT WORKS IF YOU WORK IT.\n- Diane's House — A recovered house. She has been here long enough to have plants doing well.\n- The Parking Lot — Where Megan finds Diane. Where the outbreak begins. Return to this location in every season finale.\n- The Harm Reduction Van — Mobile, always in a different location. Everyone is welcome. Everyone is exposed.\n- Jordan's Apartment — A room trying to be a room. The inventory pages accumulate.`)
  node(s21, 'Season 2 — The Nation', 'subsection', 2, 'locked', `The outbreak has reached a scale the city can no longer contain. The story goes national through specific humans in specific places making specific decisions.\n\n**Thematic Shift:** In Season 1 the question is what is happening. In Season 2 the question is who gets saved.\n\n**New Locations:** Federal Task Force Offices (Atlanta, Washington). Quarantine Facilities — converted from existing infrastructure, the show is specific about which infrastructure. National Media Landscape — not as setting but as pressure.`)
  node(s21, 'Season 3 — The Reckoning', 'subsection', 3, 'locked', `The virus is either ending or being ended. The distinction matters enormously. Season 3 disperses geographically — short returns to the rust belt city, movement through policy corridors, one episode set almost entirely in a recovery meeting that has continued meeting throughout the entire outbreak. The world has changed around that room. The folding chairs are the same.`)
  node(s21, 'The City — Full Build', 'subsection', 4, 'needed', `*This document needs to be created. Full city document: its history, its map (spatial relationships between key locations), its seasonal setting, and its sound. Five specific images that could become establishing shots:\n1. A building that used to be something and is now something else\n2. A harm reduction location — what it looks like on the outside\n3. A residential street — what is on it, what is missing\n4. The hospital from the outside at night\n5. One image of natural beauty — because even these places have it*`)

  const s22 = node(p2, 'The Virus', 'section', 2, 'developing', '', {})
  node(s22, 'Origin and Design', 'subsection', 1, 'locked', `The contaminated supply did not originate from a cartel making a mistake. The contamination is deliberate, precise, and designed by someone with specific knowledge of Narcan's pharmacological mechanism.\n\nThis means:\n- You can only be infected if you use the contaminated supply\n- You can only be activated if you are subsequently revived with Narcan\n- Dying of an overdose from contaminated heroin produces no transmission\n- Only the saved become the threat\n\nThis is Caroline Marsh's argument made biological. She did not make this argument in a paper. She made it in a lab.`)
  node(s22, 'The 72-Hour Window', 'subsection', 2, 'locked', `The sole opportunity for reversal exists within 72 hours of Narcan activation.\n\nThis window is:\n- The show's central dramatic pressure point\n- A deliberate parallel to 72-hour psychiatric holds\n- A deliberate parallel to the 3-day treatment program intake window\n- Unknown to any character until approximately Episode 5\n\nAfter 72 hours the retroviral rewriting passes a threshold of irreversibility. This does not mean the infected person is gone. It means they cannot be returned to who they were.\n\n**The window varies by individual.** Some hosts have a narrower window. The variation is never predictable and only knowable in retrospect. This is the show's answer to whether medicine could have saved everyone if faster: maybe. Not definitely. The uncertainty is the point.`)
  node(s22, 'Phase Progression', 'subsection', 3, 'locked', `**Phase 0 — Pre-Activation (Inert):** Host has used contaminated supply but not been revived. Payload dormant. No markers. Indistinguishable from anyone who has used heroin.\n\n**Phase 1 — Activation (Hours 0-24):** Standard post-overdose presentation. Pupil anomaly appears. Elevated body temperature 1-2 degrees above baseline. Subtle increase in social orientation — the host becomes almost imperceptibly warmer. What the host experiences: nothing they can name. A feeling of something settling into place.\n\n**Phase 2 — Integration (Hours 24-72, The Window):** Retroviral rewrite underway but incomplete. Only phase during which reversal is possible. Host appears motivated, clear-eyed, committed to recovery. They attend meetings. They work steps. What the host experiences: an emerging conviction that the most important thing they can do is be near people who are struggling. This does not feel alien. It feels like the program working.\n\n**Phase 3 — Completion (Hour 72+):** Rewrite complete. Infected person retains memories, voice, love for specific people. Behavioral architecture permanently reorganized around proximity to the Narcan delivery network. Not violent. Not without language. Not unrecognizable.\n\n**Full Transition:** What they become — someone whose most pressing need is to be near people in crisis who are likely to receive Narcan. They do this not through malice but through something that looks indistinguishable from the behavior of someone who loves the people they are losing.`)
  node(s22, 'Physical Markers', 'subsection', 4, 'locked', `**Primary Marker — Pupil Response Anomaly**\n\nThe pupils do not respond to light correctly. Not dramatically. The wrongness is subtle enough that a family member across a kitchen table would never see it.\n\nWhat it looks like precisely: dilation response delayed by approximately half a second beyond normal range, or fractionally too wide relative to the light stimulus, or — most distinctively — pupils oscillate in a pattern with no correspondence to external light changes. Not a tremor. A rhythm. As if responding to an internal light source no one else can see.\n\nWhat it requires: close proximity, direct eye contact, and either medical training in pupil response assessment or the specific experience of administering Narcan and watching what eyes do after revival. A paramedic who has done this hundreds of times develops a baseline. The anomaly registers as a deviation from that baseline. It does not register as horror. It registers as wrong.\n\nWho can see it: Megan (by Episode 5, through trained observation). Ray (taught by Megan in Season 2). Caroline Marsh (knew from the beginning). Nobody else with consistency.\n\nRewatch architecture: Jordan's first scene — Megan looks at him the way she looks at everyone in early recovery. Her gaze settles on his face for a moment that reads as care. On rewatch the audience understands she is looking at his eyes and registering something she does not have language for yet. The camera holds this one beat longer than a casual glance. First watch reads it as connection. Second watch reads it as the first missed diagnosis.\n\n**Secondary Marker — Late-Stage Vascular Discoloration**\n\nPhase 3 only. Faint blue-gray discoloration along veins of the forearm at injection sites. Does not look like bruising. Looks like track marks.\n\nWhat it gets misread as: evidence of recent injection drug use. Proof of relapse. The virus in its late stage generates physical evidence of the thing everyone already believed was happening. The misread is not stupid. It is reasonable.\n\nWhy this marker is devastating narratively: it appears in Phase 3 only — in the last 24 hours before the window closes. By the time the discoloration is visible, intervention is nearly impossible. The marker most visible and most likely to be noticed arrives too late to matter. The observable evidence and the actionable window are almost perfectly misaligned. This is not coincidental. This is the virus working the way the system works.\n\n**The Complete Marker System — Final:** Two markers. No additional markers needed. Together they form the show's thesis in physical form: the truth was visible to those trained to see it and willing to get close. The evidence available to everyone was engineered to confirm the prejudice that was already there.`)
  node(s22, 'Transmission Architecture', 'subsection', 5, 'locked', `Proximity to infected person: No transmission risk.\nSharing needles with infected person: No transmission risk.\nUsing contaminated supply with no Narcan: No transmission (dormant).\nUsing contaminated supply plus Narcan revival: ACTIVATED.\nBeing revived by Narcan after uncontaminated use: No transmission.\n\nThe contaminated supply is the only vector. The Narcan is the only activation mechanism. Eliminating one or the other ends the outbreak. Both options have consequences the show refuses to make easy.`)
  node(s22, 'The Cure', 'subsection', 6, 'needed', `*This document needs to be created. Does a cure exist within the narrative? If yes: who has it, who developed it, when does it become available, what is the triage logic? What does administering it look like? How does it become a political object in Season 2? What is the triage logic — who gets the cure when supply is limited?*`)
  node(s22, 'Contaminated Supply Chain', 'subsection', 7, 'needed', `*This document needs to be created. How was the supply contaminated? At what point in the distribution chain? How widespread — one batch, multiple batches, ongoing? Who was the first person to use contaminated supply? Did Caroline distribute it herself or use existing networks?*`)
  node(s22, 'Virus Rules Document', 'subsection', 8, 'needed', `*This document needs to be created as hard rules:\n- The virus DOES: [list]\n- The virus DOES NOT: [list]\n- The virus ALWAYS: [list]\n- The virus NEVER: [list]\nThis document exists to prevent drift across 24 episodes written over multiple seasons.*`)
  node(s22, 'The Infected as Characters', 'subsection', 9, 'needed', `*MOST URGENT MISSING DOCUMENT. What is it like to be infected? What does the infected person experience? What do they feel, want, remember? Are they afraid? If the answer is nothing — if the infected are simply bodies the virus uses — the show has accidentally made Caroline's argument for her. This decision must be made before the pilot is written.*`)

  const s23 = node(p2, 'Institutions', 'section', 3, 'needed', `*Each institution needs its own full document. Priority order:\n1. The EMS Station — physical description, shift culture, administrative pressures, what happens when post-revival deaths start clustering\n2. The NA Home Group — which tradition, what the room looks like, who the regulars are\n3. The Harm Reduction Site — funding, services, relationship with law enforcement\n4. The Hospital — the ER Megan transports to, staff she has relationships with\n5. The CDC/Federal Response — what a CDC consultant actually does, Caroline's official mandate vs. what she is actually doing*`)
  node(p2, 'Economy', 'section', 4, 'needed', `*This document needs to be created. The financial logic of who gets saved and who does not. The economics of harm reduction funding. Class geography of the outbreak. Who pays for the cure and what that reveals about the answer to the central question.*`)
  node(p2, 'History', 'section', 5, 'needed', `*This document needs to be created.\n- The opioid crisis: what happened before the pilot\n- Caroline's 2019 paper: what it argued, its reception, how it positioned her\n- Policy failures as infrastructure\n- The city's specific history with overdose and response*`)
  node(p2, 'Media and Public Narrative', 'section', 6, 'needed', `*This document needs to be created. How is the outbreak being reported? What language is being used for the infected? Who controls the story in each season? What happens to the public narrative when the infected stop being only addicts?*`)

  // PART 3: THE CHARACTERS
  const p3 = node(null, 'Part Three: The Characters', 'part', 3, 'developing', '', {})
  node(p3, 'Character Relationship Map', 'section', 1, 'needed', `*This document needs to be created. Three relationship maps:\n1. The Recovery Family — Diane/Megan/Jordan as surrogate family, what each gives the others, how the family is destroyed and what survives\n2. Megan/Caroline — every interaction documented, what was said vs. what was actually happening\n3. Megan/Ray — baseline through withdrawal through return*`)
  node(p3, 'The Guilt Architecture', 'section', 2, 'needed', `*This document needs to be created. Who carries guilt, for what, how it functions differently for each character. Megan's guilt is the engine but it is not the only guilt. What does Ray feel guilty about? The harm reduction worker? The sponsor who did not notice Diane slipping? The guilt map across all characters across three seasons.*`)
  node(p3, 'The Complicity Spectrum', 'section', 3, 'needed', `*This document needs to be created. Every character and institution placed on a spectrum from Caroline (deliberate architect) to the most unknowing bystander. The interesting moral territory is everyone who is not Caroline. Where does Ray sit? The hospital administrator? The federal official? The NA meeting that did not look closely enough at Jordan?*`)
  node(p3, 'Character Voice Distinctions', 'section', 4, 'needed', `*This document needs to be created. How each character talks — not accent, but relationship to language.\n- Does Megan finish sentences?\n- Does Ray use humor as distance?\n- Does Caroline's language become more precise and clinical when she is lying?\n- Is Jordan's voice changing as the transition progresses?\n- What does the harm reduction worker sound like when they are burning out vs. when they believe in the work?*`)
  node(p3, 'Missing Characters — Needed', 'section', 5, 'needed', `*Characters that need to be created and documented:\n- Megan's sponsor (Diane sponsors Megan; who sponsors Diane?)\n- A law enforcement character — not a hero cop, someone whose institutional role creates friction\n- A hospital administrator or physician whose triage decisions externalize the central question\n- A journalist or public health communicator who shapes public understanding\n- A family member of one of the infected who reads all signs wrong\n- A federal antagonist (Season 2) — someone in the response apparatus whose agenda conflicts with actually stopping the outbreak\n- A Season 3 institutional character building the post-outbreak infrastructure*`)

  // PART 4: RECOVERY
  const p4 = node(null, 'Part Four: Recovery', 'part', 4, 'developing', '', {})
  node(p4, 'NA Culture and Authenticity', 'section', 1, 'locked', `The writer is in recovery. Their instincts about recovery authenticity are authoritative. When they correct something about the program, meetings, or addiction psychology — they are right.\n\nThis show is NA, not AA. The differences are real and matter. NA-specific language, meeting structures, and traditions must be accurately represented throughout.\n\nAuthenticity authority: the writer's recovery is the primary source. When gut says a recovery scene is wrong, it is wrong. Even if dramatically convenient. The NA language is not color — it is the structure through which Megan understands everything that is happening to her.`)
  node(p4, 'The Sponsorship Chain', 'section', 2, 'needed', `*FLAGGED INCONSISTENCY — must be resolved before pilot is written.*\n\nDiane has 19 years and sponsors Megan (9 months). Who sponsors Jordan? If Megan is Jordan's sponsor at 9 months of sobriety that is either a program irregularity that means something dramatically or an error that needs correcting.\n\n*Decision needed: formal or informal — is the sponsorship chain formal NA sponsorship or something more fluid? What does Megan call Diane in conversation? What does Jordan call Megan? Is the irregularity of Megan sponsoring Jordan at 9 months addressed in the narrative?*`)
  node(p4, 'Recovery Community Three-Season Arc', 'section', 3, 'needed', `*This document needs to be created.\n- Season 1: the recovery community before and during the outbreak's early spread — its rhythms, language, specific culture\n- Season 2: what happens when it becomes publicly known as a vector — external pressure, internal fracturing, who leaves, who stays\n- Season 3: the aftermath — who came back, what changed, what the rooms sound like after everything*`)
  node(p4, 'NA Accuracy Reference', 'section', 4, 'needed', `*This document needs to be created. Meeting formats (open/closed/speaker/step study). Specific NA language — approved usage and authenticity flags. Step work in detail — especially Step 4 inventory process. Sponsor relationship protocols and their informal reality. Key tag ceremonies. What nine months vs. six weeks vs. nineteen years actually looks and feels like from the inside.*`)
  node(p4, 'The Cruel Irony Engine', 'section', 5, 'locked', `How the virus weaponizes recovery behavior:\n\n- Jordan works the program earnestly while already infected. Attends meetings. Works steps. The social orientation the virus creates is indistinguishable from genuine recovery commitment.\n- Diane's deterioration is read as relapse aftermath — the shame, the loss of time, the process of starting over. She attends meetings. She says the right things. She is warmer than she was, which people read as gratitude.\n- The moment recovery behavior and transition behavior become indistinguishable is the show's central dramatic engine.\n- The six-week key tag scene: Jordan receives his key tag. The harm reduction worker says "It works if you work it." Jordan is working it. The window closed six weeks ago. First watch: encouragement. Second watch: the cruelest sentence in the series.`)

  // PART 5: THEMES
  const p5 = node(null, 'Part Five: Themes', 'part', 5, 'developing', '', {})
  node(p5, 'Core Thematic Question', 'section', 1, 'locked', `**Did we ever actually want to save these people?**\n\nThe series does not answer this with a speech. It answers it with what the country does when it can no longer look away. The final answer arrives in Season 3 — not in what was said during the crisis but in what was built after it.`)
  node(p5, 'Thematic Territory Distribution by Season', 'section', 2, 'locked', `**Season 1 carries:**\n- Harm reduction as vector\n- Paramedics as state actors managing surplus populations\n- Intergenerational trauma as infrastructure\n- The misreading engine as primary dramatic mechanism\n\n**Season 2 carries:**\n- Class-based triage ethics during crisis\n- Gender and disposability in addiction\n- The economics of pharmaceutical redemption narratives\n- Medicalization of addiction as political control\n\n**Season 3 carries:**\n- Religious and community institutional complicity\n- What reconstruction looks like and who controls it\n- The recovery community before and after — same question, different answer\n- Whether the systems that failed were ever designed to succeed`)
  node(p5, 'The Misreading Engine', 'section', 3, 'needed', `*HIGH PRIORITY — needs to be created before pilot is written.*\n\nConsolidated map of what gets misread, by whom, at what point, and what the correct reading was. Format for each entry:\n- The misread: what is being seen incorrectly\n- The reader: who is doing the misreading\n- The mechanism: why this particular reader misreads this particular thing\n- The cost: what the misread causes or enables\n- The correction: when and how the correct reading arrives, if it does\n- The corrector: who finally reads it right and what it costs them\n\nKnown misreads to document:\n- Jordan's Phase 1/2 behavior read as addiction behavior\n- Diane's transition read as relapse aftermath\n- The vascular discoloration read as track marks\n- Caroline read as trusted ally\n- Every early Narcan call Megan makes read as competent care*`)
  node(p5, "The Show's Relationship to Hope", 'section', 4, 'needed', `*This document needs to be created. The show is hard. Is there hope? If yes, what kind and where does it live specifically? If not, what is the show offering instead? This is a critical tonal document that affects every episode. The answer should be uncomfortable — not bleak, not optimistic. Honest.*`)
  node(p5, 'What Redemption Means in This Show', 'section', 5, 'needed', `*This document needs to be created. Not redemption as Hollywood ending. What does it mean in Revival for someone to have faced what they did and continue? Is it available to Caroline? The answer to that question needs to be decided before Season 3 is written.*`)
  node(p5, 'The Complicity Spectrum', 'section', 6, 'needed', `*This document needs to be created. Every character and institution placed on a spectrum from Caroline at one end to the most unknowing bystander at the other. The show lives in the middle. The point is that almost no one is at either extreme.*`)

  // PART 6: CRAFT PRINCIPLES
  const p6 = node(null, 'Part Six: Craft Principles', 'part', 6, 'developing', '', {})
  const s61 = node(p6, 'The Flanagan Principles', 'section', 1, 'developing', '', {})
  node(s61, 'The Core Method', 'subsection', 1, 'locked', `Horror as consequence of character, not external force.\n\nThe haunting principle: the virus is not the horror. The virus is the externalization of what was already present — the indifference, the misreading, the systems that managed rather than saved. The horror was already there. The virus just made it visible.\n\nIn every Flanagan show the horror is not the haunting — the haunting is the externalization of what the characters are already carrying. The Bent-Neck Lady is Eleanor's death. The ghosts in Bly Manor are what love does when it cannot let go. For Revival: the virus is Caroline Marsh's argument made biological.`)
  node(s61, 'Rewatch Architecture Principles', 'subsection', 2, 'locked', `**The Three Rules:**\n1. The plant must function on first watch as something else entirely. Jordan's pupils are wrong in the pilot. On first watch this reads as addiction behavior. If it reads as mysterious or conspicuous it is not a plant — it is a tease.\n2. The reframe must be devastating, not just clever. The rewatch layer should always make the first-watch experience retroactively more painful, not retroactively more interesting.\n3. Every major rewatch moment should be logged. Not discovered. Designed.\n\n**Three Questions Every Episode Must Answer:**\n1. What does this episode add to the dread accumulation that cannot be removed?\n2. What rewatch plant is being laid and what will it become?\n3. Which emotional obligation is being served and which character moved closer to their emotional truth?\n\nIf an episode cannot answer all three it is not ready to write.`)
  node(s61, 'The Monster Is Never Wrong', 'subsection', 3, 'locked', `Caroline's argument — that harm reduction was always theater, that the system was designed to manage discomfort not save lives — is not entirely wrong. That is what makes her monstrous. She took a true observation and drew from it a conclusion that only a certain kind of person draws.\n\nEvery writer needs to be able to argue Caroline's position from the inside before writing her in a scene. If she ever feels simply evil the show has failed the Flanagan standard.\n\nFlanagan's antagonists are never simply wrong. They have internal logic. They believe something. The horror is often that their belief is a distorted version of something true.`)
  node(s61, 'The Flanagan Family Structure', 'subsection', 4, 'locked', `Flanagan always builds a surrogate family structure and tests it against impossible pressure. The family does not survive intact — but what survives is the love that constituted it.\n\nFor Revival: Diane / Megan / Jordan as surrogate recovery family. The sponsor relationship as family. The program as the structure that both enables and fails them.\n\nEvery time the show is tempted to go wide — institutional, political, epidemiological — it should check whether it has recently gone intimate. The national scale of Season 2 only works if the audience is still feeling the intimacy of that three-person recovery family.`)
  node(s61, 'The Flanagan Negative Principles', 'subsection', 5, 'needed', `*This document needs to be created. Full list of what Flanagan never does and what Revival therefore never does. Must be specific and arguable — not "never be cheap" but the specific prohibited action and why.\n\nKnown entries:\n- Never use horror imagery to comment on what could be shown directly\n- Never let the plot outrun the grief\n- Never punish characters for being human\n- Never mistake bleakness for honesty\n- Never let the virus become a zombie metaphor\n- Never let the virus become a superpower or gift\n- Never let the virus become a punishment narrative\n- Never let Caroline be simply evil — her argument must be heard even as she is condemned*`)

  const s62 = node(p6, 'Working Documents', 'section', 2, 'developing', '', {})

  // REWATCH LEDGER — pre-populated with known entries (Option B)
  node(s62, 'Rewatch Ledger', 'subsection', 1, 'developing', `# THE REWATCH LEDGER
Running list of every scene designed to mean something different the second time.

**Entry Format:**
- Episode / Scene / Approximate position
- First watch reading: what the audience understands
- Second watch reading: what the audience now understands
- Information that changes the reading (and when audience receives it)
- Whether the character in the scene knows the truth
- Cinematic element carrying the deception

---

## JORDAN ENTRIES

**Entry J-001**
Episode: S1E1 (Pilot) — Scene 2, Meeting Room
First watch: Megan looks at Jordan with the attentiveness of a sponsor checking in. A moment of care and connection.
Second watch: She is looking at his eyes. The pupils are already wrong. She does not yet have language for what she is seeing. The camera holds one beat longer than a casual glance.
Information that changes it: The pupil anomaly as a marker of infection, revealed gradually across Episodes 3-5.
Character knowledge: Jordan does not know. Megan registers something without naming it.
Cinematic element: Camera hold duration. One beat past comfortable.

**Entry J-002**
Episode: S1E4 — The Key Tag Scene
First watch: Standard recovery encouragement. A young man doing well, receiving recognition for six weeks of clean time. "It works if you work it." The program working as designed.
Second watch: Jordan has been in Phase 2 for six weeks at this moment. The 72-hour window closed forty days ago. The harm reduction worker is celebrating a clean-time milestone for a person who was activated before that clean time began.
Information that changes it: The 72-hour window and its retroactive application to Jordan.
Character knowledge: Nobody in the frame knows.
Cinematic element: The camera finds Jordan's face after the harm reduction worker looks away. He is looking at the key tag. His pupils do the thing.

**Entry J-003**
Episode: S1E5 — Jordan Reads His Inventory
First watch: A vulnerable moment of step work. A sponsee trusting his sponsor with something he has written.
Second watch: Megan is looking at his pupils across the table. She is beginning to know what she is seeing. She makes the choice to let the inventory scene be the inventory scene — to give him this moment. This is either the right choice or a devastating one. The show holds both.
Information that changes it: Megan's growing recognition of the pupil marker.
Character knowledge: Jordan does not know. Megan is beginning to.
Cinematic element: Her eyeline. Where she is actually looking vs. where she appears to be looking.

**Entry J-004**
Episode: S1E7 — Jordan's Full Inventory
First watch: The recovery work deepening. The most intimate scene of Jordan's arc. He has finished the inventory.
Second watch: This is the last record of who Jordan fully was. The document of a person who was trying. Whether anything in it is still fully him is a question the show will never answer directly.
Information that changes it: The full understanding of what Phase 3 means and when Jordan crossed into it.
Character knowledge: Jordan does not know what he is. He believes this is who he is becoming.
Cinematic element: The pages themselves — visible but never read by the camera.

---

## CAROLINE ENTRIES

**Entry C-001**
Episode: S1E2 — Caroline's First Scene
First watch: A competent federal ally asking reasonable questions. She listens, takes notes, validates Megan's concern. She is exactly what the situation needs.
Second watch: She is mapping the exposure network. Every question she asks is a question she already knows the answer to. She needs Megan's specific observational angle — the paramedic's proximity — to confirm what her model predicts.
Information that changes it: The reveal at end of Season 1 / early Season 2.
Character knowledge: Caroline knows everything. Megan knows nothing.
Cinematic element: The notebook. What page she writes on. The writing above the new entries.

**Entry C-002**
Episode: S1E4 — Caroline Returns, More Specific Questions
First watch: Diligent follow-up from a thorough investigator. She needs more information to build her picture.
Second watch: She is verifying that her exposure network map is accurate. Megan's information confirms her own data. She is checking her work.
Information that changes it: The reveal.
Character knowledge: Full asymmetry. Caroline knows. Megan trusts.
Cinematic element: The precision of her questions — slightly more specific than the situation warrants.

**Entry C-003**
Episode: S1E7 — Caroline Alone in the Hotel Room
First watch: A dedicated professional working late. Slightly tired. Doing her job.
Second watch: She is reviewing the exposure network she has been building since before the outbreak was identified. The tiredness is the tiredness of someone managing a long operation and watching it proceed as designed.
Information that changes it: The reveal.
Character knowledge: Caroline alone. No performance required.
Cinematic element: The light she does not turn off for a long time.

**Entry C-004**
Episode: S1E8 — "You've Done Remarkable Work, Megan. I Mean That."
First watch: A deflection. A way to end a dangerous conversation without engaging it.
Second watch: She does mean it. She has been using Megan's observational gifts to complete her exposure map with precision she could not have achieved alone. The admiration is genuine and parasitic simultaneously.
Information that changes it: The reveal.
Character knowledge: Full asymmetry.
Cinematic element: The specific quality of Caroline's sincerity in this moment — it reads differently once you know what she has done with what Megan gave her.

---

## MEGAN ENTRIES

**Entry M-001**
Episode: S1E1 — The Parking Lot (Cold Open)
First watch: An act of care. A life saved. The relationship between Megan and Diane established through the mechanics of revival. Competent, immediate, correct by every measure.
Second watch: The moment of activation. The outbreak begins in this frame. What looks like rescue is the first domino. The extended camera hold on Diane breathing takes on weight it cannot have on first viewing.
Information that changes it: Understanding of the Narcan activation mechanism.
Character knowledge: Megan does not know. Nobody does.
Cinematic element: The hold. The specific duration of the hold.

**Entry M-002**
Episode: S1E3 — Megan Looks at Diane's Arms
First watch: A reflex. The paramedic's habit of assessment during a routine check-in.
Second watch: She is looking for the vascular discoloration. She sees something faint. She does not name it. She finishes her tea.
Information that changes it: Understanding of what the discoloration is and when it appears.
Character knowledge: Megan registers something she has no language for.
Cinematic element: The camera on Megan's face before going to the arms. Then the arms. Then back to her face.

---

## DIANE ENTRIES

**Entry D-001**
Episode: S1E3 — Diane at the Meeting, Speaking
First watch: The specific authority of nineteen years. Diane speaking as someone who has done this long enough to know what to say and when.
Second watch: She is in Phase 2. The social orientation the virus creates is directing her toward the meeting, toward the people in it, toward exactly the behavior that looks most like recovery. The warmth is real and it is also a symptom and the show holds both forever.
Information that changes it: Understanding of Phase 2 symptomatology.
Character knowledge: Diane does not know what she is. She experiences the warmth as genuine, which it is.
Cinematic element: The camera finding faces in the crowd. Jordan in the back row watching Diane with complete attention.

**Entry D-002**
Episode: S1E8 — Diane in Megan's Arms
First watch: Grief between a sponsor and a sponsee. Love in the face of damage.
Second watch: Diane is Phase 3. The warmth Megan feels is real and is also the Phase 2/3 social orientation — warmth the virus has amplified and redirected. Both are present. Neither cancels the other. The hug is exactly what it is and also something else and the show holds both forever.
Information that changes it: Full understanding of Phase 3 and what Diane is.
Character knowledge: Megan now understands. Diane does not.
Cinematic element: Megan's face in the hug. The expression there.

---

## SYSTEM ENTRIES

**Entry S-001**
Episode: S1E2 — The Harm Reduction Van
First watch: The infrastructure of care. People doing unglamorous necessary work.
Second watch: This is the highest-density exposure location in the series. The infected are drawn here. The people doing the most to help are in the most danger. The van that looks like salvation is the primary vector.
Information that changes it: Understanding of transmission and the infected's orientation toward Narcan carriers.
Character knowledge: No one on the van knows.
Cinematic element: Background faces. Who is there. Who keeps coming back.

---

## CAPSTONE ENTRY

**The Scene That Hits Hardest on Rewatch:**
The key tag scene (J-002). Jordan receives his six-week key tag. The harm reduction worker says "It works if you work it." Jordan nods. He has been working it. He has been in Phase 3 for forty days. He has done everything right. The program is not broken. The window is. The cruelty is structural, not personal, and the show refuses to let the audience or any character in the frame understand this until it is long past the point where understanding could have helped.

This is the scene the show is built around. Everything else exists to make this scene cost what it costs.

---

*This ledger is a living document. Every scene in the pilot must be audited for rewatch potential before the script is drafted. Add entries as scripts are written.*`)

  // DREAD ACCUMULATION MAP — pre-populated with framework
  node(s62, 'Dread Accumulation Map', 'subsection', 2, 'developing', `# THE DREAD ACCUMULATION MAP
Tracks how unease builds across the series — not through plot events but through the slow layering of wrongness.

**Entry Format Per Episode:**
- Baseline: where is the audience's dread level entering this episode?
- Primary dread mechanism: visual / behavioral / institutional / interpersonal
- What accumulates during the episode
- The thing nobody says out loud that everyone feels
- The moment dread crystallizes into something nameable (if it does)
- False release: a scene that seems to relieve tension but actually deepens it
- What the episode leaves unresolved — what sits in the gut overnight
- Dread trajectory: rises / plateaus / briefly releases

**The Wrongness Inventory:**
Running list of small details — behavioral, visual, sonic — that are wrong before anyone names them wrong.

---

## WRONGNESS INVENTORY (Known Entries)

- Jordan's pupils in Scene 1 of Episode 1
- The specific way Diane holds her coffee cup in Episode 3 (note: director must establish this; what does Phase 2 do to the small physical habits of someone who has been careful with her body for nineteen years?)
- Caroline's notebook — the page she writes on is not the first page
- The harm reduction van — who keeps coming back, who is newly drawn
- The warmth of infected individuals reading as recovery progress
- The quiet of Jordan's apartment — something in the ambient sound is slightly wrong before anyone knows why

---

## SEASON 1 — EPISODE BY EPISODE

**S1E1 — "First Things First"**
Baseline: Zero. The audience does not yet know to be afraid.
Primary mechanism: Behavioral. The routine miracle — Megan revives Diane with the specific efficiency of someone trained to do this. The competence itself is wrong in ways the audience cannot name.
Accumulates: The parking lot. The wrongness of Jordan's eyes. The sense that something has already happened before the episode began.
The thing nobody says: That the revival might not be an ending.
Crystallization: The pupils. Not named. Registered.
False release: None — the pilot withholds false releases deliberately.
Left unresolved: Why the eyes were wrong.
Dread trajectory: Flat line with one subcutaneous pulse.

**S1E2 — "Keep Coming Back"**
Baseline: Low. The audience has a feeling they cannot name.
Primary mechanism: Institutional. Caroline Marsh arrives. Help arrives. The arrival of help should relieve tension. It doesn't.
Accumulates: The names Megan gives. The questions Caroline asks. The sense that information is flowing in one direction.
The thing nobody says: That Caroline already knows.
Crystallization: The notebook. The page she writes on is not the first page.
False release: Caroline's warmth and competence — appears to relieve the isolation Megan has been feeling.
Left unresolved: What Caroline is doing with the names.
Dread trajectory: Rises slightly, false plateau.

**S1E3 — "How It Works"**
Baseline: Low-medium. The names have been given. Something is moving.
Primary mechanism: Interpersonal. The sponsor-sponsee dynamic between Megan and Jordan — the intimacy of that relationship as the primary site of both care and exposure.
Accumulates: Megan's wordless registry of wrongness during Diane's check-in. The arms. Something she sees and does not name.
The thing nobody says: That Diane is changing.
Crystallization: Megan's face when she looks at Diane's arms. Then the arms. Then her face.
False release: The tea. The ordinary comfort of the visit.
Left unresolved: What Megan saw. Whether she will look again.
Dread trajectory: Rises. First felt sense of the misreading engine.

**S1E4 — "One Day at a Time"**
Baseline: Medium. Something is accumulating.
Primary mechanism: The key tag scene. Joy weaponized.
Accumulates: Jordan's six-week key tag. "It works if you work it." The entire meeting scene reads as warmth and it is warmth and it is also something else.
The thing nobody says: That the window has been closed for forty days.
Crystallization: The camera on Jordan's face after the harm reduction worker looks away. He is looking at the key tag. His pupils do the thing.
False release: The key tag itself — a moment of earned recognition.
Left unresolved: What the camera saw that Jordan didn't.
Dread trajectory: Sharp rise disguised as warmth. The most dangerous kind.

**S1E5 — "Progress Not Perfection"**
Baseline: Medium-high. The audience has been absorbing wrongness for four episodes.
Primary mechanism: Recognition. Megan finds what she has been looking for.
Accumulates: The recognition scene. Seven names. The notebook. The word "Window" written without knowing what it means.
The thing nobody says: That it is too late for the people on the list.
Crystallization: The word Window. Written. The camera holds on it.
False release: The recognition itself — the audience feels relief when Megan names what she has been seeing. The relief is false because naming it changes nothing about what has already happened.
Left unresolved: What the window is. Whether it is still open for anyone.
Dread trajectory: Peaks into something nameable. The audience now knows they have been afraid of the right thing.

**S1E6 — "Let Go and Let God"**
Baseline: High. The recognition has landed.
Primary mechanism: Institutional. The list. Caroline. The 2019 paper. The architecture of what has been built coming into partial view.
Accumulates: The Pittsburgh cold open — another EMT, another revival, no pause at the pupils. The list at seven. Ray asked "Who else have you told?" and his face when she answers Caroline Marsh.
The thing nobody says: That Caroline already had these names.
Crystallization: Ray's face. He does not say what he is thinking.
False release: None. The episode deliberately withholds release.
Left unresolved: What Caroline is actually doing. What the 2019 paper was actually arguing.
Dread trajectory: Plateau at high. Sustained pressure.

**S1E7 — "First Things First (Reprise)"**
Baseline: High. The title reprises. The audience understands something has come back.
Primary mechanism: Retroactive. The flashback to Jordan's revival six weeks before the pilot.
Accumulates: The revival that activated Jordan. The EMT who did not pause at the pupils. The full weight of six weeks of transition running before the series even began.
The thing nobody says: That Jordan was gone before Megan met him.
Crystallization: The pilot's cold open echoed — the same framing, different knowledge. The audience is inside the realization before it is spoken.
False release: Jordan reading his inventory. A moment of genuine connection. It is also the last fully clear record of who he is.
Left unresolved: What Megan will do with what she knows. Whether Caroline will be confronted.
Dread trajectory: Drops briefly for the inventory scene. Returns immediately after. The false release is the show's most deliberate tonal manipulation in Season 1.

**S1E8 — "We Keep What We Have by Giving It Away"**
Baseline: Very high. Eight episodes of accumulation.
Primary mechanism: All four simultaneously. The reveal beginning. The parking lot revisited. Diane in Megan's arms.
Accumulates: The reveal's first shape. Caroline's face when Megan lays out the architecture. The parking lot — a third time, different knowledge. Diane's kitchen after Megan leaves.
The thing nobody says: Everything. The finale is the episode where what has not been said becomes the weight of everything.
Crystallization: Caroline: "You've done remarkable work, Megan. I mean that." Megan: "I know you do."
False release: None.
Left unresolved: Everything except Megan's understanding. Season 2 begins in the gap.
Dread trajectory: Converts to grief. The threshold crossing. Dread that has become something else.

---

## THRESHOLD CROSSINGS (Scenes Where Dread Converts to Horror)
1. S1E8 — Diane's kitchen after Megan leaves. The plants. The mug. The quiet.
2. S2 TBD — The moment the audience understands Jordan's full transition.
3. S2 TBD — The quarantine facility Megan walks through.
4. S3 TBD — To be identified as Season 3 scripts are developed.

---

## WHERE THE SHOW GOES QUIET
Silence is a weapon. The show goes quiet at the wrong moments — after the key tag scene, after Caroline's warmth, after the inventory. The quiet is where the dread lives between scenes.

---

*This map is a living document. Season 2 and Season 3 entries to be developed as scripts are drafted. Each entry should be added before the episode is written, not after.*`)

  // EMOTIONAL OBLIGATION LEDGER — pre-populated with known entries
  node(s62, 'Emotional Obligation Ledger', 'subsection', 3, 'developing', `# THE EMOTIONAL OBLIGATION LEDGER
Tracks what the show promises the audience emotionally and whether/how it pays those promises.

**Promise Tracking Format:**
- The contract: what the show promises (implicit or explicit)
- When established: which episode/scene
- How honored, subverted, or deliberately broken
- Whether the break is earned or a cheat

---

## MEGAN'S LEDGER

**Promise 1: Her guilt will be faced**
Established: S1E1 — the parking lot. She saves Diane. The guilt begins accumulating before she understands why.
What it owes: By the finale, Megan must face her guilt directly — not resolve it, face it. The difference is critical. Resolution would be dishonest. Facing it is the show's actual promise.
What resolution looks like without being false: She does not get absolution. She gets clarity. She understands what happened, what her role was, and what she chooses to do with that understanding. The choice made is the payment of this debt.
What she cannot escape: The knowledge that she was the mechanism. Her competence, her care, her nine months of trying to be good — these are what the virus used. She cannot escape this. The show does not let her.

**Promise 2: Her choice will be specific and earned**
Established: Across all three seasons — the show promises a character whose arc resolves not with a plot event but with a decision.
What it owes: The choice must be concrete. One specific decision. Not vague emotional completion. Something the audience can point to and say: she chose that.
What we do not yet know: What the choice actually is. This is Decision 2 in the Decisions Tracker — must be locked before pilot is written.

**Promise 3: Her recovery will be treated as real**
Established: S1E1 — nine months sober. The show treats this as significant.
What it owes: The recovery does not save her from the virus or the guilt or the loss. It gives her a language and a structure and a way of being in the world under impossible pressure. That is all it can do. That is what the show must honor.
What it cannot do: Use recovery as armor. Megan's sobriety is not protection. It is how she survives what cannot be protected against.

---

## DIANE'S LEDGER

**Promise 1: Her nineteen years will be honored**
Established: S1E1 — nineteen years sober. The show establishes this as a life, not just a fact.
What it owes: The show must show who Diane is — fully, specifically — before taking her. The plants doing well. The specific thing she said to Megan that Megan still hears. The sponsor she is, the person she built.
What it cannot do: Use her primarily as a plot device. She is not simply the first infected. She is the person who saved Megan's life and the person Megan will lose and the person the virus will use to demonstrate its argument. All three simultaneously.

**Promise 2: The parking lot will cost what it costs**
Established: S1E1, final scene. The act of care that starts everything.
What it owes: Megan's guilt about the parking lot must be paid in full by the finale. Not resolved. Paid. The audience made the same choice Megan did — they watched the revival and understood it as care. They are inside her guilt.

**Promise 3: There will be a moment of clarity before the window closes — OR the show will deliberately choose not to give one**
Established: Implicit — the audience will want to know if Diane ever understands what is happening to her.
What it owes: The show must decide and commit. If Diane has a moment of clarity: it must be staged so the audience and Megan feel its full weight. If Diane does not: the show must honor the horror of that absence.
What we do not yet know: Decision 5 in the Decisions Tracker.

---

## JORDAN'S LEDGER

**Promise 1: His work will have been real**
Established: S1E1 onward — Jordan working the program earnestly, writing his inventory, receiving his key tag.
What it owes: The show must answer — in action if not in dialogue — whether anything Jordan did was real. His Step 4. His commitment to recovery. His relationship with Megan. The show's answer (from the bible): yes, it was real. The virus does not remove the person. It redirects them. This answer must be present in how Jordan is written and performed from the first scene.

**Promise 2: The audience will be given time with who he was**
Established: Across Season 1 — the audience spends time with Jordan working the program.
What it owes: When the audience understands what he is, the cost must be proportional to the time spent with him. The show has been accumulating Jordan so that losing him costs what it costs.

**Promise 3: The question of whether his Step 4 is fully his will be asked**
Established: S1E7 — the inventory read aloud.
What it owes: The question must be present in the narrative. It does not have to be answered. The show has committed to not answering it directly. But it must be felt.

---

## RAY'S LEDGER

**Promise 1: The scene where he understands will happen**
Established: Referenced in the bible as one of the quietest and most devastating scenes in the series.
What it owes: Ray sitting with what he cannot fix. He does not try to fix it. This scene must exist and must earn its description.
What we do not yet know: Which episode, what specifically triggers it, what exactly is said.

**Promise 2: His withdrawal will cost something visible**
Established: Season 2 — Ray withdraws to protect his family.
What it owes: The cost of his withdrawal must be visible — to him, to Megan, to the people who needed him. His return must be earned, not easy.

**Promise 3: He comes back**
Established: The bible states Ray returns in Season 3.
What it owes: The return must feel right — not dramatic, not a speech. He shows up. He is there. This is what showing up between people who have been doing it a long time looks like.

---

## CAROLINE'S LEDGER

**Promise 1: Her argument will be heard**
Established: By making her the villain — the show promises that her argument will not simply be condemned. It will be heard. Not vindicated. Heard.
What it owes: At least one scene where Caroline's logic is stated plainly enough that the audience cannot immediately refute it. This is what makes her monstrous rather than simply evil.

**Promise 2: The scene that the audience will not stop thinking about**
Established: Referenced in the bible as a specific obligation for Caroline's arc.
What it owes: A scene where she is almost sympathetic. The specific content of this scene is not yet written but its existence is a promise the show has made.

**Promise 3: She will account for what she built**
Established: By making her the architect — the show promises a reckoning.
What it owes: Not necessarily justice in the legal sense. An accounting. She says something true. The show decides whether that constitutes justice.

---

## MACRO OBLIGATIONS

**The Central Question**
The show promises to answer "did we ever actually want to save these people?" — but not with a speech. The promise is that the answer will be present in what the country does when it can no longer look away. The answer is in action and image and consequence, not in dialogue.

**The Finale's Emotional Permission**
The audience must be allowed to feel: grief, something like hope, the specific discomfort of an answer that indicts everyone including themselves.
The audience must not be protected from: the cost of what happened. The show does not offer comfort. It offers company in the darkness.

**What Must Be Earned vs. What Must Be Left Open**
Earned: Megan's choice. Ray's return. The question of Jordan's Step 4 being asked. Caroline being heard.
Left open: Whether the infected can be saved. Whether the system will change. Whether the answer to the central question is yes or no — the show gives it in action, not in verdict.

---

*This ledger is a living document. Add entries as scripts reveal new promises. No promise can be broken without a deliberate creative decision and a reason.*`)

  // CAROLINE LOGIC MAP — pre-populated with structure
  node(s62, 'Caroline Logic Map', 'subsection', 4, 'developing', `# THE CAROLINE LOGIC MAP
The complete internal argument from correct observation to atrocity.

**Purpose:** Every writer must be able to argue Caroline's position from the inside before writing any scene with her. This document makes that possible.

---

## HER COMPLETE INTERNAL TIMELINE

**What she knew and when — mapped against what the audience sees:**

Pre-Series (2019): Writes the paper. The paper is peer-reviewed. The paper is cited. The paper argues with data that Narcan distribution to active users without mandatory treatment enrollment was extending the duration of addiction without meaningfully increasing the rate of long-term recovery. The paper is not wrong in its data. The paper is wrong in what it refuses to see.

Pre-Series (2020-2024): The paper is ignored by the people who fund harm reduction. She watches the overdose statistics. She watches the infrastructure expand. She runs her models again. The conclusion does not change.

Pre-Series (2024-2025): She builds the virus. She introduces it to the supply chain. She designs the activation mechanism. She begins monitoring the Millbrook area — chosen because of its density of harm reduction infrastructure — for the first signs of activation.

Before Pilot Episode 1: She has been monitoring for months. She has a partial exposure network map. She is waiting to be called in. She wrote the 2019 paper specifically so she would be called in when a death cluster emerged.

Episode 1-7: She is called in. She meets Megan. She begins extracting information. Every helpful act is also data collection. The two things are not in conflict for her — helping Megan understand what she is seeing is also the most efficient way to verify her exposure network.

Episode 8 / Season 2: The reveal. What she has been doing becomes visible.

---

## THE ARGUMENT SHE IS ACTUALLY MAKING

**Her thesis, stated as she would state it:**

"For thirty years, American harm reduction policy has operated on a premise that cannot be examined: that keeping people alive in active addiction constitutes success. The data does not support this. The data shows that Narcan distribution without mandatory treatment enrollment extends the duration of active addiction, increases lifetime exposure to contaminated supply, and delays the crisis that motivates entry into treatment. We have built an infrastructure that is very good at preventing people from dying before they get worse.

"The virus does not kill. It transforms. What the transformed person becomes is drawn toward the infrastructure that failed them — which is exactly what that infrastructure deserves to have happen to it. I have not created a weapon. I have created a mirror.

"The question I have been asking for thirty years is whether we ever actually wanted to save these people. I know the answer. I built a mechanism for the country to learn it too."

---

## THE PLACES WHERE SHE IS NOT WRONG

The data about Narcan distribution and treatment enrollment rates is real. Caroline's reading of it is not invented.

The institutions she indicts were not designed primarily to save addicted people. They were designed to manage public discomfort. The harm reduction infrastructure is genuinely more effective at keeping people alive in active addiction than at moving people into long-term recovery.

The indifference she is weaponizing is real indifference. She did not create it. She found it already present and gave it biological teeth.

This is what makes her monstrous. A person who is simply wrong is manageable. A person who is right about the wrong things and has found a way to act on the rightness is something else.

---

## THE SPECIFIC STEP WHERE CORRECT OBSERVATION BECAME SOMETHING MONSTROUS

She stopped asking "what do we do differently" and started asking "what do we do instead."

The crossing point is not ideological — it is methodological. She moved from "the current approach is insufficient" (correct) to "therefore the current approach must be demonstrated to be insufficient in a way that cannot be argued with" (the virus). The step from the first to the second is where she became what she became.

She would not describe it as a crossing point. She would describe it as a logical conclusion. The horror is that she is not wrong about the logic — only about what logic is authorized to conclude.

---

## HER ORIGIN

What she witnessed: The 2016-2020 overdose surge. Specific cases — she has them memorized. People who were revived multiple times. People who died in their third or fourth year of revolving Narcan administration. People who recovered and didn't. The specific texture of what happens when the infrastructure works as designed.

Her version of events where she is the hero: She is the person who was willing to ask the question everyone else was too afraid to ask. She is the person who followed the data to its conclusion. She is the person who created the conditions for a national reckoning that thirty years of policy advocacy could not generate.

What she would say to someone she respected: "I did not create the indifference. I created a situation in which the indifference could no longer be sustained. The people who died from the contaminated supply were going to die from the contaminated supply. I changed what their deaths would accomplish."

---

## THE COHERENCE TEST

Every action she takes in Season 1 must be explainable by her actual agenda:

- She collects names from Megan: she is verifying her exposure network map. Megan's observational angle — the paramedic's proximity — gives her data points she cannot get from records.
- She appears warm and competent: she is warm and competent. These are not performances. She genuinely likes Megan. She would prefer that Megan not be harmed by what she has set in motion, but she accepts that she may be.
- She asks specific questions: because she already knows the general answers and needs the specific ones.
- She validates Megan's concerns: because Megan's concerns are correct and Caroline has nothing to gain from Megan being wrong about what she is seeing.

**Whether her warmth toward Megan is real:** Yes. This is the most important coherence point. Caroline's warmth toward Megan is genuine. She is not performing it. She admires Megan's observational gifts, her recovery, her commitment to the work. This does not change anything she has done. The warmth and the atrocity coexist. This is the show's precise argument about how atrocity happens.

**Whether she ever wavers:** In Season 2, possibly. This is a creative decision that has not been made. If she wavers, the wavering must be specific — one person, one face, one thing she did not anticipate. She does not abandon her position. She acknowledges that the mechanism produced something she did not expect.

---

## THE SCENE THAT MUST EXIST

The moment where Caroline's logic is stated plainly enough that the audience cannot immediately refute it.

What she says that Megan (and the audience) cannot immediately refute: That the infrastructure was not designed to save addicted people. That thirty years of data supports this reading. That the people making decisions about who gets Narcan and who gets treatment funding have consistently chosen the option that costs less and demands less and requires less belief in the people being helped.

The thing she is right about that makes everything she did worse: She is right about the indifference. The horror is that the correct diagnosis was in the hands of the wrong person.

---

## VILLAIN ARCHITECTURE

What separates her from the institutional indifference she is operating within: She acted. The institutions were passively indifferent. She made the indifference active. She decided that passive indifference was a moral position and that she would hold a different moral position — one that also resulted in people being harmed, but in a way that could not be ignored.

Whether she believes she is saving lives: No. She does not use that framing. She believes she is forcing the country to answer a question it has been answering quietly for thirty years. The lives lost in the outbreak are, in her accounting, the cost of the answer becoming audible.

What she cannot admit even to herself: That she chose Millbrook not only because of its harm reduction infrastructure density but because the people most likely to be infected were the people she had already written off in her data. She did not design the virus to infect wealthy suburban people who accidentally used contaminated supply. She designed it to infect the population she had already concluded was being failed beyond recovery. She cannot admit that this is what she did because admitting it would mean admitting that she made the same calculation the institutions made — she just made it consciously and with a different conclusion about what to do with the result.

---

*This document is complete enough to write Caroline in every Season 1 scene. Add to the coherence test section as scripts reveal new Caroline scenes that must be checked against her actual agenda.*`)

  // Outbreak Timeline
  node(s62, 'The Outbreak Timeline', 'subsection', 5, 'needed', `*This document needs to be created — HIGH PRIORITY before Episode 3 is written.*\n\nThe epidemiological map of the outbreak. Distinct from the virus biology and the dramatic timeline. Written from the perspective of what actually happened — the ground truth Caroline has been mapping.\n\nNeeds:\n- Patient zero: the first person to use contaminated supply, when, where\n- The first revival that created an infected person\n- Every subsequent revival that spread infection — who, when, by whom\n- The geographic spread week by week through Season 1\n- When and how the outbreak crosses out of the rust belt city\n- The national spread pattern through Season 2\n- The exposure network as Caroline has mapped it vs. as the audience eventually understands it\n- Where the contaminated supply came from and how its distribution maps onto the infection pattern`)
  node(s62, 'Character Knowledge States', 'subsection', 6, 'needed', `*This document needs to be created. What each major character knows, suspects, and has wrong at the end of each episode across all 24 episodes. This is dramatic irony management — the gap between what the audience knows and what each character knows is a primary tension engine.*\n\nFormat per episode:\n- What the audience knows at episode end\n- What Megan knows / suspects / has wrong\n- What Ray knows / suspects / has wrong\n- What Caroline knows (always more than anyone else)\n- What Jordan knows about himself\n- What the harm reduction worker knows\n- The gap between audience knowledge and character knowledge — what is the irony load?`)
  node(s62, 'The Pivot Inventory', 'subsection', 7, 'needed', `*This document needs to be created. Every load-bearing scene across all 24 episodes.*\n\nFormat per scene:\n- Scene identifier (episode, location, characters)\n- What the scene must accomplish\n- What must be true in the narrative before it\n- What must be different after it\n\nCurrent known entries:\n- The parking lot with Diane — S1E1 — the infection moment and guilt origin\n- Jordan's six-week key tag — S1E4 — the rewatch anchor\n- The scene where the audience first understands Jordan before Megan does — S1, episode TBD\n- The scene where Diane's window closes — S1, episode TBD\n- Caroline's reveal — S1E8 or S2E1, MUST BE LOCKED (Decision 6)\n- Ray grasps what Megan has been carrying — S2, episode TBD\n- The harm reduction worker gives Jordan's name — S3E2\n- Megan's choice — series finale\n- The series finale image — the last thing the audience sees`)
  node(s62, 'Negative Space Document', 'subsection', 8, 'needed', `*This document needs to be created. What the virus is not allowed to become narratively.*\n\nFormat per entry:\n- The drift risk: what the show could accidentally become\n- The mechanism: how that drift happens in a script\n- The agreed limit: what the show will not do\n- The test: how to check during drafting\n\nKnown entries:\n- The virus cannot become a zombie metaphor\n- The virus cannot become a superpower or gift\n- The virus cannot become a punishment narrative — infection is not consequence of moral failing\n- The transformation cannot be presented as spectacle\n- Caroline cannot be presented as simply evil\n- The recovery community cannot be presented as uniformly heroic or uniformly culpable\n- The show cannot let the system off the hook by focusing only on individuals\n- The show cannot let individuals off the hook by focusing only on systems\n- The show cannot mistake the presence of suffering for the presence of meaning\n- The ending cannot be redemptive in the Hollywood sense`)

  // PART 7: THE SEASONS
  const p7 = node(null, 'Part Seven: The Seasons', 'part', 7, 'developing', '', {})

  const s71 = node(p7, 'Season 1 — Discovery and Collapse', 'season', 1, 'developing',
    `Subtitle: What Is Happening\nThematic Core: The infrastructure of care becomes the architecture of spread. No one knows yet. The horror is in the not-knowing.\n\nSeason Argument: The outbreak begins and spreads through the systems built to prevent it. Nobody understands what is happening. The horror operates through misreading. The institutions function exactly as designed, which is the problem. Caroline is trusted. Megan is unknowing. Diane is unsaveable and nobody knows it yet. Jordan is working the program and already gone.\n\nThe season ends with the misreading beginning to crack. Not resolved — cracked.\n\nSeason 1 answers: This is what was already here.`,
    { season: 1 })
  node(s71, 'Season 1 Arc Overview', 'subsection', 1, 'developing', `What must be established: The recovery community. Megan's nine months. The working relationships. The sense of fragile normalcy that is already broken.\n\nWhat must collapse: The misreading engine. The trusted ally. The safety of the church basement. The 72-hour window discovered too late for Diane, too late for Jordan.\n\nThe reveal architecture: Caroline's reveal begins Episode 8. Not completed — begun. Every Caroline scene before this must be written with the reveal in mind.\n\nSeason 1 end state:\n- Megan: understands what she has built and for whom. Cannot prove it yet.\n- Diane: past the window, in transition. Megan knows.\n- Jordan: past the window. Transition ongoing. Megan now knows.\n- Caroline: reveal beginning. Position untenable.\n- Ray: knows something is deeply wrong. Does not fully understand what.`)

  const s72 = node(p7, 'Season 2 — The Reckoning Deferred', 'season', 2, 'developing',
    `Subtitle: Who Gets Saved\nThematic Core: The question is no longer medical. It is moral and political and it has been the whole time.\n\nSeason Argument: The outbreak goes national. The infected are no longer only the people society had already written off. Caroline's role becomes known. Megan's expertise makes her both essential and hunted. The cure exists and becomes a political object. The country watches itself decide who gets to live.\n\nThe season ends without resolution. The outbreak is not over. The moral question has been fully staged but not answered.\n\nSeason 2 answers: This is what we do when we can no longer look away.`,
    { season: 2 })
  node(s72, 'Season 2 Arc Overview', 'subsection', 1, 'developing', `What the country now knows and cannot unknow: The outbreak is real and national. The infected are people. The systems failed.\n\nMegan's expertise as burden and target: She knows how to read the transition. This makes her irreplaceable to the federal response. It also makes her hunted by people whose interests the federal response does not serve.\n\nThe cure as political object: Exists in Season 2. Who controls it? Who gets it? What is the triage logic? These questions are the season's central moral engine.\n\nSeason 2 end state:\n- Megan: has made the call that opened the investigation. Back in the rust belt city.\n- Ray: returned. Not dramatically. He showed up.\n- Jordan: knows what he is. Going to meetings anyway.\n- Caroline: investigation opened. In a room waiting for what comes next.\n- Harm reduction worker: coming to meetings.`)

  const s73 = node(p7, 'Season 3 — The Long Way Home', 'season', 3, 'developing',
    `Subtitle: What We Owe\nThematic Core: The virus is ending or being ended. The distinction is the season.\n\nSeason Argument: The outbreak resolves — not triumphantly, not completely, but the acute crisis passes. What gets built in its wake? Who gets blamed? What gets funded and what gets cut?\n\nThe season ends with the world slightly changed and not enough changed and the audience holding both of those things at the same time.\n\nSeason 3 answers: This is who we decided to be.`,
    { season: 3 })
  node(s73, 'Season 3 Arc Overview', 'subsection', 1, 'developing', `The dramatic engine: What replaces epidemic urgency as structural pressure? The legal battles. The investigation. The question of what gets built. The harm reduction worker giving Jordan's name (S3E2). Megan finding out what that means. Caroline facing something.\n\nSeason 3 end state:\n- Megan: 20 months sober. Makes her choice. Has somewhere to be.\n- Ray: stays. Gets a new jacket when the old one wears out.\n- Jordan: applying to social work programs. Key tag in his pocket.\n- Diane: in a recovery house. Plants doing well.\n- Caroline: formal charges filed. In a room waiting for a trial.\n- Harm reduction worker: three months into the program. Working the steps.`)

  // PART 8: THE PILOT
  const p8 = node(null, 'Part Eight: The Pilot', 'part', 8, 'developing', '', {})
  node(p8, 'Episode 1 Scene Breakdown — "First Things First"', 'section', 1, 'locked', `NA Tradition: First things first.\nDual Meaning: The pilot. The virus's first things: first revival, first infection, first orientation toward the host. Megan's orientation episode.\n\nScene 1 — The Parking Lot (Cold Open):\nNight. Megan administers Narcan to Diane with the specific efficiency of someone trained to do this. No hesitation, no drama. Diane breathes. Megan exhales. The camera holds on this for a beat past comfortable. This is the outbreak beginning. The camera does not tell you.\n\nScene 2 — The NA Meeting:\nChurch basement. Megan shares — briefly, carefully, the specific share of someone nine months in who has learned what to offer and what to keep. Jordan is in the room. He is not introduced yet. He is background. His pupils are wrong. The camera does not tell you this. It simply holds.\n\nScene 3 — First Narcan Call, Eyes Wrong:\nA young man in an apartment stairwell. Megan revives him. Post-revival assessment: pupils. She pauses. Moves on. We are not told what she noticed.\n\nScene 4 — Routine Call, Baseline:\nEstablishes the Ray/Megan dynamic before everything changes. What routine looks like. What the show will later violate.\n\nScene 5 — Jordan Alone With Inventory and the Text:\nJordan in his apartment. Step 4 inventory pages on the desk. A text arrives from someone we do not yet know. He looks at the inventory. He picks up his pen. The camera is on his hands. The room is quiet.\n\nEnd of episode. No score. Ambient sound only.`)
  node(p8, 'The Three Pre-Draft Questions', 'section', 2, 'needed', `THESE MUST BE ANSWERED BEFORE THE PILOT SCRIPT IS DRAFTED.\n\nQuestion 1: What does Megan know about herself in Episode 1 that she does not know she knows?\n(Governs the rewatch layer of the pilot. The buried truth that is present in Scene 1 and only fully understood in Episode 24.)\nAnswer: [NOT YET DECIDED — see Decision 15 in Decisions Tracker]\n\nQuestion 2: What does the parking lot scene cost Megan that she does not know she is paying?\n(Does she call it in? What does that choice cost her later?)\nAnswer: [NOT YET DECIDED — see Decision 8 in Decisions Tracker]\n\nQuestion 3: What is the last image of the pilot and what does it need to make the audience feel?\n(Not what they know — what they feel.)\nAnswer: [NOT YET DECIDED — see Decision 1 in Decisions Tracker]`)
  node(p8, "The Pilot's Tonal Contract", 'section', 3, 'needed', `*This document needs to be created. What does a viewer feel after watching Episode 1? Not what do they know or suspect — what do they feel? Written as a paragraph that functions as quality control for the draft.*\n\nCompletion Guide guidance: The pilot tone document is written to the director — not technical, not a shot list, but a description of the experience the pilot should create. What should a first-time viewer feel at minute 5, minute 20, minute 45, and minute 55? What should they NOT feel?`)
  node(p8, 'What the Pilot Conceals', 'section', 4, 'needed', `*This document needs to be created. A specific list of everything the pilot deliberately withholds and the precise mechanism of concealment for each item.*\n\nKnown items to document:\n- That Diane is already infected at series start (concealment mechanism: the revival looks like rescue)\n- That Jordan is already past the window (concealment mechanism: his behavior reads as addiction recovery)\n- That Caroline's appearance as ally is surveillance (concealment mechanism: her questions are exactly what an investigator would ask)\n- The 72-hour window concept (concealment mechanism: nobody knows it exists)`)

  // PART 9: SERIES ARCHITECTURE
  const p9 = node(null, 'Part Nine: Series Architecture', 'part', 9, 'developing', '', {})
  node(p9, 'Episode Titles — Complete', 'section', 1, 'locked', `All titles drawn from NA traditions, steps, slogans, or program language. Each carries dual meaning.\n\nS1E1: "First Things First" — NA Slogan — The pilot. The first revival. The virus's first orientation.\nS1E2: "Keep Coming Back" — Meeting Close — What you say. What the virus does.\nS1E3: "How It Works" — Basic Text Section — The steps. The virus. All rewriting the person.\nS1E4: "One Day at a Time" — NA Slogan — The program's unit. The outbreak's accumulation.\nS1E5: "Progress Not Perfection" — NA Slogan — Megan's incomplete recognition.\nS1E6: "Let Go and Let God" — NA Slogan — Surrender. What Megan refuses.\nS1E7: "First Things First" (Reprise) — NA Slogan — The first things have already happened.\nS1E8: "We Keep What We Have by Giving It Away" — 12th Tradition — The finale thesis.\nS2E1: "Keep It Simple" — NA Slogan — The institutional instruction that fails.\nS2E2: "Fake It Till You Make It" — NA Slogan — The task force. The infected in recovery.\nS2E3: "Progress Not Perfection" (Reprise) — NA Slogan — The progress is national now.\nS2E4: "Let Go and Let God" (Reprise) — NA Slogan — What the federal response calls surrender.\nS2E5: "Easy Does It" — NA Slogan — The country white-knuckling.\nS2E6: "One Day at a Time" (Reprise) — NA Slogan — The unit the country cannot operate on.\nS2E7: "To Thine Own Self Be True" — 9th Step Prayer — The self. What Jordan's is.\nS2E8: "We Are Not Saints" — NA Basic Text — The finale thesis.\nS3E1: "Acceptance" — 3rd Step — Not passivity. The precondition for action.\nS3E2: "Made a Decision" — 3rd Step — What the courts make. What the characters make.\nS3E3: "Searching and Fearless" — 4th Step — The inventory. The investigation.\nS3E4: "Humbly Asked" — 7th Step — Every character asking for help.\nS3E5: "Continued to Take" — 10th Step — The step that never ends.\nS3E6: "Sought Through Prayer" — 11th Step — Listening. Being still.\nS3E7: "Having Had" — 12th Step Preamble — Recognizing the awakening in retrospect.\nS3E8: "Tried to Carry This Message" — 12th Step — The last word is tried. Not succeeded. Not failed.`)
  node(p9, 'Visual Language', 'section', 2, 'developing', `Season 1 — Amber and Grey: rust belt palette. The harm reduction van is the brightest object in most exterior scenes.\nSeason 2 — Institutional Blue and White: federal palette. Megan is visibly out of place in every institutional scene.\nSeason 3 — Returning Warmth, Earned: more natural light. The recovery house garden as the season's most saturated location.\n\nCamera Movement:\n- Handheld: reserved for the calls\n- Static: reserved for clarity — when a truth is being faced\n- Slow Pull-Back: used sparingly, earned\n- Push-In: used when something is becoming clear. The pupil anomaly scenes are all push-ins.\n- The Long Hold: holding a frame past the moment conventional editing would cut.`)
  node(p9, 'Sound Design', 'section', 3, 'developing', `The score, when present, is minimal and earned. The show's default mode is diegetic sound.\n\nThe Virus Has No Sound. This is deliberate. It moves through existing sounds — the meetings, the vans, the calls. It has no sound because it has no outside. It is inside the infrastructure.\n\nSilence is a weapon. The show goes quiet at the wrong moments.`)
  node(p9, 'Symbolic Architecture', 'section', 4, 'locked', `The Narcan Pen:\n- Early Season 1: salvation. The thing Megan reaches for without thinking.\n- Late Season 1: the activation mechanism. The thing she used on Diane. Guilt object.\n- Season 2: something more complicated — still saves lives while also being the trigger.\n- Season 3: in new hands. The watching continues.\n\nThe Parking Lot: Where Megan revives Diane. Returns as a location. Visited four times. Each visit different. The fourth and last time she turns and walks away.\n\nThe Church Basement: The constant. It has been here since Episode 1. It will be here after everything else the show contains. The folding chairs are the same.\n\nThe Key Tag: Jordan's six-week key tag. In his pocket in every scene he inhabits after receiving it. In the drawer with the inventory pages in the finale image.`)

  // PART 10: PRODUCTION AND INDUSTRY
  const p10 = node(null, 'Part Ten: Production and Industry', 'part', 10, 'developing', '', {})
  node(p10, 'Industry Path', 'section', 1, 'locked', `1. Pilot script — non-negotiable before any platform approach\n2. Season overviews — episode-level arc documents for all three seasons\n3. The pitch bible — this document serves as the pitch bible\n4. Platform approach — premium streaming first (HBO, Apple TV+, Netflix)\n5. Showrunner attachment — the writer is the showrunner. Recovery authenticity is authoritative and non-delegable.`)
  node(p10, 'Series Comparables', 'section', 2, 'locked', `- The Haunting of Hill House: Tonal target. Horror as grief architecture.\n- The Leftovers: Institutional response to the inexplicable.\n- The Wire: Systems as antagonist. Refusal to provide a clean exit.\n- Sharp Objects: Rust belt texture. Female protagonist whose damage is her competence.\n- Station Eleven: Outbreak as civilizational mirror.\n- Mare of Easttown: The person called when things go wrong.`)
  node(p10, "The Writer's Note", 'section', 3, 'locked', `This show is about people I know. Not the virus — the people. The paramedic counting her days. The sponsee doing his inventory. The sponsor who relapsed after nineteen years and what that meant to the people who loved her. The harm reduction worker who shows up every morning because the alternative is people dying in alleys and there will always be more alleys.\n\nI am in recovery. My instincts about the program, the meetings, the specific texture of what nine months sober feels like and what twenty months sober feels like — these instincts are authoritative.\n\nThe last word of the show is tried. Not succeeded. Not failed. Tried.\n\nThat is the whole argument.`)

  // SEED EPISODES
  const episodes = [
    {s:1,e:1,title:'First Things First',trad:'NA Slogan',dual:"The pilot. The first revival. The virus's first orientation toward the host.",arc:'Cold open: the parking lot at night. Megan revives Diane. The meeting — Jordan in background. First Narcan call, eyes wrong. Routine call, baseline. Jordan alone with inventory and the text.',theme:'The infrastructure of care becomes the architecture of spread. No one knows yet.',status:'locked'},
    {s:1,e:2,title:'Keep Coming Back',trad:'Meeting Close',dual:'What you say at the end of every meeting. What the virus does to its hosts.',arc:"The harm reduction van. Jordan's early program engagement. Caroline Marsh arrives. Megan gives her two names. Ray's home life glimpsed. Diane speaks at a meeting.",theme:'Trusted allies collecting information. The misreading engine begins.',status:'developing'},
    {s:1,e:3,title:'How It Works',trad:'Basic Text Section',dual:'The steps. The virus. The program. All three operating on similar principles.',arc:"Jordan and Megan's first official sponsor-sponsee meeting. A call where Megan notices the pupils clearly. Megan visits Diane — sees something she does not name. Jordan reads his inventory back alone.",theme:'Something settling into place. In the program and in the virus simultaneously.',status:'developing'},
    {s:1,e:4,title:'One Day at a Time',trad:'NA Slogan',dual:"The program's central unit. The virus's accumulation — one host, one revival, one day at a time.",arc:"THE KEY TAG SCENE: Jordan receives his six-week key tag. 'It works if you work it.' Caroline returns, more specific questions. Megan builds the list. The notebook note: Window.",theme:'The program working. The clock running. Both invisible to everyone.',status:'locked'},
    {s:1,e:5,title:'Progress Not Perfection',trad:'NA Slogan',dual:"Megan's incomplete recognition. The virus's sufficient progress.",arc:'THE RECOGNITION SCENE: Megan revives a man and finds the anomaly when looking for it. Calls Caroline. Jordan reads his inventory to Megan. She sees his pupils across the table. Says nothing.',theme:'Knowing and not yet knowing what you know.',status:'locked'},
    {s:1,e:6,title:'Let Go and Let God',trad:'NA Slogan',dual:'What the program means by surrender. What Megan refuses to do.',arc:"Cold open in Pittsburgh — another EMT, another revival, no pause at the pupils. Megan shows Ray the list. 'Who else have you told?' 'Caroline Marsh.' Megan reads the 2019 paper.",theme:'The reach of the contaminated supply. The misread expanding.',status:'developing'},
    {s:1,e:7,title:'First Things First (Reprise)',trad:'NA Slogan',dual:'Same title as the pilot. The first things have happened. Reading differently now.',arc:"A return to the revival that activated Jordan six weeks before the pilot. Megan investigates the EMT. Jordan reads his full inventory to her. She watches his pupils across the table and maintains the expression of a sponsor. Caroline alone in the hotel room.",theme:'The beginning retroactively understood.',status:'developing'},
    {s:1,e:8,title:'We Keep What We Have by Giving It Away',trad:'12th Tradition',dual:'The finale thesis. What recovery asks. What the virus weaponizes.',arc:"The parking lot revisited. THE REVEAL BEGINS: Megan lays out the architecture. Caroline: 'You've done remarkable work.' Jordan texts — he has finished the inventory. Ray: 'What do you need?' Diane in Megan's arms. Season ends on Diane's kitchen after Megan leaves.",theme:'Understanding something irreversible and deciding what to do with the understanding.',status:'locked'},
    {s:2,e:9,title:'Keep It Simple',trad:'NA Slogan',dual:"The program's instruction to newcomers. The institutional response's operating principle.",arc:"Three months later. Megan in Atlanta, federal task force. She is in rooms she has no institutional preparation for. Ray back home running calls. Jordan's text: still unread. Megan finally responds.",theme:'The scale has changed. The human truth has not.',status:'locked'},
    {s:2,e:10,title:'Fake It Till You Make It',trad:'NA Slogan',dual:"The program's most controversial instruction. The task force's operating principle.",arc:"The fourth policy option being named. Megan refuses to sign. Ray comes to Atlanta with more names. THE SCENE: Ray sits with what Megan has told him. Jordan responds: 'I've been going to meetings. I'm okay.'",theme:'The person who trusts you more than the information you are bringing.',status:'developing'},
    {s:2,e:11,title:'Progress Not Perfection (Reprise)',trad:'NA Slogan',dual:'The progress is national. The perfection never existed.',arc:'Meeting in Columbus — three in the room have the anomaly. Nobody knows. The quarantine facilities. Ray learning the pupil protocol over video call. Megan at a meeting in Atlanta: she cannot stop looking at the eyes.',theme:'The specific loneliness of the person who sees clearly and must keep seeing.',status:'developing'},
    {s:2,e:12,title:'Let Go and Let God (Reprise)',trad:'NA Slogan',dual:'What the federal response calls surrender. What Megan will not do.',arc:"Congressional briefing. CAROLINE AND MEGAN — THE SCENE THAT CHANGES EVERYTHING: Megan lays out the architecture. Caroline: 'I know a lot of things, Megan. Some of them I wish I'd learned differently.' THE PHONE CALL: Jordan and Megan finally talk.",theme:'What you can prove versus what you know.',status:'locked'},
    {s:2,e:13,title:'Easy Does It',trad:'NA Slogan',dual:'Against white-knuckling. The country is white-knuckling the outbreak.',arc:"First infected person to publicly identify themselves. Megan refuses to sign the indefinite quarantine protocol. THE FIGHT with Ray. DIANE in the Ohio facility. JORDAN: 'I'm working it. I'm doing everything right.'",theme:'The architecture of containment built from the architecture of punishment.',status:'developing'},
    {s:2,e:14,title:'One Day at a Time (Reprise)',trad:'NA Slogan',dual:'The only unit that works. The country cannot operate on it.',arc:"THE LEAK. The outbreak goes public. Megan in a hotel room watching cable news. Ray comes to Atlanta: 'I need to know if you're okay.' Ray tells his wife everything.",theme:'What happens when the country is forced to answer out loud.',status:'locked'},
    {s:2,e:15,title:'To Thine Own Self Be True',trad:'9th Step Prayer',dual:"The self. What Jordan's actually is. What Caroline has been true to.",arc:"Jordan alone with the completed inventory. Megan builds the case. CAROLINE'S RECKONING. MEGAN TELLS JORDAN: 'Was any of it real?' 'Yes.' 'How do you know?' 'Because I was there.'",theme:'Both parts are real. The virus and the person.',status:'locked'},
    {s:2,e:16,title:'We Are Not Saints',trad:'NA Basic Text',dual:"The program's refusal of moral perfection as prerequisite.",arc:"The parking lot (third time). The investigation is real. Megan at the Ohio facility: 'I love you.' 'I love you too, honey.' Jordan keeps going to meetings. Ray returns without announcement. THE MEETING that ends Season 2.",theme:'The meeting room has not changed. The people have. The work continues.',status:'locked'},
    {s:3,e:17,title:'Acceptance',trad:'3rd Step',dual:'Not passivity. The precondition for action.',arc:'Eight months later. The investigation active. Megan back on shift with Ray. Jordan working at a community center. THE MEETING: a newcomer shares.',theme:'What acceptance means when the thing you are accepting was deliberately built.',status:'locked'},
    {s:3,e:18,title:'Made a Decision',trad:'3rd Step continued',dual:'The decision that follows acceptance.',arc:"First court ruling. THE HARM REDUCTION WORKER'S NAME heard for the first time at a meeting. CAROLINE TESTIFIES: 'I was wrong about the mechanism. I was wrong about what intervention means when you remove consent.'",theme:'A process is not a resolution. Moving is not arriving.',status:'locked'},
    {s:3,e:19,title:'Searching and Fearless',trad:'4th Step',dual:'The inventory. The investigation. Both ongoing.',arc:"The documentation project. RAY'S EPISODE. Jordan's new inventory. MEGAN VISITS DIANE: 'I've got you.' 'I know.'",theme:'The record that needs to exist. Someone has to build it.',status:'locked'},
    {s:3,e:20,title:'Humbly Asked',trad:'7th Step',dual:'Every character asking for help in their own language.',arc:"The meeting that has been meeting through all of it. THE HARM REDUCTION WORKER'S FIFTH STEP. Second court ruling. Megan sends the documentation.",theme:'The step that requires knowing what you are and asking for help anyway.',status:'locked'},
    {s:3,e:21,title:'Continued to Take',trad:'10th Step',dual:'The step that never ends.',arc:"Final time jump: 21 months from pilot. DIANE MOVES to the recovery house. Plants from her original house brought over. THE HARM REDUCTION WORKER / JORDAN SCENE. Ray and Megan end of shift: 'Because sometimes it matters.'",theme:'The step that never ends because the work never ends.',status:'locked'},
    {s:3,e:22,title:'Sought Through Prayer',trad:'11th Step',dual:'Listening. Being still. The quiet episode.',arc:"Six conversations: Megan and sponsor. Ray and his wife. Jordan and the old-timer. Diane and a new resident. The harm reduction worker and their sponsor. JORDAN AND MEGAN IN THE DINER: 'Both parts are me.'",theme:'Being still enough to hear something.',status:'locked'},
    {s:3,e:23,title:'Having Had',trad:'12th Step Preamble',dual:'Recognizing the awakening in retrospect.',arc:"THE PARKING LOT (fourth and last time) — morning, Megan turns and walks away. Formal charges filed. Ray's decision: he stays. DIANE AND THE PLANT REPOTTING. Jordan's application submitted.",theme:'Paying debts. Recognizing what happened after it has already happened.',status:'locked'},
    {s:3,e:24,title:'Tried to Carry This Message',trad:'12th Step',dual:'The last word is tried. Not succeeded. Not failed. Tried.',arc:"Five movements: What Has Happened. The Meeting (the full meeting, beginning to end). The Conversations That Do Not Need to Happen. The Last Calls. The Last Images: Diane's garden / Jordan's key tag / Ray's kitchen / the van / the church basement / Megan at the window.",theme:"These people existed. They kept showing up. That is the answer. She has somewhere to be.",status:'locked'}
  ]

  for (const ep of episodes) {
    const id = randomUUID()
    insertEpisode.run(id, ep.s, ep.e, ep.title, ep.trad, ep.dual, ep.arc, ep.theme, ep.status || 'developing', now, now)
  }

  // SEED CHARACTERS
  const chars = [
    {name:'Megan Chase',role:'Protagonist — Paramedic/EMT',open:'9 months sober',a1:'Unknowing architect. Notices things she cannot name. Gives Caroline every name she needs. Season ends with understanding what she has built and for whom.',a2:'The terrible expertise. Knows how to read the transition and cannot unknow it. Completely alone. Expert and hunted simultaneously.',a3:'The choice. Who she is when the crisis no longer needs her. Arc resolves: guilt faced, identity clarified, choice made.',carry:'The Diane guilt. The Jordan guilt. 9 months becoming 20 months, treated as real and significant. The loneliness of the person who sees clearly.',end:'20 months sober. Has somewhere to be.',pos:1},
    {name:'Diane',role:'Sponsor',open:'19 years sober at time of relapse',a1:'In middle stages of transition. Everyone reads deterioration as relapse aftermath. 72-hour window closes long before anyone knows it exists. Cannot be saved. Megan will try anyway.',a2:'Gone as the person she was. What remains loves Megan and does not know she is dangerous to her. Both things true simultaneously.',a3:'In the recovery house. Plants from her original house brought over. Still entirely herself. Cannot be reversed.',carry:'19 years. What those years built. The warmth that is real and the warmth the virus has amplified and redirected.',end:'Recovery house. Plants doing well. Tending the garden.',pos:2},
    {name:'Jordan',role:'Sponsee',open:'20 years old. In transition — revived 6 weeks before series begins.',a1:'Working the program earnestly while already infected. Clock running the entire time Megan has known him. Audience gradually understands before Megan does.',a2:'Knows what he is. Going to meetings anyway. The season ends with Jordan knowing and choosing to continue.',a3:'21 months of whatever sobriety means for him. Working at a community center. Applying to social work programs. Key tag in his pocket.',carry:'The key tag. The inventory pages. The question of whether anything in his Step 4 is fully his.',end:'Application submitted. Both parts are him. Has somewhere to be.',pos:3},
    {name:'Dr. Caroline Marsh',role:'Villain — Former CDC Epidemiologist',open:'Called in as CDC consultant. Has been waiting for this.',a1:'Trusted ally collecting every name Megan gives her. Already knows every name. Mapping the exposure network to verify her design is working.',a2:'Reveal complete. Investigation opened. Packing methodically in a hotel room.',a3:'Formal charges filed. In a room waiting for a trial.',carry:"Her argument. The 2019 paper. The specific logic that led from correct observation to atrocity.",end:'A room. Rented furniture. Waiting for what comes next.',pos:4},
    {name:'Ray',role:'Partner — Career EMS',open:"Mid-40s. Megan's partner. 15+ years on the job.",a1:"Does not fully understand who Megan is. THE SCENE: sits with what he cannot fix. Does not try to fix it.",a2:'Protective withdrawal to guard his family. The series central interpersonal friction. Ray is not wrong. Neither is Megan.',a3:'Returns. Not dramatically. He showed up. Gets a new jacket when the old one wears out. Stays in EMS.',carry:'His family. His 17 years. The specific weight of being the person who shows up when things go wrong.',end:'Back. Running calls. Going home.',pos:5},
    {name:'The Harm Reduction Worker',role:'Supporting — Recurring',open:'Present since pilot. Administered the Narcan that revived Jordan 6 weeks before series begins.',a1:'Background of Jordan\'s orbit. Delivers the key tag scene. Does not know what was activated.',a2:'Under institutional pressure. The outbreak traced through harm reduction infrastructure.',a3:'S3E2: gives Jordan\'s name. Begins attending meetings. Their name heard for the first time. Working the steps.',carry:'The anonymity they promised. The name they gave. The work they have always done.',end:'Three months in. Working the steps. The work continues.',pos:6}
  ]

  for (const c of chars) {
    insertCharacter.run(randomUUID(), c.name, c.role, c.open, c.a1, c.a2, c.a3, c.carry, c.end, c.pos, now, now)
  }

  // SEED DECISIONS
  const decisions = [
    {tier:1,title:'Decision 15 & 1 (Linked): The Buried Truth + The Last Image',q:'What is the buried truth present in Scene 1 of Episode 1 and fully understood only in the final episode? What is the last physical image the audience sees before the screen goes dark? These two decisions are the same decision approached from opposite directions.',why:'Flanagan knows his ending before he writes his beginning. The buried truth is what the last image reveals. You cannot plant what you have not grown yet.',blocks:'Everything. The pilot cannot be written until this is decided.'},
    {tier:2,title:"Decision 2: What Is Megan's Choice",q:"Megan's arc resolves at a locked destination: guilt faced, identity clarified, choice made. The choice has never been named. What is it — specifically, one concrete decision? Candidates: she stays in the work / she leaves / she speaks / she is silent / she chooses Jordan / she chooses herself.",why:'Every scene involving Megan across 24 episodes is building toward this choice. A writer cannot build toward a destination they do not know. The choice must be planted in the pilot.',blocks:'The pilot. Every Megan scene in every episode.'},
    {tier:2,title:"Decision 4: Caroline's Complete Argument — Is Any of It Correct?",q:"What is the true observation at the core of Caroline's argument? What is the inference she drew that was reasonable? What is the step where reasonable became something else? Does the show ultimately say she was wrong or that she was right about the wrong things?",why:"Caroline cannot be the monster the show needs her to be if her argument is simply wrong. Every Caroline scene depends on the writer knowing what she believes and whether any of it is true.",blocks:'Every Caroline scene. The reveal. The testimony. Her end state.'},
    {tier:3,title:'Decision 3: What Does It Feel Like to Be Infected',q:'What does Phase 1 feel like from inside? What does Phase 2 feel like — is the orientation toward Narcan carriers experienced as a want, a pull, an anxiety? Is there a moment of clarity where the host understands what is happening? What does the transition feel like as it completes?',why:"Jordan is in the pilot already infected. The actor cannot play Jordan without knowing what he experiences underneath the behavior. The show's entire moral argument depends on this answer.",blocks:'Every scene featuring an infected character. The pilot. Actor direction.'},
    {tier:3,title:"Decision 7: Jordan's Moment of Clarity — Does It Exist?",q:'Does Jordan ever know what is happening to him? If yes: when, who is present, what does he understand, what does he say? If no: what is the last scene of Jordan as fully himself? What is the text he receives in Scene 4 of the pilot?',why:"If Jordan has a moment of clarity, Scene 4 of the pilot needs to contain the seed of that moment. You cannot plant the seed if you do not know the flower.",blocks:'Scene 4 of the pilot. Every Jordan scene.'},
    {tier:3,title:'Decision 5: What Specifically Happens to Diane Between the Parking Lot and the End of Season 1',q:'Does Diane have a moment of clarity before her window closes? If so, when, which episode, is Megan present? What does Diane say or not say? What does Diane become after full transition? Does Megan ever encounter the fully transitioned Diane?',why:'Scene 5 of the pilot is the beginning of a specific journey with a specific destination. You cannot write the beginning without knowing the destination.',blocks:'Scene 5 of the pilot. The Season 1 arc. The treatment of Diane in Seasons 2 and 3.'},
    {tier:4,title:'Decision 6: The Caroline Reveal — Specific Episode Number',q:"Which specific episode is the reveal — a number, locked? What specifically is revealed? What triggers it? Who discovers it? Currently logged as 'end of Season 1 / early Season 2' — must be locked to a specific episode number.",why:"Every Caroline scene in Season 1 is written toward the reveal. A reveal in S1E8 requires different writing than a reveal in S2E1.",blocks:'Every Caroline scene in Season 1. The Season 1 finale. The Season 2 premiere.'},
    {tier:4,title:'Decision 9: The Specific Nature of the Diane/Megan/Jordan Relationship',q:"Is the sponsorship chain formal NA sponsorship or something more fluid? What does Megan call Diane in conversation? What does Jordan call Megan? Is Megan formally Jordan's sponsor at 9 months — a program irregularity — and if so is it addressed in the narrative?",why:'This is the Flanagan family structure. It is the emotional core of the show. Every scene involving any two of these three people is informed by the specific nature of all three relationships.',blocks:'Every scene involving Diane, Megan, or Jordan. The pilot meeting scene.'},
    {tier:5,title:'Decision 8: Does Megan Call It In From the Parking Lot?',q:"In Scene 5 of the pilot, after Megan revives Diane — does she call it in through official channels, or does she handle it privately? What is her internal reasoning? What does this choice cost her across three seasons? Does Ray know?",why:"If she calls it in, there is an official record — Caroline's collection will include Diane's name. If she does not, she has protected Diane's anonymity at a cost she does not yet know she is paying.",blocks:"Scene 5 of the pilot. The paper trail. Caroline's map."},
    {tier:5,title:"Decision 10: What Is In Jordan's Step 4?",q:"What is the substance of what Jordan is writing in his inventory in Scene 4 of the pilot? What specific part of his history? Does it connect to his relationship with Megan? Does it appear again later in the series as a physical object?",why:"Scene 4 of the pilot is Jordan alone with his inventory. On rewatch the inventory becomes the last record of who Jordan fully was — the document of a person who was trying.",blocks:"Scene 4 of the pilot. Jordan's arc. The rewatch layer of his scenes."},
    {tier:5,title:'Decision 11: What Is the Text in Scene 4 and Who Sent It?',q:'Who sent Jordan the text in Scene 4? What does it say or what does his reaction tell us? Does he respond? Does this person appear later in the series?',why:'The text is the only external intrusion into Jordan\'s most private scene. That person may matter across the series.',blocks:"Scene 4 of the pilot. Jordan's supporting character network."},
    {tier:5,title:"Decision 12: What Is Megan's Share in Scene 1?",q:"What specifically does Megan share in the meeting in Scene 1? What is the buried plant — what phrase or admission will mean something different at the end of the series? Is Diane in the room? Is Jordan?",why:"Scene 1 of the pilot is the first thing the audience hears Megan say. In the Flanagan architecture it contains something she does not know she is saying.",blocks:'Scene 1 of the pilot. The rewatch layer of the entire series.'},
    {tier:5,title:"Decision 13: What Does the Camera See That Megan Doesn't — In the Pilot?",q:"What is the specific shot of Jordan's eyes? How is it framed, how long does it hold? Is there a camera moment with Diane before the parking lot that plants her transition? What is the visual grammar of the rewatch layer in the pilot specifically?",why:'The specific moments where the camera carries information the characters do not have must be decided before the pilot is written.',blocks:'The pilot shot list. Every scene in the pilot.'},
    {tier:5,title:'Decision 14: Who Is the Patient on the First Narcan Call?',q:'In Scene 3 — the Narcan call where the eyes are wrong — who is the patient? Is it Jordan or someone else? Where is the call? Does the patient say anything after revival? Is this person significant to the series beyond this scene?',why:"The patient's identity determines what the scene is doing beyond establishing the physical marker.",blocks:'Scene 3 of the pilot. The rewatch layer of early Narcan calls.'}
  ]

  for (const d of decisions) {
    insertDecision.run(randomUUID(), d.tier, d.title, d.q, d.why, d.blocks, now, now)
  }

  // SEED QUESTIONS
  const pinnedQ = 'MASTER UNLOCKING QUESTION (answer this first — all 15 decisions follow): What does Megan know in Episode 1, Scene 1 that she does not know she knows — and what will she know by the end of Episode 24 that will change what that first knowledge means? This is the show. This is the Flanagan architecture in one question.'
  db.prepare(`INSERT INTO questions (id, question, urgency, status, context, created_at, updated_at) VALUES (?, ?, 'tier1', 'open', 'pilot,finale,series-architecture', ?, ?)`).run(randomUUID(), pinnedQ, now, now)

  const qs = [
    {q:'What format do you want to lock — Huntington WV proper or a fictional equivalent? Commit to one.',u:'tier1',ctx:'world,setting'},
    {q:"The Diane/Megan/Jordan sponsor relationship direction: is Megan formally Jordan's sponsor at 9 months? Intentional dramatically or error?",u:'tier1',ctx:'characters,recovery,pilot'},
    {q:'Caroline reveal episode: lock to a specific episode number (S1E8 or S2E1 or other).',u:'tier1',ctx:'series-architecture,season-1,season-2'},
    {q:'The harm reduction worker gave Jordan\'s name in S3E2 — confirmed. What is the pressure that causes them to give it? What does Megan do when she finds out?',u:'tier2',ctx:'season-3,harm-reduction-worker,jordan'},
    {q:'Does Megan call it in from the parking lot in Scene 5 of the pilot? (Decision 8 — must be answered before writing.)',u:'tier1',ctx:'pilot,megan,diane'},
    {q:'What is the text Jordan receives in Scene 4 and who sent it? (Decision 11 — must be answered before writing.)',u:'tier2',ctx:'pilot,jordan'},
    {q:'Does the cure exist within the narrative? If yes — who develops it, when does it become available, what is the triage logic?',u:'tier2',ctx:'virus,season-2'},
    {q:"The Caroline Logic Map needs the 2019 paper: what is its title, core argument, and reception?",u:'tier2',ctx:'caroline,premise'},
    {q:'Does the virus affect non-human animals? Veterinary Narcan exists. This has implications.',u:'tier3',ctx:'virus,world'},
    {q:'Is there secondary transmission — can infected people spread the virus without Narcan involvement?',u:'tier2',ctx:'virus,transmission'},
    {q:'The Season 3 dramatic engine: what replaces epidemic urgency as structural pressure? Are the legal battles and investigation sufficient?',u:'tier2',ctx:'season-3,structure'},
    {q:"Ray's full Season 2 arc: what is his specific breaking point? What does his withdrawal look like in practice? Under what circumstances does he return?",u:'tier3',ctx:'ray,season-2'}
  ]

  for (const q of qs) {
    insertQuestion.run(randomUUID(), q.q, q.u, q.ctx, now, now)
  }
}

module.exports = { seedDatabase }
