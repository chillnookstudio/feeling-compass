/* ═══════════════════════════════════════════════════════════════════
   FEELING COMPASS 2.0 — CONTENT FILE  (js/data.js)
   ───────────────────────────────────────────────────────────────────
   This is the ONE file to edit if you want to change the words in the
   app. You don't need to touch app.js for content changes.

   Sections in this file, in order:
     1. WEATHER        — the "inner weather" choices on the first step
     2. Q1 – Q4        — the checkbox options for each question
     3. EMOTION_MAP    — which emotions each option points toward
     4. PROFILES       — the writing for each emotion
     5. QUESTIONS      — titles, hints and colors for each question step
     6. WEATHER_WEIGHTS— how the weather gently nudges the results
     7. SAFETY         — crisis resources + words that show the safety card

   Editing rules (so nothing breaks):
     • Keep the quotes, commas and brackets exactly as you see them.
     • Options in Q1–Q4 must match their EMOTION_MAP entry EXACTLY
       (same spelling, same apostrophes).
     • Every emotion named in EMOTION_MAP must exist in PROFILES.
     • To add an emotion: copy a whole profile block in PROFILES,
       give it a new key (lowercase, no spaces), and fill in all 6 fields.
     • After editing, open index.html and do a test check-in.
   ═══════════════════════════════════════════════════════════════════ */

// ──────────────────────────────────────────────
//  1. WEATHER (step 0) — score 1 (stormy) to 5 (sunny)
// ──────────────────────────────────────────────
const WEATHER = [
  { score: 1, label: "Stormy",       icon: "⛈️", hint: "Heavy, loud, a lot going on" },
  { score: 2, label: "Rainy",        icon: "🌧️", hint: "Down, tender, a bit grey" },
  { score: 3, label: "Cloudy",       icon: "☁️", hint: "Somewhere in between" },
  { score: 4, label: "Partly sunny", icon: "⛅", hint: "Mostly okay, some clouds" },
  { score: 5, label: "Sunny",        icon: "☀️", hint: "Light, warm, good" }
];

// ──────────────────────────────────────────────
//  2. OPTION DATA (Q1–Q4)
//  The first part of each list is from v1. New options are marked
//  "Added in v2".
// ──────────────────────────────────────────────
const Q1 = [
  "I'm missing someone",
  "I had a bad day",
  "I got into a fight",
  "Someone I love hurt me",
  "I feel disappointed in a friend or family member",
  "I feel ignored or forgotten",
  "I feel overwhelmed",
  "I feel like I failed at something",
  "I feel misunderstood",
  "I don't know what happened, I just feel off",
  "I feel left out or excluded",
  "Someone didn't show up for me",
  "I had an awkward or embarrassing moment",
  "I feel pressure (school, expectations, etc.)",
  "Something didn't go the way I hoped",
  "I'm comparing myself to others",
  "I feel disconnected from people",
  "I'm overthinking something small",
  "I'm dealing with change (friendship, routine, life)",
  "I lost something important (person, opportunity, version of myself)",
  "I feel stuck or unmotivated",
  "I feel like I disappointed someone",
  "I'm questioning a relationship",
  "I feel like I'm not enough",
  // ── Added in v2 ──
  "I had a conflict with my family",
  "Social media is making me compare myself",
  "I'm stressed about a test or a grade",
  "Things keep going wrong no matter what I try",
  "Someone has something I wish I had",
  "I'm remembering how things used to be",
  "I opened up to someone",
  "Something good happened but I feel weird about it",
  "I'm excited but nervous",
  "I'm proud of something",
  "I'm feeling hopeful about something",
  "Something I was worried about worked out",
  "Someone was kind to me",
  "Honestly, today was a good day"
];

