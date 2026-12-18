"use client";

import React, { useEffect, useState } from "react";

const MEDIA_ITEMS = [
  {
    id: "demo",
    label: "01 // DEMO.GIF",
    src: "/assets/ess1.png",
    alt: "Unfoldex live workflow demo — highlighting folders and pressing Ctrl+Shift+Space",
    caption: "Highlight folders → Ctrl + Shift + Space → Peek & copy → Esc.",
  },
  {
    id: "grid",
    label: "02 // MULTI_GRID.PNG",
    src: "/assets/ess2.png",
    alt: "Unfoldex side-by-side multi-folder preview grid on Windows",
    caption: "Inspect multiple directories side-by-side without leaving your Explorer view.",
  },
  {
    id: "demo3",
    label: "01 // DEMO.GIF",
    src: "/assets/ess3.png",
    alt: "Unfoldex live workflow demo — highlighting folders and pressing Ctrl+Shift+Space",
    caption: "Highlight folders → Ctrl + Shift + Space → Peek & copy → Esc.",
  },
  {
    id: "demo4",
    label: "02 // MULTI_GRID.PNG",
    src: "/assets/ess4.png",
    alt: "Unfoldex side-by-side multi-folder preview grid on Windows",
    caption: "Inspect multiple directories side-by-side without leaving your Explorer view.",
  },
];

const HOTKEYS = [
  { action: "Navigate tiles", mouse: "Cursor / Scroll", keys: "↑ ↓ ← →" },
  { action: "Jump start / end", mouse: "—", keys: "Home / End" },
  { action: "Switch folder card", mouse: "Hover card", keys: "Tab / Shift + Tab" },
  { action: "Type-Ahead jump", mouse: "—", keys: "Type letters" },
  { action: "Enter folder in-place", mouse: "Click folder icon", keys: "Enter" },
  { action: "Copy full path", mouse: "Click file / header", keys: "Ctrl + C" },
  { action: "Copy bare name only", mouse: "Shift + Click", keys: "Ctrl + Shift + C" },
  { action: "Open externally in OS", mouse: "Right-click", keys: "Shift + Enter" },
  { action: "Back / Forward history", mouse: "Mouse Btn 4 / 5", keys: "Bksp / Shift+Bksp" },
  { action: "Clear search / Dismiss", mouse: "Click outside", keys: "Esc" },
];

