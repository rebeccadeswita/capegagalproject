"use client";

import { useEffect, useState, type FormEvent } from "react";
import { copy, type Lang } from "@/lib/i18n";
import { supabaseBrowser } from "@/lib/supabase";
import { Hero } from "./Hero";

type Status = "idle" | "sending" | "ok" | "dup" | "err";

export function Landing() {
  const [lang, setLang] = useState<Lang>("id");
  const [status, setStatus] = useState<Status>("idle");
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      const { error } = await supabaseBrowser()
        .from("waitlist")
        .insert({
          name: String(f.get("name") ?? "").trim(),
          email: String(f.get("email") ?? "").trim().toLowerCase(),
          goal: String(f.get("goal") ?? "").trim() || null,
          lang,
        });
      if (!error) setStatus("ok");
      else if (error.code === "23505") setStatus("dup");
      else setStatus("err");
    } catch {
      setStatus("err");
    }
  }

  return (
    <>
      <header className="top">
        <div className="wrap row">
          <a className="logo" href="#">
            <Logo />
            <span>
              cape<b>gagal</b>project
            </span>
          </a>
          <div className="lang" role="group" aria-label="Language">
            {(["id", "en"] as const).map((l) => (
              <button key={l} type="button" className={lang === l ? "on" : ""} aria-pressed={lang === l} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="wrap grid2">
            <div>
              <h1>{t.heroT}</h1>
              <p>{t.heroP}</p>
              <a className="btn p" href="#join">
                {t.join}
              </a>
            </div>
            <Hero />
          </div>
        </section>

        <section className="band">
          <div className="wrap">
            <h2>{t.how}</h2>
            <div className="steps">
              {t.steps.map(([h, p]) => (
                <div className="step" key={h}>
                  <b>{h}</b>
                  {p}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="band prize">
          <div className="wrap prizeGrid">
            <div>
              <h2>{t.prizeT}</h2>
              <p>{t.prizeP}</p>
            </div>
            <div>
              <div className="big">{t.dec}</div>
              {t.decP}
            </div>
            <div>
              <div className="big">{t.jan}</div>
              {t.janP}
            </div>
          </div>
        </section>

        <section className="band" id="join">
          <div className="wrap narrow">
            <h2>{t.formT}</h2>
            <p>{t.formP}</p>
            {status === "ok" || status === "dup" ? (
              <p className="done" role="status">
                {status === "ok" ? t.ok : t.dup}
              </p>
            ) : (
              <form onSubmit={submit}>
                <label htmlFor="name">{t.name}</label>
                <input id="name" name="name" required maxLength={80} autoComplete="name" />
                <label htmlFor="email">{t.email}</label>
                <input id="email" name="email" type="email" required maxLength={200} autoComplete="email" />
                <label htmlFor="goal">{t.goal}</label>
                <input id="goal" name="goal" maxLength={280} placeholder={t.goalPh} />
                <button className="btn p" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? t.sending : t.send}
                </button>
                {status === "err" && (
                  <p className="err" role="alert">
                    {t.err}
                  </p>
                )}
                <p className="hint">{t.privacy}</p>
              </form>
            )}
          </div>
        </section>
      </main>

      <footer className="band foot">
        <div className="wrap">© 2026 capegagalproject</div>
      </footer>
    </>
  );
}

function Logo() {
  return (
    <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
      <path d="M3 24h24" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M7 24a8 8 0 0 1 16 0" fill="#ff5a2e" />
      <path d="M15 4v5M6 8l3 3M24 8l-3 3" stroke="#ff5a2e" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}