const Q2 = [
  "I feel numb",
  "I want to cry",
  "I feel angry",
  "I feel anxious",
  "I feel guilty",
  "I feel embarrassed",
  "I keep replaying it in my head",
  "I want to isolate",
  "I want comfort",
  "I want closure",
  "Heavy / weighed down",
  "Empty",
  "Restless",
  "Tight in my chest",
  "Overstimulated",
  "Drained",
  "On edge",
  "Sensitive / easily hurt",
  "Distant from everything",
  "Like I'm pretending to be okay",
  "Conflicted (two feelings at once)",
  "Like something is missing",
  "Stuck in a loop",
  "Frozen / can't act",
  "Like I want to disappear",
  // ── Added in v2 ──
  "Frustrated / irritated",
  "Jealous",
  "Exposed / raw",
  "Wistful",
  "Calm / settled",
  "Lighter than before",
  "Hopeful",
  "Proud of myself",
  "Buzzing with excitement",
  "Grateful"
];

const Q3 = [
  "Avoiding people",
  "Scrolling / distracting myself",
  "Replaying conversations",
  "Overanalyzing everything",
  "Wanting reassurance",
  "Pulling away from someone",
  "Snapping at people",
  "Overworking / trying to be perfect",
  "Doing nothing / procrastinating",
  "Seeking validation",
  "Trying to act like it doesn't matter",
  "Wanting to explain myself",
  "Holding everything in",
  "Just feeling sad",
  "Wanting to reach out",
  // ── Added in v2 ──
  "Looking at old photos or messages",
  "Telling someone my good news",
  "Taking care of myself",
  "Saying thank you to someone"
];

const Q4 = [
  "I wish they understood me",
  "I wish I could talk to them again",
  "I wish I could undo something",
  "I wish someone would comfort me",
  "I wish I could stop caring",
  "I wish I felt chosen",
  "I wish I had control",
  "I wish I knew what to do next",
  "I wish I mattered more",
  "I wish things felt normal again",
  "I wish I understood my feelings",
  "I wish I could move on",
  "I wish I could be heard without explaining everything",
  "I wish someone would notice without me asking",
  "I wish I felt secure",
  "I wish I could stop overthinking",
  "I wish I could be with them",
  "I wish I was alone",
  "I wish I had agency over my life",
  // ── Added in v2 ──
  "I wish things were like they used to be",
  "I wish I had what they have",
  "I wish I could share this with someone",
  "I wish this feeling could last"
];

