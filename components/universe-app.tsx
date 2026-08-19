"use client";

import { useState, type CSSProperties, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BookOpenText,
  Check,
  ChevronRight,
  Dna,
  Flame,
  Gamepad2,
  Heart,
  HeartHandshake,
  Menu,
  MessageCircle,
  Newspaper,
  Palette,
  PawPrint,
  Play,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Swords,
  WandSparkles,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { AnimatedGroup, GlowCard, PageTransition, TextEffect, TiltCard } from "@/components/motion-primitives";
import { FursonaQuiz } from "@/components/fursona-quiz";
import {
  appMeta,
  fursonas,
  gameTitles,
  gossip,
  intensityLevels,
  navItems,
  quickModules,
  species,
  type Fursona,
  type ModuleId,
} from "@/lib/data";

type Notice = { id: number; message: string } | null;

function Avatar({ fursona, size = 38 }: { fursona: Fursona; size?: number }) {
  return (
    <div className="avatar-orb" style={{ "--avatar": fursona.color, width: size, height: size } as CSSProperties} aria-hidden="true">
      <span className="avatar-face" />
    </div>
  );
}

function Sidebar({ active, setActive, heat }: { active: ModuleId; setActive: (id: ModuleId) => void; heat: number }) {
  return (
    <aside className="sidebar">
      <div className="pride-line" />
      <div className="brand">
        <div className="brand-mark">F</div>
        <div>
          <div className="brand-name">{appMeta.name}</div>
          <div className="brand-sub">Every character belongs here</div>
        </div>
      </div>
      <div className="heat-card">
        <div className="heat-head"><span>Vibe meter</span><span style={{ color: heat > 70 ? "var(--red)" : "var(--yellow)" }}>{heat}%</span></div>
        <div className="heat-track"><motion.div className="heat-fill" animate={{ width: `${heat}%` }} /></div>
        <div className="heat-copy">{heat >= 100 ? "Peak vibes. It may be time to touch grass." : heat > 72 ? "The universe is beautifully active." : "Create, chat, and explore to fill the meter."}</div>
      </div>
      <nav className="nav-list" aria-label="Main navigation">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              className={`nav-button ${active === item.id ? "active" : ""}`}
              style={{ "--accent": item.accent } as CSSProperties}
              onClick={() => setActive(item.id)}
              aria-current={active === item.id ? "page" : undefined}
            >
              <Icon aria-hidden="true" />
              <span className="nav-label">{item.label}</span>
              {item.badge && <span className="nav-badge">{item.badge}</span>}
            </button>
          );
        })}
      </nav>
      <div className="profile-mini">
        <Avatar fursona={fursonas[0]} />
        <div className="profile-text"><div className="profile-name">Zephyr</div><div className="profile-species">Arctic fox · Level 42</div></div>
        <span className="status-dot" aria-label="Online" />
      </div>
    </aside>
  );
}

function MobileChrome({ active, setActive, heat }: { active: ModuleId; setActive: (id: ModuleId) => void; heat: number }) {
  const primary = navItems.slice(0, 4);
  const current = navItems.find((item) => item.id === active) ?? navItems[0];
  return (
    <>
      <header className="mobile-header">
        <div className="brand"><div className="brand-mark">F</div><div className="brand-name">FurNiverse</div></div>
        <div className="heat-head"><Flame size={14} /><span>{heat}%</span></div>
      </header>
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {primary.map((item) => { const Icon = item.icon; return <button key={item.id} className={active === item.id ? "active" : ""} style={{ "--accent": item.accent } as CSSProperties} onClick={() => setActive(item.id)}><Icon /><span>{item.shortLabel}</span></button>; })}
        <button className={!primary.some((item) => item.id === active) ? "active" : ""} style={{ "--accent": current.accent } as CSSProperties} onClick={() => setActive(active === "hub" ? "creator" : "hub")}><Menu /><span>More</span></button>
      </nav>
    </>
  );
}

function FeatureHeader({ eyebrow, title, description, icon: Icon, action }: { eyebrow: string; title: string; description: string; icon: typeof Sparkles; action?: ReactNode }) {
  return (
    <div className="page-head">
      <div>
        <div className="eyebrow"><Icon size={13} />{eyebrow}</div>
        <h1 className="page-title">{title}</h1>
        <p className="page-description">{description}</p>
      </div>
      {action}
    </div>
  );
}

