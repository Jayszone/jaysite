// Views That Don’t Sell: reconstructed demonstration data. Everything here is the author's recollection, an illustration or a
// hypothesis. Timings are approximate. The original advertisement is not available for independent analysis, and its
// production method has not been verified. No line below is a verbatim quote.

export type Kind = "fact" | "interpretation" | "hypothesis";
export type Tier = "review" | "contextual" | "optional";
export const TIER: Record<Tier, { label: string; note: string }> = {
  review: { label: "Potential policy issue requiring review", note: "May relate to advertising policy. A human reviewer decides." },
  contextual: { label: "Contextual concern requiring human judgment", note: "Not a violation in itself. Depends on how it is used." },
  optional: { label: "Optional creative recommendation", note: "A suggestion to test, not a requirement." },
};
export type Obs = { id: string; kind: Kind; text: string; evidence: string; uncertainty: string; tier?: Tier; next?: string };
export type Scene = {
  id: string; n: number; start: number; end: number; title: string; art: string; description: string; purpose: string; emotion: string;
  product: "none" | "implied" | "visible"; relevance: string; narration: string; obs: Obs[];
};

export const DURATION = 240; // "approximately four minutes"
export const SCENES: Scene[] = [
  { id: "S1", n: 1, start: 0, end: 40, title: "A family prepares for a photograph", art: "exclusion", emotion: "Anticipation", product: "none",
    description: "A family gathers in a living room and arranges itself for a photograph.", purpose: "Emotional hook. Sets up a family and what is about to go wrong.", relevance: "None visible. No product, brand or category cue.",
    narration: "A family gets ready for a photograph.",
    obs: [
      { id: "S1a", kind: "fact", text: "No product, brand or product category appears in this scene.", evidence: "Reconstruction from the author’s viewing.", uncertainty: "Low." },
      { id: "S1b", kind: "interpretation", text: "The scene works as an emotional hook. It gives no reason yet to think this is an advertisement for anything.", evidence: "Narrative structure of the scene.", uncertainty: "Medium." },
      { id: "S1c", kind: "hypothesis", text: "Viewers with no interest in the eventual category have little reason to stay, so anyone who does may be staying for the story.", evidence: "None yet. Needs campaign data.", uncertainty: "High.", next: "Test a version that signals the category in the first seconds." },
    ] },
  { id: "S2", n: 2, start: 40, end: 75, title: "A child stands apart", art: "time", emotion: "Hurt", product: "none",
    description: "One child is left outside the photograph.", purpose: "Builds sympathy and sets the story’s central wound.", relevance: "None visible.",
    narration: "One child stands apart from the photograph.",
    obs: [
      { id: "S2a", kind: "fact", text: "Still no product or brand about 75 seconds in.", evidence: "Reconstruction from the author’s viewing.", uncertainty: "Low." },
      { id: "S2b", kind: "interpretation", text: "The storyline depicts exclusion and discrimination. Depiction alone is not a policy problem. Whether it is used to exploit emotion is a judgment for a person.", evidence: "Scene content, as recalled.", uncertainty: "High.", tier: "contextual" },
    ] },
  { id: "S3", n: 3, start: 75, end: 120, title: "Years pass and the family drifts apart", art: "reunion", emotion: "Distance", product: "none",
    description: "Time passes. The family is estranged.", purpose: "Bridges the story to adulthood and raises the cost of the rift.", relevance: "None visible.",
    narration: "Years later, the family is still apart.",
    obs: [
      { id: "S3a", kind: "hypothesis", text: "Every scene before the product asks the viewer to spend attention without knowing what is being advertised.", evidence: "Scene sequence.", uncertainty: "Medium.", tier: "optional", next: "Test an opening that names the product within five seconds." },
      { id: "S3b", kind: "hypothesis", text: "Fear and sadness are strong reasons to keep watching. They are not evidence of interest in buying.", evidence: "None. Needs campaign data.", uncertainty: "High." },
    ] },
  { id: "S4", n: 4, start: 120, end: 180, title: "A hospital waiting area", art: "emergency", emotion: "Fear", product: "none",
    description: "A relative is in hospital. Relatives wait.", purpose: "Raises the stakes and the urgency. The longest scene before the product.", relevance: "None visible, but sets a health frame.",
    narration: "A relative is in hospital after a heart emergency.",
    obs: [
      { id: "S4a", kind: "fact", text: "A cardiac emergency is dramatized before any product appears, and the product has still not appeared at 3:00.", evidence: "Reconstruction from the author’s viewing.", uncertainty: "Medium." },
      { id: "S4b", kind: "interpretation", text: "Introducing a serious health event first could prime a viewer to read what follows as a remedy.", evidence: "Order of scenes.", uncertainty: "Medium.", tier: "contextual", next: "Have a reviewer check whether the story implies the product addresses the condition." },
      { id: "S4c", kind: "interpretation", text: "The commercial purpose of the advertisement is not apparent for roughly the first three minutes.", evidence: "The author’s recollection.", uncertainty: "Medium." },
    ] },
  { id: "S5", n: 5, start: 180, end: 205, title: "A supplement bottle enters the story", art: "product", emotion: "Reassurance", product: "visible", relevance: "First product and brand appearance. First understandable value proposition.",
    description: "A supplement is introduced into the story.", purpose: "Introduces the product and its promise.", narration: "The supplement is introduced.",
    obs: [
      { id: "S5a", kind: "fact", text: "The product and brand first appear here, about 3:00 in.", evidence: "Reconstruction from the author’s viewing.", uncertainty: "Medium. Timing is recalled." },
      { id: "S5b", kind: "interpretation", text: "Placing the product right after a hospital storyline could imply it helps with heart conditions. The link is implied, not stated.", evidence: "Order and proximity of scenes.", uncertainty: "High.", tier: "review", next: "Check any health statement against substantiation and the policies in the source list." },
    ] },
  { id: "S6", n: 6, start: 205, end: 240, title: "Reconciliation and the product message", art: "table", emotion: "Warmth", product: "visible", relevance: "Calls to action and offers. Product tied to the happy ending.",
    description: "The family comes together. A commercial message follows.", purpose: "Resolves the story and asks for the sale.", narration: "The family reconciles. The offer is presented.",
    obs: [
      { id: "S6a", kind: "fact", text: "A call to action appears in this scene.", evidence: "Reconstruction from the author’s viewing.", uncertainty: "Medium. Exact time is recalled." },
      { id: "S6b", kind: "interpretation", text: "Pairing the product with the reconciliation could suggest the product contributed to the outcome.", evidence: "Scene pairing.", uncertainty: "High.", tier: "review", next: "Remove any implication that the product caused the story’s outcome." },
      { id: "S6c", kind: "hypothesis", text: "Viewers who reach this scene may include curious or upset viewers as well as likely buyers. Watch time alone cannot separate them.", evidence: "None. Needs campaign data.", uncertainty: "High." },
    ] },
];