// ──────────────────────────────────────────────
//  3. EMOTION MAP (option → emotions it points toward, 1 point each)
// ──────────────────────────────────────────────
const EMOTION_MAP = {
  // Q1
  "I'm missing someone":                                                   ["grief","longing","sadness"],
  "I had a bad day":                                                       ["exhaustion","overwhelm","sadness"],
  "I got into a fight":                                                    ["anger","hurt","betrayal"],
  "Someone I love hurt me":                                                ["hurt","betrayal","anger","sadness"],
  "I feel disappointed in a friend or family member":                      ["disappointment","sadness"],
  "I feel ignored or forgotten":                                           ["rejection","loneliness","hurt"],
  "I feel overwhelmed":                                                    ["overwhelm","anxiety"],
  "I feel like I failed at something":                                     ["shame","guilt","disappointment"],
  "I feel misunderstood":                                                  ["loneliness","hurt","confusion"],
  "I don't know what happened, I just feel off":                           ["confusion","numbness"],
  "I feel left out or excluded":                                           ["rejection","loneliness"],
  "Someone didn't show up for me":                                         ["disappointment","hurt","loneliness"],
  "I had an awkward or embarrassing moment":                               ["shame"],
  "I feel pressure (school, expectations, etc.)":                          ["anxiety","overwhelm"],
  "Something didn't go the way I hoped":                                   ["disappointment","sadness"],
  "I'm comparing myself to others":                                        ["shame","anxiety"],
  "I feel disconnected from people":                                       ["loneliness","numbness"],
  "I'm overthinking something small":                                      ["anxiety","confusion"],
  "I'm dealing with change (friendship, routine, life)":                   ["grief","confusion","anxiety"],
  "I lost something important (person, opportunity, version of myself)":   ["grief","sadness","longing"],
  "I feel stuck or unmotivated":                                           ["helplessness","exhaustion","numbness"],
  "I feel like I disappointed someone":                                    ["guilt","shame"],
  "I'm questioning a relationship":                                        ["confusion","anxiety","longing"],
  "I feel like I'm not enough":                                            ["shame","hurt"],
  // Q1 — added in v2
  "I had a conflict with my family":                    ["frustration","hurt","anger"],
  "Social media is making me compare myself":           ["envy","shame","anxiety"],
  "I'm stressed about a test or a grade":               ["anxiety","fear","overwhelm"],
  "Things keep going wrong no matter what I try":       ["frustration","helplessness","exhaustion"],
  "Someone has something I wish I had":                 ["envy","longing"],
  "I'm remembering how things used to be":              ["nostalgia","longing","grief"],
  "I opened up to someone":                             ["vulnerability","hope"],
  "Something good happened but I feel weird about it":  ["confusion","vulnerability","relief"],
  "I'm excited but nervous":                            ["excitement","anxiety","vulnerability"],
  "I'm proud of something":                             ["pride","contentment"],
  "I'm feeling hopeful about something":                ["hope","excitement"],
  "Something I was worried about worked out":           ["relief","gratitude"],
  "Someone was kind to me":                             ["gratitude","contentment"],
  "Honestly, today was a good day":                     ["contentment","gratitude","hope"],
  // Q2
  "I feel numb":                       ["numbness","grief"],
  "I want to cry":                     ["sadness","grief","hurt"],
  "I feel angry":                      ["anger"],
  "I feel anxious":                    ["anxiety"],
  "I feel guilty":                     ["guilt"],
  "I feel embarrassed":                ["shame"],
  "I keep replaying it in my head":    ["anxiety","confusion","hurt"],
  "I want to isolate":                 ["loneliness","numbness"],
  "I want comfort":                    ["longing","sadness"],
  "I want closure":                    ["longing","confusion"],
  "Heavy / weighed down":              ["grief","exhaustion"],
  "Empty":                             ["numbness","grief"],
  "Restless":                          ["anxiety"],
  "Tight in my chest":                 ["anxiety","grief"],
  "Overstimulated":                    ["overwhelm"],
  "Drained":                           ["exhaustion"],
  "On edge":                           ["anxiety","anger"],
  "Sensitive / easily hurt":           ["hurt"],
  "Distant from everything":           ["numbness","loneliness"],
  "Like I'm pretending to be okay":    ["grief","exhaustion","loneliness"],
  "Conflicted (two feelings at once)": ["confusion"],
  "Like something is missing":         ["longing","grief"],
  "Stuck in a loop":                   ["anxiety","confusion"],
  "Frozen / can't act":                ["helplessness","numbness"],
  "Like I want to disappear":          ["grief","overwhelm","numbness"],
  // Q2 — added in v2
  "Frustrated / irritated":   ["frustration","anger"],
  "Jealous":                  ["envy"],
  "Exposed / raw":            ["vulnerability","hurt"],
  "Wistful":                  ["nostalgia","longing"],
  "Calm / settled":           ["contentment","relief"],
  "Lighter than before":      ["relief","hope"],
  "Hopeful":                  ["hope"],
  "Proud of myself":          ["pride"],
  "Buzzing with excitement":  ["excitement"],
  "Grateful":                 ["gratitude"],
  // Q3
  "Avoiding people":                       ["loneliness","numbness"],
  "Scrolling / distracting myself":        ["numbness","anxiety"],
  "Replaying conversations":               ["anxiety","confusion","hurt"],
  "Overanalyzing everything":              ["anxiety","confusion"],
  "Wanting reassurance":                   ["anxiety","loneliness"],
  "Pulling away from someone":             ["numbness","loneliness"],
  "Snapping at people":                    ["anger","overwhelm"],
  "Overworking / trying to be perfect":    ["anxiety","guilt","exhaustion"],
  "Doing nothing / procrastinating":       ["helplessness","numbness","exhaustion"],
  "Seeking validation":                    ["rejection","shame","anxiety"],
  "Trying to act like it doesn't matter":  ["numbness","hurt"],
  "Wanting to explain myself":             ["hurt","confusion","loneliness"],
  "Holding everything in":                 ["exhaustion","numbness","grief"],
  "Just feeling sad":                      ["sadness"],
  "Wanting to reach out":                  ["longing","loneliness"],
  // Q3 — added in v2
  "Looking at old photos or messages":  ["nostalgia","longing"],
  "Telling someone my good news":       ["excitement","pride"],
  "Taking care of myself":              ["contentment","hope"],
  "Saying thank you to someone":        ["gratitude"],
  // Q4
  "I wish they understood me":                            ["loneliness","hurt"],
  "I wish I could talk to them again":                    ["longing","grief"],
  "I wish I could undo something":                        ["guilt"],
  "I wish someone would comfort me":                      ["longing","loneliness"],
  "I wish I could stop caring":                           ["exhaustion","hurt"],
  "I wish I felt chosen":                                 ["rejection","loneliness"],
  "I wish I had control":                                 ["anxiety","helplessness"],
  "I wish I knew what to do next":                        ["confusion","helplessness"],
  "I wish I mattered more":                               ["rejection","shame"],
  "I wish things felt normal again":                      ["grief","longing"],
  "I wish I understood my feelings":                      ["confusion"],
  "I wish I could move on":                               ["grief","longing"],
  "I wish I could be heard without explaining everything":["loneliness","hurt"],
  "I wish someone would notice without me asking":        ["loneliness","rejection"],
  "I wish I felt secure":                                 ["anxiety","fear"],
  "I wish I could stop overthinking":                     ["anxiety"],
  "I wish I could be with them":                          ["longing","grief"],
  "I wish I was alone":                                   ["overwhelm","exhaustion"],
  "I wish I had agency over my life":                     ["helplessness","anxiety"],
  // Q4 — added in v2
  "I wish things were like they used to be":  ["nostalgia","grief"],
  "I wish I had what they have":              ["envy","longing"],
  "I wish I could share this with someone":   ["excitement","longing"],
  "I wish this feeling could last":           ["contentment","gratitude"]
};