function Hub({ navigate }: { navigate: (id: ModuleId) => void }) {
  const stats = [
    { value: 5, label: "Fursonas created", icon: Palette, accent: "var(--pink)" },
    { value: 12, label: "Active relationships", icon: HeartHandshake, accent: "var(--blue)" },
    { value: 34, label: "Story events", icon: Zap, accent: "var(--violet)" },
    { value: 7, label: "Fanfics generated", icon: BookOpenText, accent: "var(--yellow)" },
  ];
  return (
    <main className="page">
      <motion.section className="hero" initial={{ opacity: 0, scale: .99 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .5 }}>
        <div className="hero-stripe" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={13} />Your universe is online</div>
          <h1><TextEffect className="gradient-text">Welcome to the FurNiverse</TextEffect></h1>
          <p>A warm, evolving world for creating characters, exploring relationships, writing new canon, and sharing the delightful chaos.</p>
          <div className="actions">
            <button className="primary-button" onClick={() => navigate("creator")}><Plus size={15} />New fursona</button>
            <button className="secondary-button" onClick={() => navigate("roulette")}><Shuffle size={15} />Surprise me</button>
          </div>
        </div>
      </motion.section>
      <AnimatedGroup className="grid stats-grid">
        {stats.map(({ value, label, icon: Icon, accent }) => <GlowCard key={label} className="stat-card" accent={accent}><div className="stat-icon" style={{ "--accent": accent } as CSSProperties}><Icon size={19} /></div><div><div className="stat-number" style={{ "--accent": accent } as CSSProperties}>{value}</div><div className="stat-label">{label}</div></div></GlowCard>)}
      </AnimatedGroup>
      <div className="grid dashboard-grid">
        <section className="card panel">
          <div className="section-head"><h2 className="section-title">Quick actions</h2><span className="eyebrow">Start anywhere</span></div>
          <div className="grid quick-grid">
            {quickModules.map(({ id, title, description, icon: Icon }) => {
              const accent = navItems.find((item) => item.id === id)?.accent ?? "var(--violet)";
              return <TiltCard key={id} className="quick-card" onClick={() => navigate(id)}><div style={{ "--accent": accent } as CSSProperties}><Icon size={20} /><h3>{title}</h3><p>{description}</p></div></TiltCard>;
            })}
          </div>
        </section>
        <section className="card panel">
          <div className="section-head"><h2 className="section-title">My fursonas</h2><button className="icon-button" onClick={() => navigate("creator")} aria-label="Create fursona"><Plus size={16} /></button></div>
          <div className="fursona-list">
            {fursonas.slice(0, 4).map((fursona) => <div className="fursona-row" key={fursona.id}><Avatar fursona={fursona} /><div className="fursona-info"><strong>{fursona.name}</strong><span>{fursona.species} · {fursona.status}</span></div><ChevronRight size={14} color="var(--dim)" /></div>)}
          </div>
        </section>
      </div>
      <section style={{ marginTop: 20 }}>
        <div className="section-head"><h2 className="section-title">Today in the FurNiverse</h2><button className="secondary-button" onClick={() => navigate("gossip")}>Read the paper <ArrowRight size={14} /></button></div>
        <AnimatedGroup className="grid gossip-grid">
          {gossip.map((story) => <GlowCard className="gossip-card" key={story.title} accent="var(--pink)"><span className="tag">{story.tag}</span><h3>{story.title}</h3><p>{story.detail}</p><div className="gossip-meta"><span>{story.time} ago</span><MessageCircle size={12} /></div></GlowCard>)}
        </AnimatedGroup>
      </section>
    </main>
  );
}

