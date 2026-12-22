"use client"

import * as React from "react"
import Image from "next/image"
import { inkCut, lead, lerp, seg, springStep } from "@/components/ui/reading-morph-card"

/**
 * Leader Morph Card — the reading-morph-card engine applied to a team card.
 *
 * Rest face (dark): full-bleed portrait, name + short role top left, a frosted
 * designation pill top right, three stats along the bottom with dividers.
 * Open face (light): the portrait insets into a rounded top frame, the name
 * travels below it and grows, the pill drops to the bottom right as a raised
 * "Close" button, the full role and bio settle in last.
 *
 * Same rules as the reference: ghost layouts are measured, every live layer
 * is driven between its two boxes from one spring, text carries dual
 * light/dark inks clipped at the frame edge, mouse-out reverses mid-flight,
 * and prefers-reduced-motion snaps between faces.
 */

export type Leader = {
  name: string
  shortRole: string
  role: string
  image: string
  bio: string[]
  tag: string
  stats: { value: string; label: string }[]
}

interface LeaderMorphCardProps {
  leader: Leader
}

type Box = { x: number; y: number; w: number; h: number }
type Geo = {
  frame: [Box, Box]
  name: [Box, Box]
  role: [Box, Box]
  btn: [Box, Box]
  stats: [Box, Box][]
  dividers: Box[]
  bio: Box
}

const R_OUT = 22
const INSET = 7
const R_IN = R_OUT - INSET
const OMEGA = 6

const css =
  ".lmc-card{position:relative;flex:none;width:100%;height:100%;max-width:100%;overflow:hidden;border-radius:22px;contain:layout paint;isolation:isolate;background:#fff;-webkit-tap-highlight-color:transparent;outline:none;box-shadow:0 28px 60px -24px rgba(8,43,76,.45),0 0 0 1px rgba(8,43,76,.08)}" +
  ".lmc-card *,.lmc-card *::before,.lmc-card *::after{box-sizing:border-box}" +
  ".lmc-card img{max-width:none}" +
  ".lmc-card:focus-visible{box-shadow:0 28px 60px -24px rgba(8,43,76,.45),0 0 0 2px #8a6b28}" +
  ".lmc-ghost{position:absolute;inset:0;visibility:hidden;pointer-events:none;display:flex;flex-direction:column}" +
  ".lmc-ghost-a{padding:22px 24px 22px;container-type:inline-size}" +
  ".lmc-ghost-a .lmc-head{display:flex;align-items:flex-start;gap:14px}" +
  ".lmc-ghost-a .lmc-headtxt{flex:1;min-width:0}" +
  ".lmc-ghost-a .lmc-gstats{margin-top:auto;display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}" +
  ".lmc-ghost-a .lmc-gstat{padding:0 10px 0 14px}" +
  ".lmc-ghost-a .lmc-gstat:first-child{padding-left:0}" +
  ".lmc-ghost-b{padding:7px;container-type:inline-size}" +
  ".lmc-ghost-b .lmc-gframe{flex:none;height:40%;min-height:120px}" +
  ".lmc-ghost-b .lmc-body{flex:1;min-height:0;display:flex;flex-direction:column;padding:16px 12px 24px}" +
  ".lmc-ghost-b .lmc-foot{display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;margin-top:auto;padding-top:16px}" +
  ".lmc-ghost-b .lmc-gstats{display:flex;gap:12px}" +
  ".lmc-ghost-b .lmc-gbtn{margin-left:auto}" +
  ".lmc-t{display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:700;letter-spacing:-.02em;line-height:1.18}" +
  ".lmc-r{display:block;font-size:12px;line-height:1.5;margin-top:4px;font-weight:600;text-transform:uppercase;letter-spacing:.08em}" +
  ".lmc-bio{display:block;font-size:13px;line-height:1.6;margin:10px 0 0;color:#4b5563}" +
  ".lmc-gs{display:inline-block;vertical-align:top}" +
  ".lmc-sv{display:block;font-size:16.5px;line-height:1.2;letter-spacing:-.01em;white-space:nowrap}" +
  ".lmc-sl{display:block;font-size:12px;line-height:1.3;margin-top:3px;white-space:nowrap}" +
  ".lmc-gbtn{flex:none;display:inline-flex;align-items:center;justify-content:center;border-radius:999px;font-size:12px;line-height:1;font-weight:700;letter-spacing:.1em;text-transform:uppercase;white-space:nowrap}" +
  ".lmc-ghost-a .lmc-gbtn{height:34px;padding:0 18px}" +
  ".lmc-ghost-b .lmc-gbtn{height:36px;padding:0 16px;font-size:11px}" +
  ".lmc-live{position:absolute;left:0;top:0;will-change:transform}" +
  ".lmc-ink>span{display:block}" +
  ".lmc-ink>.lmc-inkd{position:absolute;left:0;top:0;width:100%}" +
  ".lmc-inkl .lmc-t{color:#f6f4f0}.lmc-inkd .lmc-t{color:#082b4c}" +
  ".lmc-inkl .lmc-r{color:rgba(246,244,240,.72)}.lmc-inkd .lmc-r{color:#64748b}" +
  ".lmc-inkl .lmc-sv{color:#f6f4f0}.lmc-inkd .lmc-sv{color:#082b4c}" +
  ".lmc-inkl .lmc-sl{color:rgba(246,244,240,.62)}.lmc-inkd .lmc-sl{color:#6a6a6f}" +
  ".lmc-div{background:rgba(255,255,255,.28)}" +
  ".lmc-frame{position:absolute;left:0;top:0;overflow:hidden;background:#0a2240;z-index:0}" +
  ".lmc-photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 20%;display:block;user-select:none;-webkit-user-drag:none}" +
  ".lmc-scrim{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(6,20,35,.5) 0%,rgba(6,20,35,0) 30%,rgba(6,20,35,0) 58%,rgba(6,20,35,.78) 100%)}" +
  ".lmc-btn{position:absolute;left:0;top:0;border:0;padding:0;border-radius:999px;cursor:pointer;font:inherit;white-space:nowrap;display:grid;place-items:center;overflow:hidden;background:none;z-index:3}" +
  ".lmc-btn>.lmc-glass{position:absolute;inset:0;border-radius:inherit;background:rgba(255,255,255,.14);box-shadow:inset 0 0 0 1px rgba(255,255,255,.34),inset 0 1px 0 rgba(255,255,255,.3);-webkit-backdrop-filter:blur(12px) saturate(1.2);backdrop-filter:blur(12px) saturate(1.2)}" +
  ".lmc-btn>.lmc-solid{position:absolute;inset:0;border-radius:inherit;background:linear-gradient(180deg,#f6f6f5 0%,#dedede 100%);box-shadow:inset 0 1px 0 #fff,inset 0 0 0 1px rgba(0,0,0,.06)}" +
  ".lmc-btn>.lmc-bl{position:absolute;inset:0;display:grid;place-items:center}.lmc-btn>.lmc-bl-l{color:#fbfaf8}.lmc-btn>.lmc-bl-d{color:#082b4c}" +
  ".lmc-btn:focus-visible{outline:2px solid #8a6b28;outline-offset:2px}" +
  ".lmc-btnshadow{position:absolute;left:0;top:0;border-radius:999px;pointer-events:none;box-shadow:0 10px 22px -8px rgba(0,0,0,.35);z-index:2}" +
  "@container (max-width:340px){.lmc-ghost-a .lmc-gstats{grid-template-columns:repeat(3,auto);justify-content:space-between}.lmc-ghost-a .lmc-gstat{padding:0 0 0 10px}}"