// ──────────────────────────────────────────────
//  4. EMOTION PROFILES
//  label = name shown · accent = color (hex) · description = why it makes sense
//  deeper = the feeling underneath · need = what you may need · question = journal prompt
//  The first 18 are from v1 (words unchanged; accent colors updated for v2).
// ──────────────────────────────────────────────
const PROFILES = {
  grief: {
    label: "Grief",
    accent: "#8a6fd1",
    description: "Grief doesn't only come after loss of life. It shows up whenever something you cared about changes, ends, or slips away — a connection, a version of yourself, a future you imagined.",
    deeper: "At the core of grief is love. You're hurting because something mattered deeply to you. The depth of the ache is proportional to how much you cared — and that is not a weakness.",
    need: "Space to mourn what was, without being rushed toward feeling better on anyone else's timeline.",
    question: "What is it you're actually grieving — not just what happened, but what did you lose the possibility of?"
  },
  sadness: {
    label: "Sadness",
    accent: "#4f74d1",
    description: "Sadness is one of the most honest emotions. It surfaces when something that mattered didn't go the way you hoped, or when you're carrying something heavy you haven't been able to put down yet.",
    deeper: "Sadness is almost always a sign that something was meaningful to you. The depth of the feeling reflects how much you cared — not how fragile you are.",
    need: "Softness — from yourself most of all. Sadness doesn't need to be fixed immediately. It needs to be witnessed.",
    question: "What would you tell a close friend who was feeling exactly what you're feeling right now?"
  },
  disappointment: {
    label: "Disappointment",
    accent: "#c77fc9",
    description: "Disappointment lives in the gap between what you hoped for and what actually happened. It almost always means you cared enough to hope — and that hope was real.",
    deeper: "Every disappointment carries a hope underneath it. Something in you genuinely believed things could be different, and that belief came from somewhere honest.",
    need: "Acknowledgment that your expectations were valid — and that it's okay to have needed more than what you received.",
    question: "What were you hoping for? What version of this did you believe was actually possible?"
  },
  anger: {
    label: "Anger",
    accent: "#d6455b",
    description: "Anger often rises up when a boundary has been crossed, when something feels unjust, or when hurt is too tender to face directly. It's a protective emotion, and it has something to tell you.",
    deeper: "Underneath anger, there is almost always something softer — hurt, fear, or a deep sense that something wasn't right. Anger protects those feelings when they feel too exposed to show.",
    need: "To feel that your boundary or value was real. That what happened to you was not okay, and that you deserved better.",
    question: "What did you need that you didn't get? What line was crossed for you?"
  },
  loneliness: {
    label: "Loneliness",
    accent: "#5a8fb8",
    description: "Loneliness isn't just about being alone — it's the ache of being unseen, unmet, or disconnected, even when people are around you.",
    deeper: "At the root of loneliness is a need for true connection — to be genuinely known by someone. Not just physically present with them, but actually understood.",
    need: "Real, honest connection. To be truly witnessed by someone who doesn't need you to perform being okay.",
    question: "What would you want someone to say to you right now, if they really knew how you felt?"
  },
  anxiety: {
    label: "Anxiety",
    accent: "#a3b83f",
    description: "Anxiety often appears when uncertainty feels threatening. Your nervous system is trying to prepare you for something — even if the specific threat isn't fully clear yet.",
    deeper: "Anxiety is usually fear in a different form — fear of losing control, losing someone, or of something going wrong that you can't prevent.",
    need: "Grounding. To identify what is actually within your control right now, and to gently release what isn't — even for just this moment.",
    question: "What's the specific fear underneath this feeling? If you named it directly, what would it be?"
  },
  guilt: {
    label: "Guilt",
    accent: "#c9a83a",
    description: "Guilt shows up when we feel we've done something wrong — or failed to do something right. At its core, it's a signal that your values matter to you.",
    deeper: "Guilt often carries a hidden wish: to have done things differently, to have shown up better. That wish comes from genuinely caring about others — and about yourself.",
    need: "Honest reflection — not self-punishment. To look clearly at what happened without looping into shame.",
    question: "Were you doing the best you could with what you knew and had at that moment?"
  },
  shame: {
    label: "Shame",
    accent: "#c76a93",
    description: "Where guilt says 'I did something bad,' shame says 'I am bad.' It's one of the most painful feelings — and one of the least fair. Shame almost always thrives in silence.",
    deeper: "Shame often comes from internalized criticism — messages received over time about not being enough. It feels like truth. But it is not the truth about who you are.",
    need: "Self-compassion. The same gentleness you would offer a friend who was struggling with something difficult.",
    question: "Would you speak to someone you love the way you're speaking to yourself right now?"
  },
  confusion: {
    label: "Confusion",
    accent: "#8495b5",
    description: "Confusion can feel disorienting, but it often means you're in the middle of something — not at the end. You don't have to have it all figured out yet.",
    deeper: "Confusion often signals that multiple things are true at once, or that something you believed is quietly shifting. It's the feeling of standing between two versions of understanding.",
    need: "Permission to not know. To sit with uncertainty without forcing a resolution before you're actually ready for one.",
    question: "What's the one thing you're most uncertain about right now? What would clarity actually look like?"
  },
  betrayal: {
    label: "Betrayal",
    accent: "#9e3a55",
    description: "Betrayal is one of the sharpest forms of hurt — it comes from trust being broken by someone who held it. It doesn't just hurt in the moment; it changes how safe you feel.",
    deeper: "Underneath betrayal is grief — for the person you believed they were, and for the relationship you thought you had. That loss is real and worth acknowledging.",
    need: "Time to process without pressure to decide what to do next. You're allowed to just feel how much this hurts first.",
    question: "What did you trust that was broken? What did you believe about this person or this relationship?"
  },
  fear: {
    label: "Fear",
    accent: "#a8784a",
    description: "Fear often points toward something that matters. It shows up when we're protecting something we care about, or when we're anticipating a loss we don't feel ready for.",
    deeper: "Fear is trying to keep you safe. It's a signal, not a verdict. It's pointing at something that feels at risk — and that thing clearly matters to you.",
    need: "Safety, reassurance, and some clarity about what's actually within your control right now.",
    question: "What are you most afraid of happening? If the fear came true, what would you lose?"
  },
  numbness: {
    label: "Numbness",
    accent: "#9a9aa6",
    description: "Numbness often means your feelings are too big, too many, or too layered to process all at once. It's not the absence of feeling — it's often your nervous system's way of protecting you from feeling too much at once.",
    deeper: "When emotions are too intense or too overwhelming, the body can move into a kind of quiet shutdown. Numbness is often grief, overwhelm, or hurt that hasn't found a way out yet.",
    need: "Gentleness. No pressure to feel everything at once. Numbness tends to pass when the nervous system feels safe enough to open again.",
    question: "If you let yourself feel just one thing right now — not everything, just one — what would it be?"
  },
  overwhelm: {
    label: "Overwhelm",
    accent: "#5d63c7",
    description: "Overwhelm happens when too much is happening at once and not enough support or space is present. It's not weakness — it's a sign that you've been carrying a great deal.",
    deeper: "Overwhelm often means you've been handling too much alone, or that several things are happening simultaneously with no room to process any of them.",
    need: "To slow down — not to fix everything at once, but to find one small, manageable thing at a time.",
    question: "What's the smallest possible thing that would make right now feel slightly more manageable?"
  },
  longing: {
    label: "Longing",
    accent: "#a979d9",
    description: "Longing is a tender ache for something — a person, a connection, a feeling, a version of things that once was. It's one of the quietest and most persistent kinds of pain.",
    deeper: "Longing often means you know, at some deep level, what you need or want — even if you can't have it right now. It's the feeling of reaching toward something real.",
    need: "To acknowledge what you miss without judging yourself for missing it. Your longing is telling you something true about what matters to you.",
    question: "If you could have one moment, one conversation, or one feeling back — what would it be?"
  },
  hurt: {
    label: "Hurt",
    accent: "#e8798f",
    description: "Hurt lives close to love. It almost always appears when someone we care about does or doesn't do something — and it lands because we were open enough to be affected.",
    deeper: "Being hurt means you were present and open. That vulnerability isn't a flaw. The hurt is a signal that you had real investment in this person or situation.",
    need: "To feel that your pain is valid — that you deserved care, and that it's okay to say so.",
    question: "What would feel like healing for you right now — even just a small beginning of it?"
  },
  rejection: {
    label: "Rejection",
    accent: "#e0835e",
    description: "Rejection touches something very old and very tender — a core human need to belong, to be chosen, to matter to someone. It hurts because belonging matters.",
    deeper: "Underneath rejection is often a quiet fear: that maybe not being chosen says something about your worth. It doesn't. But the fear is real, and it deserves compassion.",
    need: "Reassurance that your worth is not determined by this moment, this choice, or this one person.",
    question: "Where else in your life do you feel genuinely wanted and valued? Who actually sees you?"
  },
  helplessness: {
    label: "Helplessness",
    accent: "#5f9e93",
    description: "Helplessness often comes from caring deeply about something that's outside your control. It's painful precisely because you want things to be different and can't find the way.",
    deeper: "Helplessness can come from overextending yourself, or from facing real limits in what you can change. Either way, it's pointing at how much you care about what's happening.",
    need: "To find one small area — however small — where you do have some agency. Not to fix everything, just to find somewhere to stand.",
    question: "What's one thing — however small — that you actually can do, choose, or change right now?"
  },
  exhaustion: {
    label: "Exhaustion",
    accent: "#9c8d7c",
    description: "Exhaustion is what happens when you've been giving, holding, carrying, or performing for too long without enough rest or return. It's your system asking for something it hasn't been getting.",
    deeper: "Emotional exhaustion often means you've been holding more than you've been given. Your body and mind are asking you to stop carrying so much alone.",
    need: "Rest — not as something you have to earn, but as something you deserve right now, without conditions.",
    question: "What would you let go of if you believed that letting go was actually okay?"
  },

  // ── New emotions added in v2 ──
  frustration: {
    label: "Frustration",
    accent: "#e0782f",
    description: "Frustration builds when you keep trying and something keeps getting in the way — a person, a problem, a plan that won't cooperate. It's the feeling of effort meeting a wall.",
    deeper: "Underneath frustration is usually care and energy. You wouldn't feel this stuck if you didn't want something to work. Frustration is often hope that's running out of patience.",
    need: "A pause before the next push — and maybe a different angle, not just more effort in the same direction.",
    question: "What exactly keeps getting in the way? Is it something you can change, or something you need to work around?"
  },
  envy: {
    label: "Envy",
    accent: "#3e9e68",
    description: "Envy shows up when someone else has something you deeply want — a friendship, a talent, a life that looks easier from the outside. It's uncomfortable, and it's also incredibly human.",
    deeper: "Envy is a compass in disguise. It points straight at something you long for. Instead of a sign that you're a bad person, it's information about what matters to you.",
    need: "Honesty without self-judgment — naming what you want, and remembering that someone else having it doesn't mean you never will.",
    question: "If you look past the person, what is it you actually want for yourself?"
  },
  hope: {
    label: "Hope",
    accent: "#e8b130",
    description: "Hope is the quiet belief that things could get better — that something good is possible, even if it isn't here yet. It can feel small and fragile, and it still counts.",
    deeper: "Hope takes courage. Letting yourself want something means risking disappointment. The fact that you're hoping anyway says something strong and soft about you at the same time.",
    need: "To protect this feeling a little — to let it be real without needing to know exactly how things will turn out.",
    question: "What are you hoping for right now? What's one small step that would move you toward it?"
  },
  pride: {
    label: "Pride",
    accent: "#d9902a",
    description: "Pride is the warm feeling of recognizing something you did, made, survived, or became. It's not arrogance — it's letting yourself see your own effort clearly.",
    deeper: "A lot of people are taught to brush off their wins. But pride is a way of being on your own side. Noticing what you did well helps you trust yourself next time.",
    need: "To actually let it land — to celebrate, even quietly, instead of rushing on to the next thing.",
    question: "What did it take for you to get here? What would you want your younger self to know about this moment?"
  },
  nostalgia: {
    label: "Nostalgia",
    accent: "#b98e66",
    description: "Nostalgia is a bittersweet pull toward the past — a time, a place, a person, a version of yourself. It can feel warm and aching at the same time.",
    deeper: "Nostalgia often holds both gratitude and loss. You're remembering something that mattered, and maybe noticing how much has changed since. Both things can be true at once.",
    need: "Room to remember fondly without feeling like the best part of your life is behind you.",
    question: "What exactly do you miss about that time — and is there a piece of it you could bring into your life now?"
  },
  vulnerability: {
    label: "Vulnerability",
    accent: "#e996b8",
    description: "Vulnerability is the feeling of being seen without your armor on — after you open up, try something new, or let someone know what you really feel. It can feel shaky and exposed.",
    deeper: "Being vulnerable is how real closeness happens. That exposed feeling is the cost of being honest, and it usually means you did something brave, even if it doesn't feel that way yet.",
    need: "Gentleness with yourself, and safe people who handle your openness with care.",
    question: "What did you let someone see? How would it feel to be proud of that, instead of worried about it?"
  },
  relief: {
    label: "Relief",
    accent: "#3fb3a6",
    description: "Relief is the exhale after holding your breath — when something you were worried about passes, resolves, or turns out okay. Your whole body can feel it let go.",
    deeper: "Relief shows how much you were carrying. Sometimes it's only when the weight lifts that you realize how heavy it was. That's worth noticing.",
    need: "A moment to rest and let your body catch up — and maybe some kindness for how hard you were holding on.",
    question: "What were you carrying before this? What helped you get through it?"
  },
  excitement: {
    label: "Excitement",
    accent: "#e05fb7",
    description: "Excitement is bright, buzzing energy about something coming up or something happening. It can feel a lot like nervousness — your body uses the same signals for both.",
    deeper: "Excitement means something feels meaningful and possible. Letting yourself be excited can feel risky, especially if you've been disappointed before — but this feeling is allowed.",
    need: "To enjoy the anticipation, and to ground the energy so it feels good instead of overwhelming.",
    question: "What part of this are you most looking forward to? Who would you love to share it with?"
  },
  gratitude: {
    label: "Gratitude",
    accent: "#6cbf5a",
    description: "Gratitude is noticing something good — a person, a moment, a kindness — and feeling thankful that it's in your life. It softens things, even on hard days.",
    deeper: "Gratitude doesn't erase what's difficult. It sits alongside it. Noticing what's good is a way of reminding yourself that you're held by more than your problems.",
    need: "To let the good thing really register — and maybe to tell someone that they made a difference.",
    question: "Who or what are you thankful for right now? Do they know?"
  },
  contentment: {
    label: "Contentment",
    accent: "#4fa9d6",
    description: "Contentment is a calm, settled feeling — the sense that right now, things are okay. It isn't loud like joy. It's quieter, like sitting somewhere warm.",
    deeper: "Contentment often comes when you stop chasing for a moment and notice what's already here. It's a sign that some of your needs are being met — and that's worth honoring.",
    need: "Nothing urgent. Just permission to enjoy this without waiting for something to go wrong.",
    question: "What is helping you feel okay today? How could you make a little more room for it?"
  }
};