export const MARKERS = { firstProduct: 180, firstBrand: 180, firstValueProp: 190, firstCta: 215 };
export const SOURCE_NOTE = "Reconstruction from the author’s firsthand observation. The original advertisement is not available for independent analysis, and whether it was AI-generated has not been verified. Timings are approximate.";

export const sceneAt = (t: number) => SCENES.find((s) => t >= s.start && t < s.end) ?? SCENES[SCENES.length - 1];
export const fmt = (t: number) => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

// ---------- audience archetypes ----------
export type Archetype = { blurb?: string; context?: string; goal?: string;  id: string; name: string; familiarity: "none" | "some" | "high"; motivation: "routine" | "curious" | "bargain" | "none"; interests: "cardio" | "wellness" | "other"; price: "low" | "mid" | "high"; brand: "unknown" | "known"; stage: "unaware" | "considering" | "ready" };
export const PRESETS: Archetype[] = [
  { id: "shopper", name: "Category shopper", blurb: "Already buys supplements and compares brands.", context: "Shopping for a daily routine.", goal: "Wants to know what is different about this one.", familiarity: "high", motivation: "routine", interests: "cardio", price: "mid", brand: "known", stage: "ready" },
  { id: "curious", name: "Curious newcomer", blurb: "Doesn’t know the category. Stopped for the story.", context: "Watching a comedy video.", goal: "Neither looking for nor against a purchase.", familiarity: "none", motivation: "curious", interests: "wellness", price: "mid", brand: "unknown", stage: "unaware" },
  { id: "price", name: "Value-conscious shopper", blurb: "Compares prices and waits for an offer.", context: "Checking cost before anything else.", goal: "Wants a clear offer and a fair price.", familiarity: "some", motivation: "bargain", interests: "wellness", price: "high", brand: "unknown", stage: "considering" },
  { id: "low", name: "Low-relevance viewer", blurb: "Has no need for the product.", context: "Passing through a video break.", goal: "No purchase intent.", familiarity: "none", motivation: "none", interests: "other", price: "mid", brand: "unknown", stage: "unaware" },
];
export const QUESTIONS = ["What is being advertised?", "When does the product become understandable?", "What is the main value proposition?", "What might motivate me to keep watching?", "What could reduce my trust?", "What remains unclear?", "What alternative direction is worth testing?"] as const;

