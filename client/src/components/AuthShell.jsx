import { CheckCircle2, Sparkles } from 'lucide-react';
import authTheme from '../assets/auth-ai-theme.png';

const AuthShell = ({ children, eyebrow, title, description, highlights, footer }) => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 px-4 py-6 text-white sm:px-6 lg:px-8">
      <img
        src={authTheme}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_12%,rgba(139,92,246,0.34),transparent_30%),linear-gradient(115deg,rgba(2,6,23,0.98)_0%,rgba(2,6,23,0.9)_38%,rgba(15,23,42,0.58)_100%)]" />

      <div className="relative z-10 mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-7xl items-center">
        <div className="grid w-full overflow-hidden rounded-[2rem] border border-white/15 bg-white/[0.06] shadow-[0_32px_100px_rgba(0,0,0,0.42)] backdrop-blur-2xl lg:grid-cols-[1.04fr_0.96fr]">
          <section className="relative min-h-[360px] overflow-hidden p-6 sm:p-8 lg:min-h-[700px] lg:p-10">
            <div className="absolute inset-0 bg-gradient-to-br from-violet-500/18 via-transparent to-cyan-400/10" />
            <div className="relative flex h-full min-h-[360px] flex-col">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-violet-700 shadow-lg shadow-violet-950/25">
                  <Sparkles size={22} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-100">Ethara</p>
                  <p className="truncate text-xl font-extrabold tracking-normal">Workspace</p>
                </div>
              </div>

              <div className="my-auto max-w-xl py-12 lg:py-16">
                <p className="mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-cyan-100">
                  {eyebrow}
                </p>
                <h1 className="text-4xl font-black leading-[1.05] tracking-normal sm:text-5xl lg:text-6xl">
                  {title}
                </h1>
                <p className="mt-6 max-w-md text-sm leading-7 text-slate-300 sm:text-base">
                  {description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {highlights.map((item) => (
                  <div key={item} className="rounded-2xl border border-white/12 bg-white/10 p-4 backdrop-blur">
                    <CheckCircle2 className="mb-3 text-cyan-300" size={18} />
                    <p className="text-sm font-bold leading-5 text-white">{item}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="flex items-center justify-center border-t border-white/12 bg-slate-950/72 p-5 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div className="w-full max-w-md">
              <div className="mb-7 lg:hidden">
                <div className="flex items-center gap-3">
                  <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white text-violet-700">
                    <Sparkles size={20} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-100">Ethara</p>
                    <p className="truncate text-lg font-extrabold">Workspace</p>
                  </div>
                </div>
              </div>
              <div className="rounded-[1.75rem] border border-white/12 bg-white/[0.08] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.26)] backdrop-blur-xl sm:p-7">
                {children}
              </div>
              {footer && <div className="mt-6 text-center text-sm text-slate-400">{footer}</div>}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default AuthShell;