function Creator({ notify }: { notify: (message: string) => void }) {
  const [name, setName] = useState("Nova");
  const [selectedSpecies, setSpecies] = useState("Arctic fox");
  const [color, setColor] = useState("#ff4db8");
  const sliders = ["Golden retriever / mastermind", "Shy / shameless", "Himbo / strategist", "Offline / terminally online", "Romantic / menace"];
  return (
    <main className="page">
      <FeatureHeader eyebrow="Character studio" title="Create your fursona" description="Shape appearance, personality, history, wardrobe, relationships, secrets, and alternate-universe versions from one extensible profile." icon={WandSparkles} action={<button className="primary-button" onClick={() => notify(`${name} saved to your universe`)}><Check size={15} />Save character</button>} />
      <div className="grid dashboard-grid">
        <div className="grid" style={{ alignContent: "start" }}>
          <section className="card panel">
            <h2 className="section-title">Identity</h2>
            <div className="grid form-grid"><div className="field"><label htmlFor="character-name">Character name</label><input id="character-name" value={name} onChange={(event) => setName(event.target.value)} /></div><div className="field"><label htmlFor="character-pronouns">Pronouns</label><select id="character-pronouns" defaultValue="they"><option value="they">They / them</option><option value="she">She / her</option><option value="he">He / him</option><option value="custom">Custom</option></select></div></div>
            <div className="field" style={{ marginTop: 16 }}><label>Species or hybrid base</label><div className="chip-row">{species.map((item) => <button key={item} className={`chip ${selectedSpecies === item ? "selected" : ""}`} onClick={() => setSpecies(item)}>{item}</button>)}</div></div>
            <div className="grid form-grid" style={{ marginTop: 16 }}><div className="field"><label>Hybrid recipe</label><input placeholder="40% fox, 35% dragon, 25% moth" /></div><div className="field"><label>Hometown</label><input placeholder="Moonfall District" /></div></div>
          </section>
          <section className="card panel">
            <h2 className="section-title">Appearance</h2>
            <div className="grid form-grid"><div className="field"><label>Primary fur color</label><input type="color" value={color} onChange={(event) => setColor(event.target.value)} style={{ padding: 5 }} /></div><div className="field"><label>Body type</label><select><option>Soft athletic</option><option>Compact</option><option>Lean</option><option>Powerful</option><option>Custom</option></select></div><div className="field"><label>Markings, scars, tattoos</label><textarea placeholder="Describe placement, material, and story..." /></div><div className="field"><label>Outfit and accessories</label><textarea placeholder="Layered streetwear, silver ear cuffs..." /></div></div>
          </section>
          <section className="card panel">
            <h2 className="section-title">Voice and fursonality</h2>
            <div className="grid" style={{ gap: 15 }}>{sliders.map((label) => { const [left, right] = label.split(" / "); return <div className="slider-row" key={label}><span>{left}</span><input type="range" min="0" max="100" defaultValue="54" aria-label={label} /><span>{right}</span></div>; })}</div>
            <div className="field" style={{ marginTop: 18 }}><label>Power-user personality prompt</label><textarea placeholder="Describe speech patterns, values, contradictions, boundaries, humor, and motivations..." /></div>
          </section>
          <section className="card panel"><h2 className="section-title">Lore and privacy</h2><div className="grid form-grid"><div className="field"><label>Biography and occupation</label><textarea placeholder="Public backstory..." /></div><div className="field"><label>Private secrets</label><textarea placeholder="Hidden from other characters until earned..." /></div></div></section>
        </div>
        <aside className="card panel preview-card">
          <motion.div className="character-preview" key={`${name}-${color}`} initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }}>
            <div className="character-orb" style={{ "--avatar": color } as CSSProperties}><div className="character-eyes"><span className="character-eye" /><span className="character-eye" /></div></div>
            <h3>{name || "Unnamed"}</h3><p>{selectedSpecies} · draft profile</p>
            <div className="actions" style={{ marginTop: 18 }}><button className="secondary-button" onClick={() => notify("Reference-sheet generation is ready for an AI provider") }><Sparkles size={14} />Generate reference sheet</button></div>
          </motion.div>
        </aside>
      </div>
    </main>
  );
}

function CharacterPicker({ selected, toggle, max = 5 }: { selected: string[]; toggle: (id: string) => void; max?: number }) {
  return <div className="selection-list">{fursonas.map((fursona) => { const active = selected.includes(fursona.id); return <button key={fursona.id} className={`select-card ${active ? "selected" : ""}`} style={{ "--accent": fursona.color } as CSSProperties} onClick={() => (!active && selected.length >= max) ? undefined : toggle(fursona.id)}><Avatar fursona={fursona} /><div className="fursona-info"><strong>{fursona.name}</strong><span>{fursona.species}</span></div>{active && <span className="check" />}</button>; })}</div>;
}

