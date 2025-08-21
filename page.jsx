
"use client";
import React, { useState } from "react";
import "./globals.css";

export default function Page() {
  const [toast, setToast] = useState(false);
  const [toastHide, setToastHide] = useState(false);

  function handleTipClick() {
    setToast(true);
    setToastHide(false);
    setTimeout(() => setToastHide(true), 2500);
    setTimeout(() => setToast(false), 3200);
  }

  return (
    <div className="min-h-screen bg-[#F8F1E7] text-stone-900 selection:bg-orange-200">
      <Header onTipClick={handleTipClick} />
      <main>
        <Hero onTipClick={handleTipClick} />
        <SocialProof />
        <Embed />
        <About onTipClick={handleTipClick} />
        <Schedule />
        <Milestones />
        <MusicAndClips />
        <Press />
        <Newsletter />
        <Contact />
      </main>
      <Footer onTipClick={handleTipClick} />
      {toast && (
        <div className={`fixed bottom-6 right-6 rounded-xl bg-[#FF7A00] text-white px-4 py-3 shadow-lg transition-all duration-500 ease-out ${toastHide ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}>
          Thanks for supporting the stream! 💖
        </div>
      )}
    </div>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}

function Section({ id, eyebrow, title, subtitle, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      <Container>
        {eyebrow && (
          <div className="text-sm tracking-[0.2em] uppercase text-stone-500 mb-2">{eyebrow}</div>
        )}
        {title && (
          <h2 className="text-3xl sm:text-4xl font-extrabold leading-tight">{title}</h2>
        )}
        {subtitle && (
          <p className="mt-2 text-stone-700 max-w-2xl">{subtitle}</p>
        )}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

function PrimaryButton({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-base font-semibold shadow-sm transition active:translate-y-[1px] bg-[#FF7A00] text-white hover:brightness-105"
    >
      {children}
    </a>
  );
}

function GhostButton({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-base font-semibold border border-stone-300 hover:border-stone-400 hover:bg-stone-50"
    >
      {children}
    </a>
  );
}

function Header({ onTipClick }) {
  const nav = [
    { label: "Watch", href: "#watch" },
    { label: "About", href: "#about" },
    { label: "Schedule", href: "#schedule" },
    { label: "Milestones", href: "#milestones" },
    { label: "Music & Clips", href: "#music" },
    { label: "Press", href: "#press" },
    { label: "Newsletter", href: "#newsletter" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-[rgba(248,241,231,0.7)] border-b border-stone-200/70">
      <Container className="flex h-16 items-center justify-between" aria-label="Top Navigation">
        <a href="#" className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-xl" style={{ background: "linear-gradient(135deg, #FF7A00, #FFCBA4)" }} />
          <span className="font-black tracking-tight text-xl">izgonnabeMEI</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="text-sm font-medium text-stone-700 hover:text-stone-900">
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <PrimaryButton href="https://twitch.tv/izgonnabemei">Watch on Twitch</PrimaryButton>
          <PrimaryButton href="https://streamelements.com/izgonnabemei/tip" onClick={onTipClick}>Tip 💖</PrimaryButton>
        </div>
      </Container>
    </header>
  );
}

function Hero({ onTipClick }) {
  return (
    <section className="relative overflow-hidden">
      <Container className="py-16 sm:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h1 className="text-4xl sm:text-6xl font-black leading-[1.05]">
              Groovy retro vibes, <span className="whitespace-nowrap">shreddy riffs.</span>
            </h1>
            <p className="mt-4 text-lg text-stone-700 max-w-xl">
              I'm Mei (she/they) — I stream guitar-driven covers & original songs. Come hang, request a tune, and vibe with the chat.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <PrimaryButton href="https://twitch.tv/izgonnabemei">Watch Live on Twitch</PrimaryButton>
              <GhostButton href="#music">Listen & Clips</GhostButton>
              <PrimaryButton href="https://streamelements.com/izgonnabemei/tip" onClick={onTipClick}>Tip 💖</PrimaryButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function SocialProof() {
  const items = [
    { label: "Twitch Partner-ready vibes", small: "music & chill" },
    { label: "Requests welcome", small: "covers & originals" },
    { label: "Family-friendly(ish)", small: "good chaotic energy" },
  ];
  return (
    <Container>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {items.map((it, i) => (
          <div key={i} className="rounded-2xl border border-stone-200 bg-white/70 p-4 text-center">
            <div className="font-semibold">{it.label}</div>
            <div className="text-xs mt-1 text-stone-500">{it.small}</div>
          </div>
        ))}
      </div>
    </Container>
  );
}

function Embed() {
  return (
    <Section
      id="watch"
      eyebrow="Watch"
      title="Catch the stream"
      subtitle="If I'm live, the player below should load automatically. Otherwise, hit the Twitch button to follow and get notified."
    >
      <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white shadow-sm">
        <iframe
          title="Twitch Player"
          src="https://player.twitch.tv/?channel=izgonnabemei&parent=localhost&parent=izgonnabemei.com&parent=your-project.vercel.app"
          height="450"
          className="w-full"
          allowFullScreen
        />
      </div>
      <div className="mt-3 text-xs text-stone-500">
        Having trouble? Try <a href="https://twitch.tv/izgonnabemei" className="underline">watching directly on Twitch</a>.
      </div>
    </Section>
  );
}

function About({ onTipClick }) {
  return (
    <Section id="about" eyebrow="About" title="Hey, I'm Mei" subtitle="Guitarist, songwriter, and variety musician streaming on Twitch.">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
          <p className="leading-relaxed">
            I play guitar-focused covers across genres — pop, rock, indie, anime, and the occasional chaotic meme request — plus my own original songs. My community helps shape the setlist with redemptions, polls, and sub goals. Expect layered loops, lush tones, and a lot of playful banter.
          </p>
          <ul className="mt-6 space-y-2 text-stone-700">
            <li>• Song requests & live looping</li>
            <li>• Cozy, groovy retro aesthetic</li>
            <li>• Family-friendly (PG-13) energy with occasional gremlin mode</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-3">
            <PrimaryButton href="#contact">Book a show / collab</PrimaryButton>
            <GhostButton href="#newsletter">Join the newsletter</GhostButton>
          </div>
        </div>
        <div>
          <div className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <h3 className="font-bold">Tip Jar & Support</h3>
            <p className="text-sm text-stone-600 mt-1">Directly support the music and help unlock stream goals.</p>
            <div className="mt-4 grid gap-2">
              <PrimaryButton href="https://streamelements.com/izgonnabemei/tip" onClick={onTipClick}>Tip via StreamElements</PrimaryButton>
              <GhostButton href="https://ko-fi.com/">Buy me a Ko-fi</GhostButton>
            </div>
            <p className="text-xs text-stone-500 mt-3">
              Want your name on screen? Leave a message with your tip — I'll read it on stream when I'm live!
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Schedule() {
  const rows = [
    { day: "Monday", time: "—" },
    { day: "Tuesday", time: "7–10 PM PT (typical)" },
    { day: "Wednesday", time: "—" },
    { day: "Thursday", time: "7–10 PM PT (typical)" },
    { day: "Friday", time: "8–11 PM PT (varies)" },
    { day: "Saturday", time: "Afternoon pop-ups" },
    { day: "Sunday", time: "—" },
  ];
  return (
    <Section id="schedule" eyebrow="Schedule" title="Streaming times" subtitle="Times may shift week to week — follow on Twitch & Instagram Stories for updates.">
      <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-stone-50 text-stone-600 text-sm">
              <th className="px-4 py-3">Day</th>
              <th className="px-4 py-3">Time (Pacific)</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-t border-stone-100">
                <td className="px-4 py-3 font-medium">{r.day}</td>
                <td className="px-4 py-3">{r.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}

function Milestones() {
  const items = [
    { title: "Milestone 1", goal: "10 subs / $50", desc: "First 'illegal' song of the day" },
    { title: "Milestone 2", goal: "25 subs / $125", desc: "Mei plays a song blindfolded" },
    { title: "Milestone 3", goal: "40 subs / $200", desc: "Switch up the genre of a song!" },
    { title: "Milestone 4", goal: "55 subs / $275", desc: "Mei wears a mustache :3" },
    { title: "Milestone 5", goal: "70 subs / $350", desc: "Second illegal song — chosen by poll" },
    { title: "Milestone 6", goal: "90 subs / $450", desc: "Mei turns into a cat for the rest of stream" },
    { title: "Milestone 7", goal: "110 subs / $550", desc: "Surprise community choice! (we'll define this together)" },
  ];

  return (
    <Section id="milestones" eyebrow="Goals" title="Stream milestones" subtitle="Unlock fun chaos as the community supports the stream.">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((it, i) => (
          <div key={i} className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
            <div className="text-xs uppercase tracking-[0.2em] text-stone-500">{it.title}</div>
            <div className="mt-1 text-lg font-extrabold">{it.goal}</div>
            <p className="mt-2 text-stone-700">{it.desc}</p>
          </div>
        ))}
      </div>
      <div className="mt-6 text-sm text-stone-600">
        Want to contribute to the next unlock? <a className="underline" href="https://twitch.tv/izgonnabemei">Sub on Twitch</a> or use the Tip Jar above.
      </div>
    </Section>
  );
}

function MusicAndClips() {
  return (
    <Section id="music" eyebrow="Listen" title="Music & clips" subtitle="Highlights, originals, and favorite covers.">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 overflow-hidden bg-white">
          <div className="aspect-video">
            <video className="h-full w-full object-cover" controls>
              <source src="/video/feature.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
          <div className="p-4 border-t border-stone-100">
            <div className="font-semibold">Featured performance</div>
            <p className="text-sm text-stone-600">Swap in a polished clip, music video, or performance highlight.</p>
          </div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <h3 className="font-bold">Shorts & Reels</h3>
          <p className="text-sm text-stone-600 mt-1">A rotating grid of quick hits for Instagram Reels, TikTok, and YouTube Shorts.</p>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[9/16] rounded-xl bg-gradient-to-br from-orange-100 to-amber-50 border border-stone-200 grid place-items-center text-xs text-stone-500">
                Clip {i + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}

function Press() {
  return (
    <Section id="press" eyebrow="Press" title="Press Kit" subtitle="Download a complete EPK and stage plot, or preview them below.">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <h3 className="font-semibold">Downloads</h3>
          <p className="text-sm text-stone-600 mt-1">Place these files in your site’s <code>/public/files</code> folder.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <PrimaryButton href="/files/izgonnabemei_epk.pdf">Download EPK (PDF)</PrimaryButton>
            <GhostButton href="/files/izgonnabemei_stageplot.pdf">Stage Plot (PDF)</GhostButton>
          </div>
          <div className="mt-4 text-xs text-stone-500">
            Need editable versions? I can export Word/Google Doc and PNG stage plot too.
          </div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-5">
          <h3 className="font-semibold">Quick Facts</h3>
          <ul className="mt-2 space-y-2 text-sm text-stone-700">
            <li>• Location: [Your City, State]</li>
            <li>• Genre: Guitar-centric covers & originals</li>
            <li>• Live: Twitch • Requests • Looping</li>
            <li>• Contact: booking@izgonnabemei.com</li>
          </ul>
        </div>
      </div>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white">
          <div className="p-4 border-b border-stone-100 font-semibold">EPK Preview</div>
          <iframe title="EPK Preview" src="/files/izgonnabemei_epk.pdf" className="w-full h-[480px]" />
        </div>
        <div className="rounded-2xl overflow-hidden border border-stone-200 bg-white">
          <div className="p-4 border-b border-stone-100 font-semibold">Stage Plot Preview</div>
          <iframe title="Stage Plot Preview" src="/files/izgonnabemei_stageplot.pdf" className="w-full h-[480px]" />
        </div>
      </div>
    </Section>
  );
}

function Newsletter() {
  return (
    <Section id="newsletter" eyebrow="Community" title="Join the newsletter" subtitle="Monthly updates on streams, new music, and special events.">
      <div className="rounded-2xl border border-stone-200 bg-white p-6">
        <form className="grid gap-3 sm:grid-cols-[1fr_auto]" action="#" onSubmit={(e) => e.preventDefault()}>
          <input
            type="email"
            required
            placeholder="you@example.com"
            className="w-full rounded-xl border border-stone-300 bg-white px-4 py-3 outline-none focus:ring-2 focus:ring-orange-300"
          />
          <button type="submit" className="rounded-xl px-5 py-3 font-semibold bg-[#FF7A00] text-white hover:brightness-105">
            Subscribe
          </button>
        </form>
        <p className="text-xs text-stone-500 mt-3">We can wire this up to Mailchimp, Beehiiv, or your email list provider.</p>
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" eyebrow="Contact" title="Bookings & collabs" subtitle="For events, commissions, and business inquiries.">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h3 className="font-semibold">Send an email</h3>
          <p className="text-sm text-stone-600 mt-1">Tell me about your project, event date, and budget range.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <PrimaryButton href="mailto:booking@izgonnabemei.com?subject=Booking%20Inquiry%20from%20Website">booking@izgonnabemei.com</PrimaryButton>
            <GhostButton href="mailto:hello@izgonnabemei.com?subject=Hello%20from%20the%20Website">hello@izgonnabemei.com</GhostButton>
          </div>
        </div>
        <div className="rounded-2xl border border-stone-200 bg-white p-6">
          <h3 className="font-semibold">Press Kit</h3>
          <p className="text-sm text-stone-600 mt-1">Download high-res photos, a short bio, and tech specs.</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <GhostButton href="/files/izgonnabemei_epk.pdf">Download EPK (PDF)</GhostButton>
            <GhostButton href="/files/izgonnabemei_stageplot.pdf">Download Stage Plot</GhostButton>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Footer({ onTipClick }) {
  return (
    <footer className="border-t border-stone-200 bg-white/60 py-10 mt-8">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <div className="font-black text-lg">izgonnabeMEI</div>
            <p className="text-sm text-stone-600 mt-2 max-w-md">© {new Date().getFullYear()} Mei Lin — All rights reserved.</p>
          </div>
          <div className="md:text-right">
            <PrimaryButton href="https://streamelements.com/izgonnabemei/tip" onClick={onTipClick}>Tip 💖</PrimaryButton>
          </div>
        </div>
      </Container>
    </footer>
  );
}
