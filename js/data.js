/* ═══════════════════════════════════════════════════════════════════
   FEELING COMPASS 2.2 — CONTENT FILE  (js/data.js)
   ───────────────────────────────────────────────────────────────────
   This is the ONE file to edit if you want to change the words in the
   app. You don't need to touch app.js for content changes.

   Sections in this file, in order:
     1. WEATHER        — the "inner weather" choices on the first step
     2. Q1 – Q4        — the checkbox options for each question
     3. EMOTION_MAP    — which emotions each option points toward
     4. KEYWORDS       — words & phrases for the "Something else?" boxes
     5. PROFILES       — the writing for each emotion
     6. QUESTIONS      — titles, hints and colors for each question step
     7. WEATHER_WEIGHTS— how the weather gently nudges the results
     8. SAFETY         — crisis resources + words that show the safety card

   Editing rules (so nothing breaks):
     • Keep the quotes, commas and brackets exactly as you see them.
     • Options in Q1–Q4 must match their EMOTION_MAP entry EXACTLY
       (same spelling, same apostrophes).
     • Every emotion named in EMOTION_MAP or KEYWORDS must exist in PROFILES.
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
//  The order is on purpose: happy, in-between, body and hard options
//  are mixed together so the list doesn't feel like a list of problems.
//  Each list starts with a good feeling, and there are never more than
//  2 hard options in a row. Please keep that mix if you add more.
//  Under each question there is also a "Something else?" box where
//  people can type their own words (see KEYWORDS below).
// ──────────────────────────────────────────────
const Q1 = [
  "Honestly, I'm pretty happy today",
  "I had a bad day / things keep going wrong",
  "I'm missing someone (or something I lost)",
  "I'm excited or hopeful about something",
  "I'm stressed about school, grades, or the future",
  "I'm sick or not feeling well",
  "I got into a fight or argument (friends, family, anyone)",
  "I feel left out, invisible, or disconnected",
  "I'm feeling calm / chill",
  "I don't know what happened, I just feel off",
  "Someone hurt me or let me down",
  "I feel overwhelmed",
  "I had fun with friends",
  "A friendship or relationship feels off or is drifting apart",
  "I didn't sleep well",
  "I feel behind or keep comparing myself to others",
  "I'm proud of myself",
  "I feel like I failed or let someone down",
  "I got bad news or something didn't go how I hoped",
  "I'm excited but nervous",
  "I'm worried about someone I care about",
  "I feel misunderstood",
  "I feel loved or cared about",
  "I'm homesick or missing how things used to be",
  "My body is sore or in pain",
  "I feel like I'm not enough",
  "I'm dealing with change (friendship, routine, life)",
  "I feel stuck or unmotivated",
  "Something I was worried about worked out",
  "I had an awkward or embarrassing moment",
  "I opened up to someone",
  "Something good happened but I feel weird about it"
];

const Q2 = [
  "Happy / smiley",
  "Anxious / tight in my chest",
  "Tired / sleepy",
  "I want to cry",
  "Calm / chill",
  "Angry or irritated",
  "I keep replaying or overthinking it",
  "Buzzing with excitement",
  "Drained or heavy",
  "Bored / meh",
  "Numb or empty, like nothing feels fun",
  "Achy, sore, or headache-y",
  "Restless, on edge, or overstimulated",
  "Playful / silly",
  "I feel embarrassed",
  "I feel guilty",
  "Lighter / hopeful",
  "Sensitive / raw",
  "Conflicted (two feelings at once)",
  "Distant / I want to be alone",
  "Like I'm pretending to be okay",
  "Proud",
  "Frozen / can't act",
  "Hungry, queasy, or just off",
  "Jealous",
  "Like I want to disappear",
  "Warm, grateful, or loved",
  "Wistful",
  "Rested / recharged",
  "Like myself"
];

const Q3 = [
  "Just enjoying it",
  "Scrolling / distracting myself",
  "Avoiding people or pulling away",
  "Hanging out or laughing with people",
  "Holding it in / acting like it doesn't matter",
  "Resting, napping, or taking it easy",
  "Snapping at people",
  "Looking for reassurance or validation",
  "Telling someone my good news",
  "Overworking / trying to be perfect",
  "Wanting to reach out",
  "Doing nothing / procrastinating",
  "Doing something I love (music, art, games, anything)",
  "Wanting to explain myself",
  "Just feeling sad",
  "Looking at old photos or messages",
  "Taking care of myself",
  "Saying thank you to someone"
];

const Q4 = [
  "I wish this feeling could last",
  "I wish someone would really get me (without me having to explain)",
  "I wish I could just rest",
  "I wish I could see or talk to them again",
  "I wish I had more control over my life",
  "I want to celebrate a little",
  "I wish someone would comfort me",
  "I wish I could undo something",
  "I wish I knew what I'm feeling or what to do next",
  "I wish I felt chosen, like I matter",
  "I wish I could stop overthinking",
  "I wish I could share this with someone",
  "I wish things felt normal, like they used to",
  "I wish I could move on or get closure",
  "I wish something fun would happen",
  "I wish I felt secure",
  "I wish I could stop caring",
  "I want to just enjoy this moment",
  "I wish I had what they have",
  "I wish I was alone"
];

// ──────────────────────────────────────────────
//  3. EMOTION MAP (option → emotions it points toward, 1 point each)
// ──────────────────────────────────────────────
const EMOTION_MAP = {
  // Q1 — What happened?
  "Honestly, I'm pretty happy today":                           ["joy","contentment","gratitude"],
  "I had a bad day / things keep going wrong":                  ["frustration","exhaustion","sadness","helplessness"],
  "I'm missing someone (or something I lost)":                  ["grief","longing","sadness"],
  "I'm excited or hopeful about something":                     ["excitement","hope","joy"],
  "I'm stressed about school, grades, or the future":           ["anxiety","fear","overwhelm"],
  "I'm sick or not feeling well":                               ["rundown","exhaustion"],
  "I got into a fight or argument (friends, family, anyone)":   ["anger","hurt","frustration"],
  "I feel left out, invisible, or disconnected":                ["loneliness","rejection","hurt"],
  "I'm feeling calm / chill":                                   ["calm","contentment"],
  "I don't know what happened, I just feel off":                ["confusion","numbness"],
  "Someone hurt me or let me down":                             ["hurt","disappointment","betrayal","anger"],
  "I feel overwhelmed":                                         ["overwhelm","anxiety"],
  "I had fun with friends":                                     ["playful","joy","connected"],
  "A friendship or relationship feels off or is drifting apart":["grief","confusion","loneliness","anxiety"],
  "I didn't sleep well":                                        ["exhaustion","rundown"],
  "I feel behind or keep comparing myself to others":           ["envy","shame","anxiety"],
  "I'm proud of myself":                                        ["pride","joy"],
  "I feel like I failed or let someone down":                   ["shame","guilt","disappointment"],
  "I got bad news or something didn't go how I hoped":          ["disappointment","sadness","fear"],
  "I'm excited but nervous":                                    ["excitement","anxiety","vulnerability"],
  "I'm worried about someone I care about":                     ["anxiety","helplessness","sadness"],
  "I feel misunderstood":                                       ["loneliness","hurt","confusion"],
  "I feel loved or cared about":                                ["connected","gratitude","joy"],
  "I'm homesick or missing how things used to be":              ["nostalgia","longing","loneliness"],
  "My body is sore or in pain":                                 ["rundown","frustration"],
  "I feel like I'm not enough":                                 ["shame","hurt"],
  "I'm dealing with change (friendship, routine, life)":        ["grief","confusion","anxiety"],
  "I feel stuck or unmotivated":                                ["helplessness","exhaustion","numbness"],
  "Something I was worried about worked out":                   ["relief","gratitude"],
  "I had an awkward or embarrassing moment":                    ["shame"],
  "I opened up to someone":                                     ["vulnerability","hope","connected"],
  "Something good happened but I feel weird about it":          ["confusion","vulnerability","relief"],
  // Q2 — What reaction are you having?
  "Happy / smiley":                          ["joy","contentment"],
  "Anxious / tight in my chest":             ["anxiety","grief"],
  "Tired / sleepy":                          ["exhaustion","rundown"],
  "I want to cry":                           ["sadness","grief","hurt"],
  "Calm / chill":                            ["calm","contentment","relief"],
  "Angry or irritated":                      ["anger","frustration"],
  "I keep replaying or overthinking it":     ["anxiety","confusion","hurt"],
  "Buzzing with excitement":                 ["excitement","joy"],
  "Drained or heavy":                        ["exhaustion","grief"],
  "Bored / meh":                             ["boredom","numbness"],
  "Numb or empty, like nothing feels fun":   ["numbness","grief","longing"],
  "Achy, sore, or headache-y":               ["rundown"],
  "Restless, on edge, or overstimulated":    ["anxiety","overwhelm","anger"],
  "Playful / silly":                         ["playful","joy"],
  "I feel embarrassed":                      ["shame"],
  "I feel guilty":                           ["guilt"],
  "Lighter / hopeful":                       ["relief","hope"],
  "Sensitive / raw":                         ["hurt","vulnerability"],
  "Conflicted (two feelings at once)":       ["confusion"],
  "Distant / I want to be alone":            ["numbness","loneliness"],
  "Like I'm pretending to be okay":          ["grief","exhaustion","loneliness"],
  "Proud":                                   ["pride","joy"],
  "Frozen / can't act":                      ["helplessness","numbness"],
  "Hungry, queasy, or just off":             ["rundown"],
  "Jealous":                                 ["envy"],
  "Like I want to disappear":                ["grief","overwhelm","numbness"],
  "Warm, grateful, or loved":                ["gratitude","connected"],
  "Wistful":                                 ["nostalgia","longing"],
  "Rested / recharged":                      ["calm","contentment"],
  "Like myself":                             ["contentment","calm"],
  // Q3 — What are you doing because of it?
  "Just enjoying it":                                     ["joy","contentment"],
  "Scrolling / distracting myself":                       ["numbness","anxiety"],
  "Avoiding people or pulling away":                      ["loneliness","numbness"],
  "Hanging out or laughing with people":                  ["playful","connected","joy"],
  "Holding it in / acting like it doesn't matter":        ["numbness","hurt","exhaustion"],
  "Resting, napping, or taking it easy":                  ["rundown","calm"],
  "Snapping at people":                                   ["anger","overwhelm"],
  "Looking for reassurance or validation":                ["anxiety","rejection","loneliness"],
  "Telling someone my good news":                         ["excitement","pride","connected"],
  "Overworking / trying to be perfect":                   ["anxiety","guilt","exhaustion"],
  "Wanting to reach out":                                 ["longing","loneliness"],
  "Doing nothing / procrastinating":                      ["helplessness","numbness","boredom"],
  "Doing something I love (music, art, games, anything)": ["joy","playful","calm"],
  "Wanting to explain myself":                            ["hurt","confusion","loneliness"],
  "Just feeling sad":                                     ["sadness"],
  "Looking at old photos or messages":                    ["nostalgia","longing"],
  "Taking care of myself":                                ["contentment","hope","calm"],
  "Saying thank you to someone":                          ["gratitude","connected"],
  // Q4 — What do you wish could happen?
  "I wish this feeling could last":                                     ["contentment","gratitude","joy"],
  "I wish someone would really get me (without me having to explain)":  ["loneliness","hurt","rejection"],
  "I wish I could just rest":                                           ["rundown","exhaustion"],
  "I wish I could see or talk to them again":                           ["longing","grief"],
  "I wish I had more control over my life":                             ["helplessness","anxiety"],
  "I want to celebrate a little":                                       ["pride","joy","playful"],
  "I wish someone would comfort me":                                    ["longing","loneliness","sadness"],
  "I wish I could undo something":                                      ["guilt"],
  "I wish I knew what I'm feeling or what to do next":                  ["confusion","helplessness"],
  "I wish I felt chosen, like I matter":                                ["rejection","loneliness","shame"],
  "I wish I could stop overthinking":                                   ["anxiety"],
  "I wish I could share this with someone":                             ["excitement","connected","longing"],
  "I wish things felt normal, like they used to":                       ["grief","longing","nostalgia"],
  "I wish I could move on or get closure":                              ["grief","longing","confusion"],
  "I wish something fun would happen":                                  ["boredom","playful","hope"],
  "I wish I felt secure":                                               ["anxiety","fear"],
  "I wish I could stop caring":                                         ["exhaustion","hurt"],
  "I want to just enjoy this moment":                                   ["calm","contentment"],
  "I wish I had what they have":                                        ["envy","longing"],
  "I wish I was alone":                                                 ["overwhelm","exhaustion"]
};

// ──────────────────────────────────────────────
//  4. KEYWORDS — for the small "Something else?" boxes only
//  If someone types in a "Something else?" box, each word or phrase
//  below that appears in what they typed adds 1 point to its emotion.
//    • Not case-sensitive, and apostrophes don't matter
//      ("can't sleep" also matches "cant sleep" and "Can’t sleep").
//    • Phrases (more than one word) are checked FIRST. Words used up by a
//      phrase don't count again ("burnt out" counts once, not as "burnt" + "out").
//    • A word ending in * matches anything that starts with it
//      ("excit*" matches excited, exciting, excitement).
//    • Each word/phrase counts once per box, and each box adds at most
//      3 points, so a long note can't take over.
//    • A word/phrase is skipped if "not", "don't", "never" etc. comes in
//      the 2 words before it ("not happy", "don't feel calm").
//    • The big journal box at the end is NOT scored with these.
//  To add one: copy a line, change the words on the left (lowercase) and
//  the emotion on the right (it must be a key in PROFILES, e.g. "joy").
//  NEVER add self-harm words here — those belong only in SAFETY below.
//  Left out on purpose: "dead", "dying", "kill" (teen slang like "I'm dead 😂"
//  means laughing), "lost" alone, "cold" alone, "period" alone, "vibes" alone.
// ──────────────────────────────────────────────
const KEYWORDS = {
  // ── happy, good stuff ──
  "happy": "joy", "happi*": "joy", "glad": "joy", "good": "joy", "great": "joy", "amazing": "joy",
  "awesome": "joy", "yay": "joy", "smil*": "joy", "cheerful": "joy", "fantastic": "joy",
  "woohoo": "joy", "good day": "joy", "best day": "joy", "good mood": "joy", "good vibes": "joy",
  "pretty good": "contentment", "not bad": "contentment", "all good": "contentment",
  "doing okay": "contentment", "satisfied": "contentment", "settled": "contentment",
  // ── calm, chill, rested ──
  "calm*": "calm", "chill*": "calm", "relax*": "calm", "peaceful": "calm", "peace": "calm",
  "at peace": "calm", "cozy": "calm", "mellow": "calm", "vibing": "calm", "laid back": "calm",
  "rested": "calm", "well rested": "calm", "recharged": "calm", "slept well": "calm",
  // ── excited, proud, grateful, hopeful ──
  "excit*": "excitement", "hyped": "excitement", "pumped": "excitement", "stoked": "excitement",
  "thrilled": "excitement", "cant wait": "excitement", "looking forward": "excitement",
  "butterflies": "excitement", "crush": "excitement", "proud": "pride", "pride": "pride",
  "accomplished": "pride", "aced": "pride", "aced my test": "pride", "aced my exam": "pride", "nailed it": "pride", "killed it": "pride",
  "slay": "pride", "slayed": "pride", "won": "pride", "passed my test": "pride",
  "got an a": "pride", "grateful": "gratitude", "thankful": "gratitude", "thanks": "gratitude",
  "thank you": "gratitude", "appreciat*": "gratitude", "blessed": "gratitude", "hope": "hope",
  "hopeful": "hope", "hoping": "hope", "optimistic": "hope", "getting better": "hope",
  "relieved": "relief", "relief": "relief", "phew": "relief", "finally over": "relief",
  "worked out": "relief",
  // ── loved, connected, fun ──
  "loved": "connected", "cared": "connected", "hug": "connected", "hugs": "connected",
  "hugged": "connected", "supported": "connected", "included": "connected", "belong": "connected",
  "understood": "connected", "hanging out": "connected", "fun": "playful", "funny": "playful",
  "laugh*": "playful", "silly": "playful", "goofy": "playful", "lol": "playful", "lmao": "playful",
  "haha*": "playful", "hehe": "playful", "had fun": "playful", "party": "playful",
  // ── body: sick, sore, sleep ──
  "sick": "rundown", "ill": "rundown", "sore": "rundown", "pain": "rundown",
  "headache*": "rundown", "ache*": "rundown", "achy": "rundown", "fever": "rundown",
  "nause*": "rundown", "cramps": "rundown", "migraine*": "rundown", "flu": "rundown",
  "have a cold": "rundown", "got a cold": "rundown", "my period": "rundown",
  "on my period": "rundown", "period cramps": "rundown", "throw up": "rundown",
  "threw up": "rundown", "vomit*": "rundown", "stomach*": "rundown", "dizzy": "rundown",
  "sore throat": "rundown", "allerg*": "rundown", "injur*": "rundown",
  "under the weather": "rundown", "hungry": "rundown", "starving": "rundown", "tired": "rundown",
  "sleepy": "rundown", "insomnia": "rundown", "cant sleep": "rundown", "didnt sleep": "rundown",
  "barely slept": "rundown", "up all night": "rundown", "all nighter": "rundown",
  "head hurts": "rundown", "stomach hurts": "rundown", "back hurts": "rundown",
  "body hurts": "rundown", "throat hurts": "rundown", "everything hurts": "rundown",
  "hurt my back": "rundown", "hurt my ankle": "rundown",
  // ── worn out ──
  "exhausted": "exhaustion", "drained": "exhaustion", "burnt out": "exhaustion",
  "burned out": "exhaustion", "burnout": "exhaustion", "worn out": "exhaustion",
  "no energy": "exhaustion", "running on empty": "exhaustion",
  "done with everything": "exhaustion",
  // ── sad, down ──
  "sad": "sadness", "sadness": "sadness", "unhappy": "sadness", "cry": "sadness",
  "crying": "sadness", "cried": "sadness", "tears": "sadness", "upset": "sadness",
  "miserable": "sadness", "lowkey sad": "sadness", "feeling down": "sadness",
  "feeling blue": "sadness", "gloomy": "sadness", "depressed": "sadness", "not okay": "sadness",
  "not ok": "sadness", "not good": "sadness", "not happy": "sadness", "bad day": "sadness",
  "awful": "sadness", "terrible": "sadness", "rough day": "exhaustion",
  // ── mad, annoyed ──
  "mad": "anger", "angry": "anger", "furious": "anger", "hate": "anger", "pissed": "anger",
  "pissed off": "anger", "rage": "anger", "fuming": "anger", "annoy*": "frustration",
  "frustrat*": "frustration", "irritat*": "frustration", "ugh": "frustration",
  "salty": "frustration", "over it": "frustration", "so done": "frustration",
  "done with this": "frustration", "fed up": "frustration", "sick of": "frustration",
  "sucks": "frustration", "unfair": "frustration", "not fair": "frustration",
  "bad mood": "frustration", "grumpy": "frustration",
  // ── worried, stressed, scared ──
  "nervous": "anxiety", "worr*": "anxiety", "anxious": "anxiety", "anxiety": "anxiety",
  "stress*": "anxiety", "stressed out": "anxiety", "panic*": "anxiety", "overthink*": "anxiety",
  "freaking out": "anxiety", "freaked out": "anxiety", "on edge": "anxiety", "tense": "anxiety",
  "uneasy": "anxiety", "panic attack": "anxiety", "spiral*": "anxiety", "restless": "anxiety",
  "pressure": "anxiety", "test": "anxiety", "exam*": "anxiety", "grades": "anxiety",
  "finals": "anxiety", "midterm*": "anxiety", "deadline*": "anxiety", "college apps": "anxiety",
  "scared": "fear", "afraid": "fear", "terrified": "fear", "scary": "fear",
  // ── too much ──
  "overwhelm*": "overwhelm", "too much": "overwhelm", "swamped": "overwhelm",
  "overloaded": "overwhelm", "cant handle": "overwhelm", "homework": "overwhelm",
  "overstimulated": "overwhelm",
  // ── lonely, left out ──
  "lonely": "loneliness", "loneliness": "loneliness", "alone": "loneliness",
  "isolated": "loneliness", "no one": "loneliness", "nobody": "loneliness",
  "invisible": "loneliness", "left out": "rejection", "ignored": "rejection",
  "ghosted": "rejection", "left on read": "rejection", "left me on read": "rejection", "rejected": "rejection",
  "rejection": "rejection", "excluded": "rejection", "not invited": "rejection",
  "dumped": "rejection",
  // ── bored ──
  "bored": "boredom", "boring": "boredom", "meh": "boredom", "nothing to do": "boredom",
  // ── guilt, embarrassed ──
  "guilt*": "guilt", "my fault": "guilt", "regret*": "guilt", "feel bad": "guilt",
  "messed up": "guilt", "screwed up": "guilt", "embarrass*": "shame", "ashamed": "shame",
  "cringe": "shame", "awkward": "shame", "humiliat*": "shame", "hate myself": "shame",
  "not good enough": "shame", "not enough": "shame", "insecure": "shame",
  // ── jealous ──
  "jealous": "envy", "envious": "envy", "envy": "envy", "fomo": "envy",
  // ── confused, lost ──
  "confus*": "confusion", "idk": "confusion", "dont know": "confusion", "unsure": "confusion",
  "not sure": "confusion", "mixed feelings": "confusion", "conflicted": "confusion",
  "feel lost": "confusion", "feeling lost": "confusion", "feel off": "confusion",
  // ── hurt (feelings) ──
  "hurt": "hurt", "hurts": "hurt", "hurt my feelings": "hurt", "feelings hurt": "hurt",
  "heartbroken": "hurt", "broke my heart": "hurt", "offended": "hurt", "bullied": "hurt",
  "betray*": "betrayal", "backstab*": "betrayal", "lied to me": "betrayal",
  "cheated on": "betrayal",
  // ── numb, empty ──
  "numb": "numbness", "empty": "numbness", "blah": "numbness", "feel nothing": "numbness",
  "dont care": "numbness",
  // ── missing, the past, loss ──
  "miss": "longing", "missing": "longing", "missed": "longing", "homesick": "longing",
  "nostalgic": "nostalgia", "good old days": "nostalgia", "used to": "nostalgia", "grief": "grief",
  "griev*": "grief", "died": "grief", "passed away": "grief", "funeral": "grief",
  "broke up": "grief", "break up": "grief", "breakup": "grief",
  // ── exposed, stuck, let down ──
  "vulnerable": "vulnerability", "exposed": "vulnerability", "opened up": "vulnerability",
  "put myself out there": "vulnerability", "hopeless": "helplessness", "helpless": "helplessness",
  "stuck": "helplessness", "trapped": "helplessness", "unmotivated": "helplessness",
  "no motivation": "helplessness", "disappoint*": "disappointment", "let down": "disappointment",
  "let me down": "disappointment", "bummed": "disappointment", "crushed": "disappointment",
  "fail*": "disappointment"
};

// Words that cancel a keyword if they come in the 2 words before it ("not happy").
// Apostrophes are ignored, so "dont" also covers "don't".
const KEYWORD_NEGATORS = ["not", "no", "never", "dont", "isnt", "wasnt", "arent", "cant",
  "didnt", "doesnt", "wont", "hardly", "barely", "aint"];

// ──────────────────────────────────────────────
//  5. EMOTION PROFILES
//  label = name shown · accent = color (hex) · description = why it makes sense
//  deeper = the feeling underneath · need = what you may need · question = journal prompt
//  The first 18 are from v1 (words unchanged; accent colors updated for v2).
//  Then the v2 emotions, then the v2.1 emotions at the bottom.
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
    description: "Contentment is a settled, satisfied feeling — the sense that right now, things are okay and you have enough. It isn't loud or bubbly. It's quieter, like sitting somewhere warm.",
    deeper: "Contentment often comes when you stop chasing for a moment and notice what's already here. It's a sign that some of your needs are being met — and that's worth honoring.",
    need: "Nothing urgent. Just permission to enjoy this without waiting for something to go wrong.",
    question: "What is helping you feel okay today? How could you make a little more room for it?"
  },
  // ── New emotions added in v2.1 ──
  joy: {
    label: "Happiness",
    accent: "#f4c430",
    description: "Happiness is that light, warm, good feeling — when something makes you smile, or the day just feels nice. It can be big and bubbly or small and quiet.",
    deeper: "Happy moments deserve attention too, not just the hard ones. They show you what fills you up — the people, places, and little things that make life feel good.",
    need: "To soak it in. You don't have to earn it or explain it. Good feelings are allowed to just be good.",
    question: "What's making you happy right now? What's one tiny way to have a little more of it this week?"
  },
  calm: {
    label: "Calm",
    accent: "#7fb8e8",
    description: "Calm is when your mind and body slow down a bit — nothing is pulling at you too hard, and you can just breathe. Chill, easy, unhurried.",
    deeper: "Feeling calm usually means your body feels safe enough to rest. It isn't boring or \"nothing\" — it's your nervous system getting a well-deserved break.",
    need: "Not much! Maybe just to notice it, and let yourself stay here a little longer without rushing to the next thing.",
    question: "What helped you feel this calm today? How could you find your way back here on a harder day?"
  },
  connected: {
    label: "Connection",
    accent: "#ef7b7b",
    description: "Connection is the cozy feeling of being close to someone — loved, cared about, or just really comfortable around them. Like you belong.",
    deeper: "Feeling connected means someone sees you, and you see them back. It's one of the things that helps people feel steady, and it's worth noticing when you have it.",
    need: "To enjoy it — and maybe let the people who make you feel this way know that they matter to you.",
    question: "Who made you feel cared about recently? What did they do, and how could you do that for someone else?"
  },
  playful: {
    label: "Playfulness",
    accent: "#00b4d8",
    description: "Playfulness is the silly, fun, lighthearted side of you — laughing with friends, being goofy, doing something just because it's fun.",
    deeper: "Play isn't only for little kids. Having fun is how you recharge, connect with people, and remember that life isn't all homework and pressure.",
    need: "More of it, honestly. Room for fun without feeling like you have to be \"productive\" first.",
    question: "When did you last laugh really hard? What were you doing, and who were you with?"
  },
  rundown: {
    label: "Run-down",
    accent: "#8aa36b",
    description: "Feeling run-down is when your body is asking for care — maybe you're sick, sore, didn't sleep, or just feel off. Your body and your feelings are connected, so this can make everything else feel heavier too.",
    deeper: "Sometimes what feels like a bad mood is really your body running low. Being tired, hungry, or unwell can make worries louder and patience shorter. That's not you being dramatic — it's just how bodies work.",
    need: "Rest, water, and something to eat. Go easy on yourself today. If you're feeling sick or in pain and it keeps going, tell a trusted adult or see a doctor — you deserve to feel better.",
    question: "What is your body asking for right now? What's one small thing you could do to take care of it?"
  },
  boredom: {
    label: "Boredom",
    accent: "#b0a8c9",
    description: "Boredom is that \"meh\" feeling when nothing seems interesting and the day kind of drags. It can feel restless and flat at the same time.",
    deeper: "Boredom is often your brain asking for something new — a little challenge, a change of scenery, or something that actually feels meaningful to you.",
    need: "A small spark. Try something different, even something tiny — a walk, a new song, a random little project.",
    question: "If you could do anything for the next hour, what would actually sound fun?"
  }
};

// ──────────────────────────────────────────────
//  6. QUESTION STEPS — text + color theme for each step
//  theme options: "lavender", "pink", "mint", "peach"
// ──────────────────────────────────────────────
const QUESTIONS = [
  { id: "q1", options: Q1, theme: "lavender", title: "What happened?",                    hint: "Select all that apply." },
  { id: "q2", options: Q2, theme: "pink",     title: "What reaction are you having?",     hint: "Notice what resonates right now." },
  { id: "q3", options: Q3, theme: "mint",     title: "What are you doing because of it?", hint: "Notice your patterns without judgment." },
  { id: "q4", options: Q4, theme: "peach",    title: "What do you wish could happen?",    hint: "Be honest with yourself." }
];

// ──────────────────────────────────────────────
//  7. WEATHER WEIGHTS — a gentle nudge, smaller than one checkbox (1 point).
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
//  8. SAFETY
//  If any SAFETY.triggerOptions is selected, OR the journal text or any
//  "Something else?" box contains any SAFETY.triggerPhrases (not
//  case-sensitive), a warm support card is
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
    "no reason to live", "better off without me", "better off dead",
    "kms", "unalive", "unalive myself", "unaliving", "unaliving myself",
    "end my life", "take my life",
    "want to disappear", "wanna disappear", "wish i was dead", "wish i were dead",
    "wish i wasn't alive", "wish i wasnt alive"
  ],
  // GENTLE CHECK — words that are often a joke ("I'm dead 😂") but could be serious.
  // These don't jump to the Need help page. The reflection shows as usual, with a
  // soft "you don't have to carry this alone" banner and a Need help button on top.
  gentleTitle: "You don't have to carry this alone.",
  gentleIntro: "Some of your words sounded heavy. Maybe you meant it as a joke, and that's okay. But if any part of it is real, there are people who want to help.",
  gentlePhrases: [
    "dead", "dying", "kill me", "killing me",
    "i give up", "giving up", "can't do this anymore", "cant do this anymore",
    "can't anymore", "cant anymore", "hate my life", "hate myself",
    "what's the point", "whats the point", "no point anymore",
    "nobody cares", "no one cares", "done with everything", "done with life"
  ]
};

// Lets the automated tests read this file. Browsers ignore this.
if (typeof module !== "undefined" && module.exports) {
  module.exports = { WEATHER, Q1, Q2, Q3, Q4, EMOTION_MAP, KEYWORDS, KEYWORD_NEGATORS, PROFILES, QUESTIONS, WEATHER_WEIGHTS, SAFETY };
}