function Lab({ mode, notify }: { mode: "genetics" | "fusion" | "roulette"; notify: (message: string) => void }) {
  const config = {
    genetics: { eyebrow: "Lineage lab", title: "Genetic Fursona Machine", description: "Blend two character profiles and preview inherited traits from childhood through adulthood.", icon: Dna, accent: "var(--red)", min: 2, max: 2, button: "Generate lineage" },
    fusion: { eyebrow: "Polymerization lab", title: "Fursona Fusion", description: "Fuse two—or a whole ensemble—into a single in-universe character while retaining traceable source traits.", icon: Sparkles, accent: "var(--green)", min: 2, max: 5, button: "Create fusion" },
    roulette: { eyebrow: "Random character lab", title: "Fursona Roulette", description: "Generate a complete editable concept, from species and markings to occupation, lore, and voice.", icon: Shuffle, accent: "var(--violet)", min: 0, max: 0, button: "Spin the roulette" },
  }[mode];
  const [selected, setSelected] = useState<string[]>(mode === "roulette" ? [] : ["zephyr", "roko"]);
  const [generated, setGenerated] = useState(false);
  const Icon = config.icon;
  const toggle = (id: string) => setSelected((current) => current.includes(id) ? (current.length > config.min ? current.filter((item) => item !== id) : current) : [...current, id]);
  const generate = () => { setGenerated(false); window.setTimeout(() => { setGenerated(true); notify(`${mode === "roulette" ? "A new concept" : "Your result"} is ready to edit`); }, 450); };
  return <main className="page"><FeatureHeader eyebrow={config.eyebrow} title={config.title} description={config.description} icon={Icon} />
    <div className="grid workspace-grid">
      {mode !== "roulette" ? <section className="card panel"><div className="section-head"><h2 className="section-title">Choose source characters</h2><span className="eyebrow">{selected.length} selected</span></div><CharacterPicker selected={selected} toggle={toggle} max={config.max} /></section> : <section className="card panel"><h2 className="section-title">Set the boundaries</h2><div className="grid form-grid"><div className="field"><label>Species pool</label><select><option>Any species</option><option>Mammals</option><option>Mythical</option><option>Aquatic</option></select></div><div className="field"><label>Energy</label><select><option>Balanced chaos</option><option>Cozy</option><option>Heroic</option><option>Unhinged</option></select></div></div><div className="field" style={{ marginTop: 16 }}><label>Must include</label><textarea placeholder="Optional traits, colors, motifs, or narrative hooks..." /></div></section>}
      <section className="card panel" style={{ display: "grid", placeItems: "center", minHeight: 390, "--accent": config.accent } as CSSProperties}>
        <AnimatePresence mode="wait">{generated ? <motion.div className="character-preview" key="result" initial={{ opacity: 0, scale: .82, rotate: -4 }} animate={{ opacity: 1, scale: 1, rotate: 0 }}><div className="character-orb" style={{ "--avatar": mode === "fusion" ? "#6bcb77" : mode === "genetics" ? "#ff6b6b" : "#c77dff" } as CSSProperties}><div className="character-eyes"><span className="character-eye" /><span className="character-eye" /></div></div><h3>{mode === "fusion" ? "Prism" : mode === "genetics" ? "Ember" : "Sola"}</h3><p>{mode === "fusion" ? "Multi-source fusion" : mode === "genetics" ? "Dragon fox · age preview 3 of 4" : "Moth kitsune · lore keeper"}</p><button className="secondary-button" style={{ marginTop: 18 }} onClick={generate}><RotateCcw size={14} />Generate again</button></motion.div> : <motion.div className="empty-state" key="empty" exit={{ opacity: 0, scale: .9 }}><div><Icon /><h3>Ready when you are</h3><p>Every output stays editable. A future AI provider can replace the deterministic preview through the prepared generation endpoint.</p><button className="primary-button" style={{ background: config.accent }} onClick={generate}><Sparkles size={15} />{config.button}</button></div></motion.div>}</AnimatePresence>
      </section>
    </div>
  </main>;
}