export function interpret(a: Archetype): Record<(typeof QUESTIONS)[number], string> {
  const relevant = a.interests !== "other";
  const stays = a.motivation === "curious" || a.motivation === "none" ? "the story itself" : "a possible link to something they already care about";
  return {
    "What is being advertised?": a.familiarity === "high" && a.stage !== "unaware"
      ? "Nothing says so for about three minutes. A category shopper may suspect a wellness product from the heart-health storyline, but the ad doesn’t confirm it until the product appears."
      : "Nothing in the first three minutes says. This viewer would likely read it as a drama until the product appears.",
    "When does the product become understandable?": `Around ${fmt(MARKERS.firstProduct)}, about ${Math.round((MARKERS.firstProduct / DURATION) * 100)}% of the way through. A viewer who leaves earlier never learns what was for sale.`,
    "What is the main value proposition?": relevant ? "Likely some form of heart or wellness support, inferred from the story. Whether the ad states it directly is something to check, not assume." : "Unclear. Nothing earlier ties the product to a need this viewer has.",
    "What might motivate me to keep watching?": a.motivation === "none" ? "Little. If they stay, it is probably the story or the wish to see how it ends." : a.motivation === "curious" ? "Curiosity about the family story. That is attention, and it may not become interest in the product." : a.motivation === "bargain" ? "A reason to expect an offer. Nothing before the product signals one." : `Recognition of a routine they already have, plus ${stays}.`,
    "What could reduce my trust?": relevant && a.stage !== "unaware" ? "A health emergency presented right before a product. If the link feels implied, it can read as pressure, and some viewers will look for evidence." : "A long emotional build with no product, followed by a sale. It can feel like the story was a way in.",
    "What remains unclear?": a.price === "high" ? "Price, what is included, and how it compares with cheaper options. None of that appears before the product scene." : a.brand === "known" ? "Whether this is the brand they know, and what has changed." : "Who the company is, what the product is for, and what the evidence is.",
    "What alternative direction is worth testing?": a.familiarity === "high" ? "Product-led: say what it is early, then use the story as proof of a routine." : a.motivation === "curious" || a.motivation === "none" ? "Revised storytelling: keep the human story, name the product in the first seconds, and cut anything that implies a medical outcome." : "Lifestyle-led: an everyday-wellness story with the product in view from the start and the offer stated plainly.",
  };
}