// ──────────────────────────────────────────────
//  5. QUESTION STEPS — text + color theme for each step
//  theme options: "lavender", "pink", "mint", "peach"
// ──────────────────────────────────────────────
const QUESTIONS = [
  { id: "q1", options: Q1, theme: "lavender", title: "What happened?",                    hint: "Select all that apply." },
  { id: "q2", options: Q2, theme: "pink",     title: "What reaction are you having?",     hint: "Notice what resonates right now." },
  { id: "q3", options: Q3, theme: "mint",     title: "What are you doing because of it?", hint: "Notice your patterns without judgment." },
  { id: "q4", options: Q4, theme: "peach",    title: "What do you wish could happen?",    hint: "Be honest with yourself." }
];

// ──────────────────────────────────────────────
//  6. WEATHER WEIGHTS — a gentle nudge, smaller than one checkbox (1 point).
//  Example: choosing "Sunny" adds 0.75 to contentment and 0.5 to hope.
// ──────────────────────────────────────────────
const WEATHER_WEIGHTS = {
  1: { overwhelm: 0.5, anxiety: 0.25 },
  2: { sadness: 0.5, exhaustion: 0.25 },
  3: { confusion: 0.25 },
  4: { hope: 0.5, relief: 0.25 },
  5: { contentment: 0.75, hope: 0.5, gratitude: 0.25 }
};