function Chat({ notify }: { notify: (message: string) => void }) {
  const [messages, setMessages] = useState([{ id: 1, from: fursonas[1], text: "Game night at eight? I found a new co-op campaign." }, { id: 2, from: fursonas[2], text: "I have seen the outcome. Bring snacks anyway." }, { id: 3, from: fursonas[0], text: "I’m in. Byte, please do not speedrun the tutorial again." }]);
  const [input, setInput] = useState("");
  const send = (event: FormEvent) => { event.preventDefault(); if (!input.trim()) return; setMessages((current) => [...current, { id: Date.now(), from: fursonas[0], text: input.trim() }]); setInput(""); notify("Message sent as Zephyr"); };
  return <main className="page"><FeatureHeader eyebrow="Live universe" title="FurGroup Chat" description="Talk in character, let your cast interact, and watch hidden relationship dimensions evolve over time." icon={MessageCircle} />
    <section className="card chat-shell"><div className="chat-main"><div className="messages">{messages.map((message) => { const me = message.from.id === "zephyr"; return <motion.div layout className={`message ${me ? "me" : ""}`} key={message.id}>{!me && <Avatar fursona={message.from} size={32} />}<div className="bubble">{message.text}</div></motion.div>; })}</div><form className="chat-input" onSubmit={send}><input value={input} onChange={(event) => setInput(event.target.value)} placeholder="Message as Zephyr…" aria-label="Chat message" /><button className="primary-button" type="submit"><Send size={14} />Send</button></form></div>
      <aside className="relationship-panel"><div className="section-head"><h2 className="section-title">Relationship engine</h2><ShieldCheck size={16} color="var(--green)" /></div><div className="profile-mini" style={{ margin: "0 0 18px" }}><Avatar fursona={fursonas[1]} /><div className="profile-text"><div className="profile-name">Zephyr → Roko</div><div className="profile-species">Close friends · evolving</div></div></div>{Object.entries(fursonas[1].stats).map(([label, value], index) => <div className="metric" key={label}><div className="metric-head"><span>{label}</span><span>{value}</span></div><div className="metric-track"><motion.div className="metric-fill" style={{ "--metric": ["var(--pink)", "var(--orange)", "var(--blue)", "var(--yellow)", "var(--violet)", "var(--green)"][index] } as CSSProperties} initial={{ width: 0 }} animate={{ width: `${value}%` }} /></div></div>)}</aside>
    </section></main>;
}

function Drama({ notify }: { notify: (message: string) => void }) {
  const [selected, setSelected] = useState(["zephyr", "roko"]);
  const [level, setLevel] = useState(1);
  const [generated, setGenerated] = useState(false);
  const current = intensityLevels[level];
  const toggle = (id: string) => setSelected((items) => items.includes(id) ? (items.length > 2 ? items.filter((item) => item !== id) : items) : [...items, id]);
  const lines = ["Roko posted an innocent poll. Zephyr interpreted it as a direct challenge.", "Luna located a screenshot from three months ago and quietly pinned it.", "Byte created a spreadsheet titled ‘objective facts’. Nobody asked for this.", "The group chat has split into two voice channels and one emergency meme thread."];
  return <main className="page"><FeatureHeader eyebrow="Story simulation" title="Drama Engine" description="Choose the cast, tune the intensity from normal to nuclear, and preview a structured story beat before adding it to canon." icon={Swords} />
    <div className="grid workspace-grid"><section className="card panel"><h2 className="section-title">Select the cast</h2><CharacterPicker selected={selected} toggle={toggle} /></section><section className="card panel"><h2 className="section-title">Drama intensity</h2><div className="selection-list">{intensityLevels.map((item, index) => <button key={item.label} className={`select-card ${level === index ? "selected" : ""}`} style={{ "--accent": item.color } as CSSProperties} onClick={() => setLevel(index)}><div className="stat-icon" style={{ "--accent": item.color } as CSSProperties}><Zap size={16} /></div><div className="fursona-info"><strong>{item.label}</strong><span>{item.description}</span></div>{level === index && <span className="check" />}</button>)}</div></section></div>
    <div className="actions" style={{ justifyContent: "center", margin: "20px 0" }}><button className="primary-button" style={{ background: current.color }} onClick={() => { setGenerated(true); notify(`${current.label} drama generated`); }}><Zap size={15} />Generate {current.label.toLowerCase()} drama</button></div>
    <AnimatePresence>{generated && <motion.section className="card output-card" style={{ "--accent": current.color } as CSSProperties} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }}><div className="section-head"><h2 className="section-title">Breaking: {current.label} drama</h2><span className="tag" style={{ color: current.color, borderColor: current.color }}>LIVE</span></div>{lines.slice(0, Math.min(lines.length, level + 2)).map((line, index) => <motion.div className="output-line" key={line} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .16 }}><span className="output-index">{String(index + 1).padStart(2, "0")}</span><span>{line}</span></motion.div>)}<div className="actions" style={{ marginTop: 16, justifyContent: "flex-end" }}><button className="secondary-button" onClick={() => notify("Draft added to private lore")}>Add to lore</button><button className="primary-button" onClick={() => notify("Sent to the Gossip Paper queue")}>Send to gossip</button></div></motion.section>}</AnimatePresence>
  </main>;
}