// ---------- creative alternatives ----------
export type Variant = { id: "A" | "B" | "C"; name: string; label: string; rationale: string; audience: string; duration: string; placement: string; cta: string; hypothesis: string; claims: string[]; script: [string, string][]; board: { t: string; art: string; text: string; product: boolean }[] };
export const VARIANTS: Variant[] = [
  { id: "A", name: "Product-led", label: "A", rationale: "Say what it is in the first five seconds. Spend the rest on the single reason to consider it, kept to what can be substantiated.", audience: "Category shoppers and people already comparing options.", duration: "30 seconds",
    placement: "On screen from 0:02 to the end. Brand in the first three seconds.", cta: "Visible from 0:20. “Learn more” leading to a page that repeats the same facts.", hypothesis: "Introducing the product within five seconds improves product awareness and incremental conversions without lowering viewer satisfaction.",
    claims: ["Any statement about what the product does for the body", "Ingredient and dose statements", "“Aged” and “odorless” attributes", "Offer terms and prices"],
    script: [["0:00", "A hand sets the product on a kitchen counter. [Product name]. [One-line description: verify against the label.]"], ["0:08", "Voice: “[Substantiated benefit statement. Verify before use.]”"], ["0:20", "On-screen: [offer terms, exactly as on the landing page]. Call to action."]],
    board: [{ t: "0:00", art: "product", text: "Product on the counter, name on screen", product: true }, { t: "0:08", art: "table", text: "Everyday use, no medical framing", product: true }, { t: "0:20", art: "offer", text: "Offer and call to action", product: true }] },
  { id: "B", name: "Lifestyle-led", label: "B", rationale: "A human story about everyday routines. The product is part of the routine and nothing in the story suggests it treats or prevents a condition.", audience: "Curious, unfamiliar consumers who respond to everyday scenes.", duration: "45 seconds",
    placement: "First seen at 0:06 as part of the morning routine. Named at 0:10.", cta: "Visible from 0:35. “See what’s in it” leading to ingredients and evidence.", hypothesis: "A lifestyle story with an early product cue improves relevant engagement and incremental conversions per dollar compared with the original.",
    claims: ["Any statement about heart, circulation or energy", "“Routine” framing that could imply a health outcome", "Testimonial wording, if used", "Ingredient claims"],
    script: [["0:00", "A morning kitchen. Someone sets out a small habit routine."], ["0:06", "The product sits beside the routine. [Product name.]"], ["0:25", "Voice: “[Plain description of what it is. Verify.]”"], ["0:35", "Call to action. [Offer terms, as on the page.]"]],
    board: [{ t: "0:00", art: "time", text: "Morning routine, warm light", product: false }, { t: "0:06", art: "product", text: "Product enters as part of the routine", product: true }, { t: "0:35", art: "offer", text: "Plain offer and call to action", product: true }] },
  { id: "C", name: "Revised storytelling", label: "C", rationale: "Keep what emotional storytelling does well. Introduce the product early, shorten the story, and remove any link between a medical event and the product.", audience: "Viewers who responded to the original story.", duration: "90 seconds",
    placement: "Named at 0:05, shown in use at 0:50, never placed next to a medical event.", cta: "Visible from 1:20. Neutral language, no outcome promised.", hypothesis: "Keeping a shorter story with early product introduction preserves viewer satisfaction while improving product awareness.",
    claims: ["Whether the story implies the product addresses any condition", "Any health statement near the product", "Testimonials", "Offer terms"],
    script: [["0:00", "Open on a family table. A short line names the product and what it is. [Verify.]"], ["0:15", "A brief story of two people reconnecting. No medical event."], ["0:50", "The product appears in an ordinary moment. Plain description."], ["1:20", "Call to action and offer terms."]],
    board: [{ t: "0:00", art: "table", text: "Family table, product named", product: true }, { t: "0:15", art: "reunion", text: "Short reconnection story, no medical event", product: false }, { t: "1:20", art: "offer", text: "Call to action", product: true }] },
];

export const SOURCES: [string, string, string][] = [
  ["Google Ads Help: About Asset studio", "https://support.google.com/google-ads/answer/16456563", "Describes Asset studio as a place to create, edit, manage and share campaign assets with generative AI. Google notes generated assets are not guaranteed to be approved under Ads policy."],
  ["Google blog: Generate and scale creative assets in Asset Studio", "https://blog.google/products/ads-commerce/generate-creative-assets-google-ai-asset-studio/", "Google’s announcement of Asset Studio tools."],
  ["Google Ads Help: About YouTube ads and view metrics", "https://support.google.com/google-ads/answer/2375431", "Defines views, view rate and engagements, and lists conversion metrics separately. Basis for saying Google already distinguishes engagement from conversions."],
  ["Gemini API: Video understanding", "https://ai.google.dev/gemini-api/docs/video-understanding", "Video input to Gemini, timestamp references in MM:SS, File API and inline limits, default 1 frame per second. Model names change, so check the live page."],
  ["Gemini API: Generate videos with Veo", "https://ai.google.dev/gemini-api/docs/veo", "Veo video generation. One cached version of this documentation states some Veo 3.1 preview models were retired, so check the live page. Not used in this project."],
  ["Google Ads policy: Healthcare and medicines", "https://support.google.com/adspolicy/answer/176031", "Policy context for health claims and supplements. Not applied automatically to any ad here."],
  ["Google Ads policy: Unreliable claims", "https://support.google.com/adspolicy/answer/15936857", "Policy context for misleading information. Not applied automatically to any ad here."],
  ["Product page supplied by the author", "https://resilia.shop/products/resilia-aged-odorless-garlic", "Read 2026-12-07. The page makes health statements marked with a dagger. I cannot confirm the advertisement in this project was made or approved by that company, and no finding here is about the company."],
];