function LeaderMorphCard({ leader }: LeaderMorphCardProps) {
  const cardRef = React.useRef<HTMLDivElement>(null)
  const ghostA = React.useRef<HTMLDivElement>(null)
  const ghostB = React.useRef<HTMLDivElement>(null)
  const live = React.useRef<{
    frame: HTMLDivElement | null
    scrim: HTMLDivElement | null
    name: HTMLDivElement | null
    role: HTMLDivElement | null
    btn: HTMLButtonElement | null
    btnShadow: HTMLDivElement | null
    glass: HTMLSpanElement | null
    solid: HTMLSpanElement | null
    labelL: HTMLSpanElement | null
    labelD: HTMLSpanElement | null
    bio: HTMLDivElement | null
    stats: (HTMLDivElement | null)[]
    dividers: (HTMLDivElement | null)[]
  }>({
    frame: null, scrim: null, name: null, role: null, btn: null, btnShadow: null,
    glass: null, solid: null, labelL: null, labelD: null, bio: null, stats: [], dividers: [],
  })
  const geo = React.useRef<Geo | null>(null)
  const anim = React.useRef({ m: 0, mv: 0, raf: 0, last: 0, reduced: false })
  const target = React.useRef({ m: 0 })

  const [hovered, setHovered] = React.useState(false)
  const [focusOpen, setFocusOpen] = React.useState(false)
  const [tapped, setTapped] = React.useState(false)
  const downPos = React.useRef<{ x: number; y: number } | null>(null)
  const isOpen = hovered || focusOpen || tapped
  const stats = leader.stats
  const bioText = leader.bio.join(" ")

  const draw = React.useCallback(() => {
    const g = geo.current
    const L = live.current
    if (!g) return
    const m = seg(anim.current.m, 0, 1)
    const mf = lead(m, 1.5)
    const mt = lead(m, 2.4)
    const mb = lead(m, 3)
    const at = (p: [Box, Box], k: number) => ({
      x: lerp(p[0].x, p[1].x, k), y: lerp(p[0].y, p[1].y, k),
      w: lerp(p[0].w, p[1].w, k), h: lerp(p[0].h, p[1].h, k),
    })
    const place = (el: HTMLElement, b: Box) => { el.style.transform = "translate3d(" + b.x + "px," + b.y + "px,0)" }
    const ink = (el: HTMLElement, b: Box, fb: number) => {
      const c = inkCut(b.y, b.h, fb)
      const l = el.children[0] as HTMLElement
      const d = el.children[1] as HTMLElement
      if (l) l.style.clipPath = "inset(0 -40px " + c[0] + "px -40px)"
      if (d) d.style.clipPath = "inset(" + c[1] + "px -40px 0 -40px)"
    }

    const f = at(g.frame, mf)
    const fb = f.y + f.h
    if (L.frame) {
      place(L.frame, f)
      L.frame.style.width = f.w + "px"
      L.frame.style.height = f.h + "px"
      L.frame.style.borderRadius = lerp(R_OUT + 1, R_IN, mf) + "px"
    }
    if (L.scrim) L.scrim.style.opacity = String(1 - seg(m, 0, 0.6) * 0.75)

    const t = at(g.name, mt)
    if (L.name) {
      place(L.name, t)
      L.name.style.width = t.w + 1 + "px"
      L.name.style.fontSize = lerp(24, 28, mt) + "px"
      ink(L.name, t, fb)
    }
    const r = at(g.role, mt)
    if (L.role) {
      place(L.role, r)
      L.role.style.width = r.w + 1 + "px"
      ink(L.role, r, fb)
    }
    const b = at(g.btn, mb)
    const cut = inkCut(b.y, b.h, fb)
    if (L.btn) {
      place(L.btn, b)
      L.btn.style.width = b.w + "px"
      L.btn.style.height = b.h + "px"
    }
    if (L.btnShadow) {
      place(L.btnShadow, b)
      L.btnShadow.style.width = b.w + "px"
      L.btnShadow.style.height = b.h + "px"
      L.btnShadow.style.opacity = String(cut[1] / Math.max(b.h, 1))
    }
    const top = "inset(0 0 " + cut[0] + "px 0)"
    const bottom = "inset(" + cut[1] + "px 0 0 0)"
    if (L.glass) L.glass.style.clipPath = top
    if (L.labelL) L.labelL.style.clipPath = top
    if (L.solid) L.solid.style.clipPath = bottom
    if (L.labelD) L.labelD.style.clipPath = bottom

    g.stats.forEach((p, i) => {
      const el = L.stats[i]
      if (!el) return
      const rr = at(p, m)
      place(el, rr)
      ink(el, rr, fb)
    })
    g.dividers.forEach((d, i) => {
      const el = L.dividers[i]
      if (!el) return
      place(el, d)
      el.style.height = d.h + "px"
      el.style.opacity = String(1 - seg(m, 0, 0.2))
    })
    const bb = seg(m, 0.84, 1)
    if (L.bio) {
      L.bio.style.transform = "translate3d(" + g.bio.x + "px," + (g.bio.y + (1 - bb) * 8) + "px,0)"
      L.bio.style.width = g.bio.w + "px"
      L.bio.style.opacity = String(bb)
    }
  }, [])

  const measure = React.useCallback(() => {
    const card = cardRef.current
    const A = ghostA.current
    const B = ghostB.current
    if (!card || !A || !B) return
    const cr = card.getBoundingClientRect()
    const r = (el: Element | null): Box => {
      if (!el) return { x: 0, y: 0, w: 0, h: 0 }
      const q = el.getBoundingClientRect()
      return { x: q.left - cr.left, y: q.top - cr.top, w: q.width, h: q.height }
    }
    const q = (root: HTMLElement, sel: string) => root.querySelector(sel)
    const qa = (root: HTMLElement, sel: string) => Array.prototype.slice.call(root.querySelectorAll(sel)) as Element[]
    geo.current = {
      frame: [{ x: -1, y: -1, w: cr.width + 2, h: cr.height + 2 }, r(q(B, ".lmc-gframe"))],
      name: [r(q(A, ".lmc-t")), r(q(B, ".lmc-t"))],
      role: [r(q(A, ".lmc-r")), r(q(B, ".lmc-r"))],
      btn: [r(q(A, ".lmc-gbtn")), r(q(B, ".lmc-gbtn"))],
      stats: qa(A, ".lmc-gs").map((sa, i) => {
        const sb = qa(B, ".lmc-gs")[i]
        return [r(sa), r(sb ?? sa)]
      }),
      dividers: qa(A, ".lmc-gdiv").map(r),
      bio: r(q(B, ".lmc-bio")),
    }
    draw()
  }, [draw])

  const kick = React.useCallback(() => {
    const st = anim.current
    if (st.raf) return
    st.last = 0
    const step = (now: number) => {
      const dt = st.last ? Math.min((now - st.last) / 1000, 1 / 30) : 1 / 60
      st.last = now
      const tg = target.current
      if (st.reduced) {
        st.m = tg.m; st.mv = 0
      } else {
        const mm = springStep(st.m, st.mv, tg.m, OMEGA, dt)
        st.m = mm[0]; st.mv = mm[1]
      }
      const settled = Math.abs(st.m - tg.m) < 5e-4 && Math.abs(st.mv) < 5e-3
      if (settled) {
        st.m = tg.m; st.mv = 0
      }
      draw()
      st.raf = settled ? 0 : requestAnimationFrame(step)
    }
    st.raf = requestAnimationFrame(step)
  }, [draw])

  React.useEffect(() => {
    target.current.m = isOpen ? 1 : 0
    kick()
  }, [isOpen, kick])

  React.useLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMq = () => { anim.current.reduced = mq.matches }
    onMq()
    mq.addEventListener("change", onMq)
    measure()
    const ro = new ResizeObserver(() => measure())
    if (cardRef.current) ro.observe(cardRef.current)
    for (const gh of [ghostA.current, ghostB.current]) {
      if (gh) gh.querySelectorAll(".lmc-t,.lmc-r,.lmc-bio,.lmc-gframe,.lmc-gbtn,.lmc-gs").forEach((el) => ro.observe(el))
    }
    let alive = true
    const onFonts = () => { if (alive) measure() }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(onFonts)
    if (document.fonts) document.fonts.addEventListener("loadingdone", onFonts)
    const st = anim.current
    return () => {
      alive = false
      ro.disconnect()
      if (document.fonts) document.fonts.removeEventListener("loadingdone", onFonts)
      mq.removeEventListener("change", onMq)
      if (st.raf) cancelAnimationFrame(st.raf)
      st.raf = 0
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure])

  React.useEffect(() => {
    if (!tapped) return
    const onDown = (e: PointerEvent) => {
      if (cardRef.current && !cardRef.current.contains(e.target as Node)) setTapped(false)
    }
    document.addEventListener("pointerdown", onDown)
    return () => document.removeEventListener("pointerdown", onDown)
  }, [tapped])

  const stop = (e: React.SyntheticEvent) => e.stopPropagation()
  const L = live.current
  const close = () => { setTapped(false); setFocusOpen(false) }
  const statBlock = (s: { value: string; label: string }) => (
    <>
      <span className="lmc-sv">{s.value}</span>
      <span className="lmc-sl">{s.label}</span>
    </>
  )

  return (
    <div
      ref={cardRef}
      className="lmc-card"
      tabIndex={0}
      role="group"
      aria-roledescription="team card"
      aria-label={leader.name + ", " + leader.shortRole}
      data-open={isOpen ? "true" : "false"}
      onPointerEnter={(e) => { if (e.pointerType === "mouse") setHovered(true) }}
      onPointerLeave={(e) => { if (e.pointerType === "mouse") setHovered(false) }}
      onPointerUp={(e) => {
        if (e.pointerType === "mouse") return
        if ((e.target as Element).closest("button")) return
        // Ignore swipe-to-scroll gestures: only a clean tap toggles.
        const d = downPos.current
        downPos.current = null
        if (d && Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return
        setTapped((v) => !v)
      }}
      onFocus={(e) => {
        let visible = false
        try { visible = (e.target as Element).matches(":focus-visible") } catch { visible = true }
        if (visible) setFocusOpen(true)
      }}
      onBlur={(e) => {
        if (!cardRef.current || !cardRef.current.contains(e.relatedTarget as Node)) setFocusOpen(false)
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") { setFocusOpen(false); setTapped(false); return }
      }}
    >
      <style>{css}</style>

      {/* Ghost faces: laid out for real, never shown, measured for the morph. */}
      <div ref={ghostA} className="lmc-ghost lmc-ghost-a" aria-hidden="true">
        <div className="lmc-head">
          <div className="lmc-headtxt">
            <span className="lmc-t" style={{ fontSize: 24 }}>{leader.name}</span>
            <span className="lmc-r">{leader.shortRole}</span>
          </div>
          <span className="lmc-gbtn">{leader.tag}</span>
        </div>
        <div className="lmc-gstats">
          {stats.map((s, i) => (
            <div key={i} style={{ position: "relative" }}>
              {i > 0 ? <span className="lmc-gdiv" style={{ position: "absolute", left: 0, top: 2, bottom: 2, width: 1 }} /> : null}
              <div className="lmc-gstat"><span className="lmc-gs">{statBlock(s)}</span></div>
            </div>
          ))}
        </div>
      </div>
      <div ref={ghostB} className="lmc-ghost lmc-ghost-b" aria-hidden="true">
        <div className="lmc-gframe" />
        <div className="lmc-body">
          <span className="lmc-t" style={{ fontSize: 28 }}>{leader.name}</span>
          <span className="lmc-r">{leader.shortRole}</span>
          <p className="lmc-bio">{bioText}</p>
          <div className="lmc-foot">
            <div className="lmc-gstats">
              {stats.map((s, i) => (
                <div key={i} className="lmc-gstat"><span className="lmc-gs">{statBlock(s)}</span></div>
              ))}
            </div>
            <span className="lmc-gbtn">Close</span>
          </div>
        </div>
      </div>

      {/* Live layers. */}
      <div className="lmc-frame" ref={(el) => { L.frame = el }}>
        <Image
          src={leader.image}
          alt=""
          aria-hidden="true"
          fill
          unoptimized
          draggable={false}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="lmc-photo"
        />
        <div className="lmc-scrim" ref={(el) => { L.scrim = el }} />
      </div>

      <div className="lmc-live lmc-ink" ref={(el) => { L.name = el }} style={{ zIndex: 2 }}>
        <span className="lmc-inkl"><span className="lmc-t" style={{ fontSize: "inherit" }}>{leader.name}</span></span>
        <span className="lmc-inkd" aria-hidden="true"><span className="lmc-t" style={{ fontSize: "inherit" }}>{leader.name}</span></span>
      </div>
      <div className="lmc-live lmc-ink" ref={(el) => { L.role = el }} style={{ zIndex: 2 }}>
        <span className="lmc-inkl"><span className="lmc-r" style={{ marginTop: 0 }}>{leader.shortRole}</span></span>
        <span className="lmc-inkd" aria-hidden="true"><span className="lmc-r" style={{ marginTop: 0 }}>{leader.shortRole}</span></span>
      </div>
      <div className="lmc-live lmc-bio" ref={(el) => { L.bio = el }} style={{ margin: 0, opacity: 0, zIndex: 1 }}>{bioText}</div>
      {stats.map((s, i) => (
        <div key={i} className="lmc-live lmc-ink" ref={(el) => { L.stats[i] = el }} style={{ zIndex: 2 }}>
          <span className="lmc-inkl">{statBlock(s)}</span>
          <span className="lmc-inkd" aria-hidden="true">{statBlock(s)}</span>
        </div>
      ))}
      {stats.slice(1).map((_, i) => (
        <div key={i} className="lmc-live lmc-div" ref={(el) => { L.dividers[i] = el }} style={{ width: 1, zIndex: 2 }} aria-hidden="true" />
      ))}
      <div className="lmc-btnshadow" ref={(el) => { L.btnShadow = el }} aria-hidden="true" />
      <button
        type="button"
        className="lmc-btn"
        ref={(el) => { L.btn = el }}
        aria-label={isOpen ? "Close profile" : "Open profile"}
        onClick={() => { if (isOpen) close() }}
        onPointerUp={stop}
      >
        <span className="lmc-glass" ref={(el) => { L.glass = el }} />
        <span className="lmc-solid" ref={(el) => { L.solid = el }} />
        <span className="lmc-bl lmc-bl-l" ref={(el) => { L.labelL = el }}>{leader.tag}</span>
        <span className="lmc-bl lmc-bl-d" ref={(el) => { L.labelD = el }} aria-hidden="true">Close</span>
      </button>
    </div>
  )
}

export function LeadershipTeam({ team }: { team: Leader[] }) {
  return (
    <div className="grid items-start gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
      {team.map((m) => (
        <div key={m.name} className="h-[660px] sm:h-[680px]">
          <LeaderMorphCard leader={m} />
        </div>
      ))}
    </div>
  )
}