function Fanfic({ notify }: { notify: (message: string) => void }) {
  const [generated, setGenerated] = useState(false);
  return <main className="page"><FeatureHeader eyebrow="Narrative studio" title="Fanfic Engine" description="Build an AO3-style brief, generate a story draft, and promote selected events into your characters’ shared canon." icon={BookOpenText} />
    <div className="grid dashboard-grid"><section className="card panel"><h2 className="section-title">Story brief</h2><div className="grid form-grid"><div className="field"><label>Cast</label><select><option>Zephyr + Roko</option><option>Luna + Byte</option><option>Full ensemble</option></select></div><div className="field"><label>Setting</label><select><option>Neon city after midnight</option><option>Cozy mountain lodge</option><option>Space station AU</option></select></div><div className="field"><label>Length</label><select><option>Short story · 1,500 words</option><option>Scene · 700 words</option><option>Chapter · 3,000 words</option></select></div><div className="field"><label>Point of view</label><select><option>Third person limited</option><option>First person</option><option>Alternating</option></select></div></div><div className="field" style={{ marginTop: 16 }}><label>AO3-style tags</label><div className="chip-row">{["Found family", "Slow burn", "Mutual pining", "Crack treated seriously", "Canon compliant", "Hurt / comfort"].map((tag, index) => <button key={tag} className={`chip ${index < 3 ? "selected" : ""}`}>{tag}</button>)}</div></div><div className="field" style={{ marginTop: 16 }}><label>Premise</label><textarea placeholder="A game-night blackout reveals that someone has been quietly rewriting the group’s shared wiki..." /></div><button className="primary-button" style={{ marginTop: 17 }} onClick={() => { setGenerated(true); notify("Story draft generated"); }}><Sparkles size={15} />Generate story</button></section>
      <section className="card panel">{generated ? <motion.article initial={{ opacity: 0 }} animate={{ opacity: 1 }}><span className="eyebrow">Draft · 1,482 words</span><h2 style={{ font: "900 27px var(--font-display)", margin: "14px 0" }}>The Night the Wiki Remembered</h2><p className="page-description" style={{ color: "#ead9ef" }}>The lights went out at exactly 11:42, halfway through Byte’s victory speech and just before Roko could insist that the sparks were “part of the ambience.” In the dark, Zephyr’s tablet kept glowing.</p><p className="page-description" style={{ color: "#ead9ef", marginTop: 14 }}>On its screen, a new page wrote itself into existence: a memory none of them had agreed to remember.</p><div className="actions" style={{ marginTop: 22 }}><button className="secondary-button" onClick={() => notify("Story saved as a draft")}>Save draft</button><button className="primary-button" onClick={() => notify("Selected event added to canon")}>Add event to canon</button></div></motion.article> : <div className="empty-state"><div><BookOpenText /><h3>Your story appears here</h3><p>The interface is fully wired with a deterministic preview. Connect an AI provider later through the prepared server route.</p></div></div>}</section></div>
  </main>;
}