// ---------- research: what each synthetic participant might say about a scene. Templated, not model output. ----------
export const SCENE_QS = ["What is being advertised?", "What has captured your attention?", "What is unclear?", "Does this message establish trust?", "What would you want to know next?"] as const;
type SQ = Record<(typeof SCENE_QS)[number], string>;
export const SCENE_ANS: Record<string, { pre: SQ; post: SQ }> = {
  shopper: {
    pre: { "What is being advertised?": "Nothing yet. I suspect something in the wellness space, but the story hasn’t said.", "What has captured your attention?": "The family story. It’s well told, but I keep waiting for the point.", "What is unclear?": "What I’m being offered, and why this story is attached to it.", "Does this message establish trust?": "Not yet. A long story with no product makes me look for the catch.", "What would you want to know next?": "What the product is and what it costs." },
    post: { "What is being advertised?": "A supplement. Now I know what it is.", "What has captured your attention?": "The product, finally, and whether it’s for what I already take.", "What is unclear?": "What it does in plain terms, and how it differs from what I buy now.", "Does this message establish trust?": "Mixed. The story made me feel something, but I want facts before I buy.", "What would you want to know next?": "The ingredients, the dose and independent evidence." } },
  curious: {
    pre: { "What is being advertised?": "No idea yet. It feels like a short film.", "What has captured your attention?": "Wanting to know what happens to the child and the family.", "What is unclear?": "Why I’m watching this at all.", "Does this message establish trust?": "Neutral. It’s emotional, but I’m not being asked for anything yet.", "What would you want to know next?": "How the story ends." },
    post: { "What is being advertised?": "A supplement, tied to the story.", "What has captured your attention?": "The shift from story to sale. It feels abrupt.", "What is unclear?": "Whether the product has anything to do with what I just watched.", "Does this message establish trust?": "Lower. The story earned my attention, and now it’s selling.", "What would you want to know next?": "Whether the story was real." } },
  price: {
    pre: { "What is being advertised?": "Nothing yet.", "What has captured your attention?": "The story, though I’m aware of how long this ad has been running.", "What is unclear?": "Whether there’s an offer at the end.", "Does this message establish trust?": "Neutral so far.", "What would you want to know next?": "What it costs." },
    post: { "What is being advertised?": "A supplement.", "What has captured your attention?": "Any price, discount or offer.", "What is unclear?": "What I get for the money, and how it compares with cheaper options.", "Does this message establish trust?": "It depends on the offer terms being clear.", "What would you want to know next?": "Price, what’s included and the return policy." } },
  low: {
    pre: { "What is being advertised?": "Nothing yet. I’m following the family conflict, not evaluating a product.", "What has captured your attention?": "The family conflict.", "What is unclear?": "Nothing. It’s a story.", "Does this message establish trust?": "Not relevant yet.", "What would you want to know next?": "How it ends." },
    post: { "What is being advertised?": "A supplement, which I’m not looking for.", "What has captured your attention?": "Nothing about the product.", "What is unclear?": "Why this was shown to me.", "Does this message establish trust?": "Low. It doesn’t connect to anything I need.", "What would you want to know next?": "Nothing. I’d likely move on." } },
};
export const sceneAnswers = (archetypeId: string, sceneStart: number) => SCENE_ANS[archetypeId]?.[sceneStart >= MARKERS.firstProduct ? "post" : "pre"];