// ──────────────────────────────────────────────
//  7. SAFETY
//  If any SAFETY.triggerOptions is selected, OR the journal text contains
//  any SAFETY.triggerPhrases (not case-sensitive), a warm support card is
//  shown at the top of the results. The same resources appear on the
//  "Need help now?" page (#/help).
//  Please double-check these numbers are still correct before publishing.
// ──────────────────────────────────────────────
const SAFETY = {
  title: "You matter, and you don't have to hold this alone.",
  intro: "Some of what you shared sounds really heavy. Whatever you're feeling right now, you deserve support from a real person — and it's okay to reach out, even if you're not sure it's \"bad enough.\"",
  resources: [
    { name: "988 Suicide & Crisis Lifeline (US)", detail: "Call or text 988 — free, confidential, 24/7.", href: "tel:988", linkText: "Call 988", extraHref: "sms:988", extraText: "Text 988" },
    { name: "Crisis Text Line", detail: "Text HOME to 741741 to reach a trained crisis counselor.", href: "sms:741741?body=HOME", linkText: "Text HOME to 741741" },
    { name: "Outside the US", detail: "Find a free helpline in your country.", href: "https://findahelpline.com", linkText: "findahelpline.com" },
    { name: "In immediate danger?", detail: "Call your local emergency number (911 in the US) right away." },
    { name: "Talk to a trusted adult", detail: "A parent, relative, school counselor, teacher, coach, or doctor. You can show them this screen if it's hard to find the words." }
  ],
  triggerOptions: ["Like I want to disappear"],
  triggerPhrases: [
    "kill myself", "killing myself", "suicide", "suicidal",
    "want to die", "wanna die", "end it all", "end it",
    "hurt myself", "hurting myself", "self harm", "self-harm", "selfharm",
    "cut myself", "cutting myself",
    "don't want to be here", "dont want to be here",
    "don't want to live", "dont want to live",
    "no reason to live", "better off without me", "better off dead"
  ]
};

// Lets the automated tests read this file. Browsers ignore this.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { WEATHER, Q1, Q2, Q3, Q4, EMOTION_MAP, PROFILES, QUESTIONS, WEATHER_WEIGHTS, SAFETY };
}