function Dating({ notify }: { notify: (message: string) => void }) {
  const [index, setIndex] = useState(1);
  const profile = fursonas[index % fursonas.length];
  const advance = (liked: boolean) => { notify(liked ? `You liked ${profile.name}` : `${profile.name} skipped for now`); setIndex((value) => (value + 1) % fursonas.length); };
  return <main className="page"><FeatureHeader eyebrow="Social discovery" title="Furry Dating" description="Discover compatible characters, compare fursonality, and open shared spaces only when everyone opts in." icon={HeartHandshake} />
    <div className="swipe-wrap"><div><motion.div key={profile.id} className="card swipe-card" style={{ "--accent": profile.color } as CSSProperties} drag="x" dragConstraints={{ left: 0, right: 0 }} onDragEnd={(_, info) => Math.abs(info.offset.x) > 90 && advance(info.offset.x > 0)} initial={{ opacity: 0, rotate: -2, y: 10 }} animate={{ opacity: 1, rotate: 0, y: 0 }} exit={{ opacity: 0 }}><div className="swipe-content"><h2>{profile.name}, 27</h2><p>{profile.species} · {profile.role}</p><p style={{ marginTop: 12 }}>{profile.bio}</p></div></motion.div><div className="swipe-actions"><button className="circle-action skip" onClick={() => advance(false)} aria-label="Skip"><X /></button><button className="circle-action like" onClick={() => advance(true)} aria-label="Like"><Heart /></button></div></div>
      <section className="card panel"><div className="section-head"><h2 className="section-title">Recent matches</h2><span className="tag">SAFE SPACE</span></div><p className="page-description">Compatibility is based on fursonality, goals, and boundaries—not a single opaque score.</p><div className="match-list" style={{ marginTop: 18 }}>{fursonas.slice(2, 5).map((item, idx) => <div className="match-row" key={item.id}><Avatar fursona={item} /><div className="fursona-info"><strong>{item.name}</strong><span>{89 - idx * 7}% compatibility · {item.status}</span></div><button className="icon-button" onClick={() => notify(`Chat request opened for ${item.name}`)}><MessageCircle size={15} /></button></div>)}</div></section>
    </div></main>;
}

function Gossip({ notify }: { notify: (message: string) => void }) {
  return <main className="page"><FeatureHeader eyebrow="Daily edition" title="The FurNiverse Dispatch" description="A playful, automatically prepared digest of yesterday’s public interactions, story beats, wins, and delightful chaos." icon={Newspaper} action={<button className="secondary-button" onClick={() => notify("Digest preferences opened")}>Digest settings</button>} />
    <section className="card panel" style={{ padding: "clamp(22px, 5vw, 50px)" }}><div className="pride-line" style={{ borderRadius: 99, marginBottom: 25 }} /><div style={{ textAlign: "center", marginBottom: 30 }}><span className="eyebrow">Sunday · Edition 042</span><h2 style={{ font: "900 clamp(34px, 6vw, 62px)/1 var(--font-display)", letterSpacing: "-.05em", margin: "10px 0" }}>Vibes, receipts & revelations</h2><p className="page-description" style={{ margin: "auto" }}>Everything your universe did while you were away—summarized with privacy-aware source controls.</p></div><div className="grid gossip-grid">{gossip.concat(gossip.slice(0, 2)).map((story, index) => <article className="gossip-card" key={`${story.title}-${index}`} style={{ borderTop: `1px solid ${["var(--red)","var(--orange)","var(--yellow)","var(--green)","var(--blue)","var(--pink)"][index]}` }}><span className="tag">{story.tag}</span><h3>{story.title}</h3><p>{story.detail}</p><div className="gossip-meta"><span>{story.time} ago</span><span>Story {String(index + 1).padStart(2,"0")}</span></div></article>)}</div></section>
  </main>;
}

function Roast({ notify }: { notify: (message: string) => void }) {
  const [target, setTarget] = useState(fursonas[1]);
  const [roast, setRoast] = useState("");
  return <main className="page"><FeatureHeader eyebrow="Friendly fire" title="FurRoast Challenge" description="Trade playful, consent-first roasts with configurable intensity and clear boundaries. No punching down, ever." icon={Flame} />
    <div className="grid workspace-grid"><section className="card panel"><h2 className="section-title">Choose your opponent</h2><div className="selection-list">{fursonas.slice(1).map((item) => <button className={`select-card ${target.id === item.id ? "selected" : ""}`} style={{ "--accent": item.color } as CSSProperties} key={item.id} onClick={() => setTarget(item)}><Avatar fursona={item} /><div className="fursona-info"><strong>{item.name}</strong><span>{item.species} · boundaries reviewed</span></div>{target.id === item.id && <span className="check" />}</button>)}</div><div className="field" style={{ marginTop: 16 }}><label>Intensity</label><input type="range" defaultValue="48" /></div><div className="actions" style={{ marginTop: 18 }}><button className="primary-button button-orange" onClick={() => { setRoast(`${target.name}, your five-year master plan has more cozy-game detours than actual milestones.`); notify("Roast generated within your boundaries"); }}><Flame size={15} />Generate roast</button></div></section>
      <section className="card panel" style={{ display: "grid", placeItems: "center" }}>{roast ? <motion.div key={roast} initial={{ opacity: 0, scale: .9 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: "center" }}><Avatar fursona={target} size={64} /><blockquote style={{ font: "800 clamp(20px, 3vw, 30px)/1.45 var(--font-display)", margin: "22px auto", maxWidth: 480 }}>“{roast}”</blockquote><div className="actions" style={{ justifyContent: "center" }}><button className="secondary-button" onClick={() => setRoast("")}><RotateCcw size={14} />Again</button><button className="primary-button" onClick={() => notify("Challenge sent")}>Send challenge</button></div></motion.div> : <div className="empty-state"><div><Flame /><h3>The stage is set</h3><p>Select a friend and an intensity. Safety rules stay active even when the jokes get spicy.</p></div></div>}</section></div>
  </main>;
}