export default function UnfoldexPage() {
  const [activeMedia, setActiveMedia] = useState(MEDIA_ITEMS[0]);
  const [showSmartScreen, setShowSmartScreen] = useState(false);
  const [copiedPath, setCopiedPath] = useState(false);

const [activeIdx, setActiveIdx] = useState(0);
const [isPaused, setIsPaused] = useState(false);

useEffect(() => {
  if (isPaused || MEDIA_ITEMS.length <= 1) return;
  const timer = setInterval(() => {
    setActiveIdx((prev) => (prev + 1) % MEDIA_ITEMS.length);
  }, 4500);
  return () => clearInterval(timer);
}, [isPaused]);


  const handleCopyConfig = () => {
    navigator.clipboard?.writeText("%AppData%\\Unfoldex\\config.json");
    setCopiedPath(true);
    setTimeout(() => setCopiedPath(false), 1800);
  };

  return (
    <main className="max-w-360 mx-auto space-y-6">
      {/* =========================================================
          ABOVE-THE-FOLD BENTO GRID (Matches Wireframe + Parent Site)
      ========================================================== */}
      <section className="space-y-5">
        {/* TOP ROW: Wide Name & Description (Left) + Download Card (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* TOP LEFT: Name & Flow-First Description */}
          <div className="lg:col-span-8 bg-white border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] p-6 sm:p-8 flex flex-col justify-center">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <img className="w-12  object-cover" src={"/assets/appicon.png"}></img>
              <h1 className="text-3xl sm:text-6xl font-bold tracking-tight text-[#0f172a] leading-none">
                UNFOLD<span className="text-[#0867d2]">EX</span>.
              </h1>
              {/* <span className="text-xs sm:text-sm font-bold px-2.5 py-0.5 border-2 border-[#0f172a] bg-[#facc15] rounded-md">
                WIN 10 / 11
              </span> */}
            </div>

            {/* Signature thick red bar matching parent domain */}
            <div className="h-2 w-11 bg-[#facc15] mt-3 mb-5" />

            <p className="text-base sm:text-xl font-bold text-[#0f172a] leading-snug max-w-3xl">
              Peek inside multiple folders without opening multiple windows
            </p>
            <p className="font-(family-name:--font-poppins) text-sm sm:text-base text-slate-700 mt-2.5 max-w-4xl leading-relaxed">
              Highlight folders in File Explorer, press{" "}
              <kbd className="font-(family-name:--font-space-mono) text-xs font-bold bg-slate-100 border-2 border-[#0f172a] px-1.5 py-0.5 rounded">
                Ctrl + Shift + Space
                
              </kbd>
              , inspect contents, grab paths, hit{" "}
              <kbd className="font-(family-name:--font-space-mono) text-xs font-bold bg-slate-100 border-2 border-[#0f172a] px-1.5 py-0.5 rounded">
                Esc
              </kbd>
              , and keep moving.
            </p>
          </div>

          {/* TOP RIGHT: Primary Download Card */}
          <div className="lg:col-span-4 bg-white border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] px-6 py-5 sm:px-7  flex flex-col justify-between">
            <div>
              <div className="inline-block mb-5">
                <span className="text-xs sm:text-sm font-bold tracking-wider uppercase">
                  GET UNFOLDEX
                </span>
                <div className="h-1 bg-[#22c55e] mt-1" />
              </div>

              <a
                href="https://github.com/Maurya-Karan/Unfoldex/releases/download/0.2.1.0/Unfoldex-Setup-0.2.1.0.exe"
                className="w-full flex items-center justify-between gap-2 bg-[#facc15]  text-[#0f172a] border-[3px] border-[#0f172a] rounded-xl px-4 py-3 mb-3 font-bold text-sm sm:text-base shadow-[4px_4px_0px_#0f172a] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#0f172a] active:translate-x-1 active:translate-y-1 active:shadow-[1px_1px_0px_#0f172a] transition-all"
              >
                <span>DOWNLOAD .ZIP</span> 
                <span className="opacity-30"> WINDOWS</span>

                <span className="text-lg leading-none">↓</span>
              </a>

              <div className="mt-1 flex items-center justify-between text-[11px] sm:text-xs text-slate-600">
                <span>Standalone • No installer</span>
                <a
                  href="https://github.com/Maurya-Karan/Unfoldex/releases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#3b82f6] hover:underline"
                >
                  All releases ↗
                </a>
              </div>

            </div>

            <div className=" pt-2 border-t-2 border-dashed border-slate-300">
              <button
                type="button"
                onClick={() => setShowSmartScreen((prev) => !prev)}
                className="text-xs font-bold text-[#0f172a] hover:text-[#ef4444] flex items-center justify-between w-full text-left"
              >
                <span>First-launch SmartScreen note</span>
                <span>{showSmartScreen ? "−" : "+"}</span>
              </button>

              {showSmartScreen && (
                <p className="font-(family-name:--font-poppins) text-xs text-slate-700 mt-2 leading-relaxed">
                  Unsigned indie binary. Click{" "}
                  <strong className="text-[#0f172a]">
                    More info → Run anyway
                  </strong>{" "}
                  once, or audit the Go source on GitHub.
                </p>
              )}

              

            </div>
          </div>
        </div>

        {/* BOTTOM AREA: Narrower Tall Features (Left) + Wider Media & Status (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          {/* BOTTOM LEFT: Features / Usefulness + System Specs */}

             <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onClick={() => setActiveIdx((prev) => (prev + 1) % MEDIA_ITEMS.length)}
                className="order-2 lg:order-1 lg:col-span-5  border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] p-4 sm:p-0 flex flex-col justify-between overflow-hidden cursor-pointer select-none"
              >
                <div className="relative w-full h-full min-h-70 flex-1 overflow-hidden">
                  {MEDIA_ITEMS.map((item, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <img
                        key={item.id}
                        src={item.src}
                        alt={item.alt}
                        draggable={false}
                        className={`absolute inset-0 w-full h-full object-contain transition-all duration-1000 ease-in-out ${
                          isActive
                            ? "opacity-100 scale-100 translate-y-0"
                            : "opacity-0 scale-98 translate-y-2 pointer-events-none"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>



          {/* RIGHT COLUMN: Right Middle Media Showcase + Bottom Right Status Bar */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex flex-col gap-5">
            {/* RIGHT MIDDLE: Dark Terminal Photos / GIFs Frame */}
            <div className="flex-1 -[0d1522] bg-white border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] overflow-hidden flex flex-col p-6  text-black">

                          <div>
              <div className="inline-block mb-3">
                <h2 className="text-base font-bold   tracking-wider uppercase">
                  BUILT FOR FLOW
                </h2>
                <div className="h-1 bg-[#facc15] my-1" />
              </div>

              <ul className="space-y-4.5 text-base">
                <li className="flex gap-1.5">
                  <span className="text-[#0867d2] font-bold">•</span>
                  <div>
                    <strong className=" text-base font-semibold  ">
                      View multiple folders side by side:
                    </strong>{" "}
                    <span className="font-(family-name:--font-poppins) text-slate-800">
                      Open 1, 2, or more directories in one adaptive grid, no
                      clicking back and forth.
                    </span>
                  </div>
                </li>
                <li className="flex gap-1.5">
                  <span className=" text-[#0867d2] font-bold">•</span>
                  <div>
                    <strong className=" ">
                      Inspect without losing your place:
                    </strong>{" "}
                    <span className="font-(family-name:--font-poppins) text-slate-800">
                      Drill into subfolders inside any card with independent
                      Back/Forward history. Your Explorer window stays untouched.
                    </span>
                  </div>
                </li>
                <li className="flex gap-1.5">
                  <span className="text-[#0867d2] font-bold">•</span>
                  <div>
                    <strong className="text-base  font-semibold">
                      Navigate using your keyboard:
                    </strong>{" "}
                    <span className="font-(family-name:--font-poppins) text-slate-800">
                      Start typing to find a folder, press <code>Tab</code> to switch cards, or right-click to open directly.
                    </span>
                  </div>
                </li>
                <li className="flex gap-1.5">
                  <span className="text-[#0867d2] font-bold">•</span>
                  <div>
                    <strong className="text-base  font-semibold">
                      Copy file paths or names instantly:
                    </strong>{" "}
                    <span className="font-(family-name:--font-poppins) text-slate-800">
                      Click any file or header to copy its full path, or{" "}
                      <code className="text-xs font-bold">Shift + Click</code>{" "}
                      for just the filename.
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Bottom sub-block echoing SYSTEM STACK on parent domain */}
            <div className="mt-1 ">
              {/* <div className="inline-block mb-3">

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Free to use <span className="text-[#22c55e] text-lg">•</span> Standalone executable <span className="text-[#22c55e] text-lg">•</span> Works completely offline <span className="text-[#22c55e] text-lg">•</span> No background indexing
                No Background Indexing
              </p>
                <div className="h-1 bg-[#22c55e] mt-1" />
              </div> */}
              
            </div>



           </div>

            {/* BOTTOM RIGHT: Status & Quick Action Bar (Echoes SYS.STATUS card) */}
            <div className="bg-slate-800 border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] px-5 py-4 flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 tracking-wider uppercase mb-1">
                  <span className="w-2 h-2 rounded-full bg-[#22c55e] inline-block" />
                  <span>SYS.STATUS: WIN64 LIVE • MACOS &amp; LINUX PLANNED</span>
                </div>
                <a
                  href="#details"
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-bold text-white hover:text-[#facc15] transition-colors"
                >
                  <span className="text-[#0867d2]">&gt;</span>
                  <span>./setup_and_hotkeys</span>
                  <span className="w-2.5 h-4 bg-[#facc15] inline-block animate-pulse" />
                </a>
              </div>

              <div className="flex items-center gap-3 text-xs font-bold">
                <a
                  href="https://sourceforge.net/projects/unfoldex/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#0f172a] hover:text-white border-2 border-[#0f172a] rounded-lg px-3.5 py-2 hover:bg-[#0867d2] transition-colors"
                >
                  SOURCEFORGE ↗
                </a>
                <a
                  href="https://github.com/Maurya-Karan/Unfoldex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#0f172a] hover:text-white border-2 border-[#0f172a] rounded-lg px-3.5 py-2 hover:bg-[#0867d2] transition-colors"
                >
                  GITHUB ↗
                </a>
                <a
                  href="https://github.com/Maurya-Karan/Unfoldex/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-800 text-slate-100 hover:text-white border-2 border-slate-600 rounded-lg px-3.5 py-2 hover:border-[#0867d2] transition-colors"
                >
                  ISSUES ↗
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* =========================================================
          BELOW-THE-FOLD: Compact Setup + Hotkey Map (Zero Clutter Above)
      ========================================================== */}
      <section
        id="details"
        className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-4 pb-8"
      >
        {/* 30-Second Setup & Config Card */}
        <div className="lg:col-span-5 bg-white border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] p-6 sm:p-7 flex flex-col justify-between gap-6">
          <div>
            <div className="inline-block mb-4">
              <h2 className="text-sm font-bold tracking-wider uppercase">
                QUICK SETUP
              </h2>
              <div className="h-1 bg-[#3b82f6] mt-1" />
            </div>

            <ol className="list-decimal list-inside space-y-3 font-(family-name:--font-poppins) text-sm text-slate-800">
              <li>
                Run <strong className="font-mono">Unfoldex.exe</strong> (stays
                quiet in the background).
              </li>
              <li>
                Highlight one or more folders in File Explorer and press{" "}
                <strong className="font-mono">Ctrl + Shift + Space</strong>.
              </li>
              <li>
                <strong>Auto-start with Windows (optional):</strong> Create a
                shortcut to <code className="font-mono">Unfoldex.exe</code>,
                press <code className="font-mono">Win + R</code>, open{" "}
                <code className="font-mono">shell:startup</code>, and move the
                shortcut inside.
              </li>
            </ol>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
              CUSTOMIZE HOTKEY IN CONFIG.JSON
            </p>
            <div className="bg-[#0d1522] text-slate-100 rounded-xl p-3 flex items-center justify-between gap-2 text-xs">
              <code className="truncate text-[#facc15]">
                %AppData%\Unfoldex\config.json
              </code>
              <button
                type="button"
                onClick={handleCopyConfig}
                className="bg-[#facc15] text-[#0f172a] px-2.5 py-1 rounded font-bold shrink-0 hover:bg-white transition-colors"
              >
                {copiedPath ? "COPIED" : "COPY"}
              </button>
            </div>
          </div>
        </div>

        {/* Hotkey Reference Card */}
        <div className="lg:col-span-7 bg-white border-[3px] border-[#0f172a] rounded-2xl shadow-[6px_6px_0px_#0f172a] p-6 sm:p-7 overflow-x-auto">
          <div className="inline-block mb-4">
            <h2 className="text-sm font-bold tracking-wider uppercase">
              HOTKEY REFERENCE
            </h2>
            <div className="h-1 bg-[#ef4444] mt-1" />
          </div>

          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#0f172a] text-slate-600">
                <th className="py-2 pr-3">Action</th>
                <th className="py-2 pr-3">Mouse</th>
                <th className="py-2">Keyboard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {HOTKEYS.map((row) => (
                <tr key={row.action}>
                  <td className="py-2 pr-3 font-bold text-[#0f172a]">
                    {row.action}
                  </td>
                  <td className="py-2 pr-3 font-[family-name:var(--font-poppins)] text-slate-700">
                    {row.mouse}
                  </td>
                  <td className="py-2">
                    <kbd className="bg-slate-100 border border-[#0f172a] rounded px-1.5 py-0.5 text-xs font-bold">
                      {row.keys}
                    </kbd>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="pb-4 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 px-1">
        <span>© 2026 Karan Maurya · Code licensed under <a className="cursor-external hover:font-bold hover:text-black" href="https://github.com/Maurya-Karan/Unfoldex/blob/main/LICENSE">(GPL-3.0-only)</a> </span>
        <span>Built by Karan Maurya</span>
      </footer>
    </main>
  );
}