function Quiz({ notify }: { notify: (message: string) => void }) {
  return <main className="page"><FeatureHeader eyebrow="Personality lab" title="What Kind of Furry Are You?" description="Seven questions that quietly measure pack instinct, chaos tolerance and softness, then hand you a species, your closest packmates, and the receipts." icon={PawPrint} />
    <FursonaQuiz notify={notify} />
  </main>;
}

function Games({ notify }: { notify: (message: string) => void }) {
  const icons = [Swords, Dna, Gamepad2, Sparkles, Zap, Flame];
  const colors = ["var(--red)", "var(--blue)", "var(--yellow)", "var(--green)", "var(--violet)", "var(--pink)"];
  return <main className="page"><FeatureHeader eyebrow="Playable universe" title="Fur-Games" description="Use your characters in social games and adventures, or bring a community game into the universe through a documented integration layer." icon={Gamepad2} action={<button className="primary-button button-blue" onClick={() => notify("Game creator waitlist joined")}>Create a game</button>} />
    <AnimatedGroup className="grid game-grid">{gameTitles.map((title, index) => { const Icon = icons[index]; const accent = colors[index]; return <GlowCard className="game-card" key={title} accent={accent}><div style={{ "--accent": accent, position: "relative", zIndex: 1 } as CSSProperties}><Icon size={24} /><h3>{title}</h3><p>{index < 2 ? "Playable preview with your active fursona and signature abilities." : "World and character integration is prepared for a future playable release."}</p><span className="status-pill">{index < 2 ? "PLAYABLE PREVIEW" : "COMING SOON"}</span></div><button className="secondary-button" onClick={() => notify(index < 2 ? `${title} lobby opened` : `${title} added to your watchlist`)}>{index < 2 ? <><Play size={13} />Open lobby</> : <>Watch <ArrowRight size={13} /></>}</button></GlowCard>; })}</AnimatedGroup>
  </main>;
}

export function UniverseApp() {
  const [active, setActive] = useState<ModuleId>("hub");
  const [heat, setHeat] = useState(42);
  const [notice, setNotice] = useState<Notice>(null);
  const notify = (message: string) => { const id = Date.now(); setNotice({ id, message }); window.setTimeout(() => setNotice((current) => current?.id === id ? null : current), 2600); };
  const navigate = (id: ModuleId) => { setActive(id); setHeat((value) => Math.min(100, value + 3)); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const panel = (() => {
    switch (active) {
      case "hub": return <Hub navigate={navigate} />;
      case "creator": return <Creator notify={notify} />;
      case "genetics": return <Lab mode="genetics" notify={notify} />;
      case "chat": return <Chat notify={notify} />;
      case "drama": return <Drama notify={notify} />;
      case "fanfic": return <Fanfic notify={notify} />;
      case "dating": return <Dating notify={notify} />;
      case "gossip": return <Gossip notify={notify} />;
      case "fusion": return <Lab mode="fusion" notify={notify} />;
      case "roulette": return <Lab mode="roulette" notify={notify} />;
      case "roast": return <Roast notify={notify} />;
      case "quiz": return <Quiz notify={notify} />;
      case "games": return <Games notify={notify} />;
    }
  })();
  return <div className="app-shell"><Sidebar active={active} setActive={navigate} heat={heat} /><div className="main"><MobileChrome active={active} setActive={navigate} heat={heat} /><PageTransition pageKey={active}>{panel}</PageTransition></div><AnimatePresence>{notice && <motion.div className="toast" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}><BadgeCheck size={16} color="var(--green)" />{notice.message}</motion.div>}</AnimatePresence></div>;
}
