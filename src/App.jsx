
import { useEffect, useState } from "react";
import { supabase, setAuthPersistence } from "./lib/supabase";
import Dashboard from "./Dashboard";
import {
  HardHat,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  ShieldCheck,
  LogOut
} from "lucide-react";

function AuthScreen({ initialMode = "login", onPasswordUpdated }) {
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function changeMode(nextMode) {
    setMode(nextMode);
    setMessage("");
    setError("");
    setPassword("");
    setConfirmPassword("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (mode === "signup") {
        if (password.length < 8) {
          throw new Error("Password must contain at least 8 characters.");
        }

        if (password !== confirmPassword) {
          throw new Error("Your passwords do not match.");
        }

        const { data, error } = await supabase.auth.signUp({
          email,
          password
        });

        if (error) throw error;

        if (data.session) {
          setMessage("Your account has been created successfully.");
        } else {
          setMessage(
            "Account created! Check your email for a verification link before logging in."
          );
          setMode("login");
          setPassword("");
          setConfirmPassword("");
        }
      }

      if (mode === "login") {
        setAuthPersistence(rememberMe);

        const { error } = await supabase.auth.signInWithPassword({
          email,
          password
        });

        if (error) throw error;
      }

      if (mode === "forgot") {
        const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: window.location.origin + "/"
        });

        if (error) throw error;

        setMessage(
          "If an account exists for this email, a password reset link has been requested. Check your inbox and spam folder. If no email arrives, the site email delivery settings may need attention."
        );
      }

      if (mode === "update") {
        if (password.length < 8) {
          throw new Error("Password must contain at least 8 characters.");
        }

        if (password !== confirmPassword) {
          throw new Error("Your passwords do not match.");
        }

        const { error } = await supabase.auth.updateUser({
          password
        });

        if (error) throw error;

        setMessage("Your password has been updated successfully.");
        setPassword("");
        setConfirmPassword("");

        if (onPasswordUpdated) {
          onPasswordUpdated();
        }
      }
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const titles = {
    login: "Welcome back",
    signup: "Create your account",
    forgot: "Reset your password",
    update: "Create a new password"
  };

  const descriptions = {
    login: "Sign in to continue to your engineering workspace.",
    signup: "Join a shared workspace built for every engineering field.",
    forgot: "Enter your email and we'll send you a password reset link.",
    update: "Choose a new password for your account."
  };

  return (
    <div className="relative isolate min-h-screen overflow-hidden bg-[#070b14] px-4 py-7 text-slate-200 sm:px-6 sm:py-10">
      <div className="pointer-events-none absolute -left-32 top-[-8rem] h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-[30rem] w-[30rem] rounded-full bg-indigo-500/10 blur-3xl" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.5) 1px, transparent 1px)", backgroundSize: "42px 42px" }} />
      <div className="relative mx-auto flex min-h-[calc(100svh-3.5rem)] w-full max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[28px] border border-white/10 bg-[#0d1626]/95 shadow-[0_30px_100px_-35px_rgba(0,0,0,.9)] backdrop-blur-xl lg:grid-cols-[1.02fr_.98fr]">

          <div className="relative hidden min-h-[700px] flex-col justify-between overflow-hidden border-r border-white/10 bg-gradient-to-br from-[#0b3444] via-[#12243d] to-[#171a35] p-10 xl:p-14 lg:flex">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-cyan-300/15" />
            <div className="absolute right-[-3rem] top-16 h-64 w-64 rounded-full border border-cyan-300/10" />
            <div className="absolute inset-0 opacity-[0.06]" style={{ backgroundImage: "linear-gradient(rgba(165,243,252,.7) 1px, transparent 1px), linear-gradient(90deg, rgba(165,243,252,.7) 1px, transparent 1px)", backgroundSize: "34px 34px" }} />
            <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full border border-violet-300/10" />

            <div className="relative flex items-center gap-3">
              <div className="rounded-2xl border border-cyan-200/20 bg-gradient-to-br from-cyan-300/20 to-cyan-500/5 p-3.5 text-cyan-200 shadow-lg shadow-cyan-950/30">
                <HardHat size={30} />
              </div>
              <div>
                <p className="text-sm font-bold tracking-[0.2em] text-white">ENGINEERING HUB</p>
                <p className="text-[10px] tracking-widest text-cyan-300">
                  ALL ENGINEERING FIELDS
                </p>
              </div>
            </div>

            <div className="relative">
              <p className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-cyan-200">
                One platform. Every engineering field.
              </p>

              <h1 className="max-w-lg text-5xl font-semibold leading-[1.08] tracking-tight text-white xl:text-6xl">
                Think bigger.
                <br />
                Engineer anything.
              </h1>

              <p className="mt-6 max-w-md text-[15px] leading-7 text-slate-300/90">
                Learn, calculate, organize and explore your engineering ideas
                in one connected workspace.
              </p>

              <div className="mt-9 flex flex-wrap gap-2">
                {[
                  "Civil",
                  "Mechanical",
                  "Electrical",
                  "Electronics",
                  "Computer",
                  "Chemical",
                  "Industrial"
                ].map(item => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-slate-950/20 px-3.5 py-2 text-[11px] font-medium tracking-wide text-slate-300 backdrop-blur"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <p className="relative text-xs text-slate-500">
              ENGINEERING HUB · BUILT FOR EVERY ENGINEERING MIND
            </p>
          </div>

          <div className="flex items-center justify-center px-6 py-8 sm:px-10 sm:py-12 lg:px-12 xl:px-16">
            <div className="w-full max-w-[420px]">

              <div className="mb-9 flex items-center gap-3 lg:hidden">
                <div className="rounded-xl bg-cyan-400/15 p-3 text-cyan-300">
                  <HardHat size={26} />
                </div>
                <div>
                  <p className="font-bold tracking-widest text-white">
                    ENGINEERING HUB
                  </p>
                  <p className="text-[10px] tracking-widest text-cyan-300">
                    ALL ENGINEERING FIELDS
                  </p>
                </div>
              </div>

              <div className="mb-7">
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[0.07] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-cyan-200"><ShieldCheck size={13}/> Secure workspace access</div>

                <h2 className="text-[2rem] font-semibold tracking-tight text-white sm:text-4xl">
                  {titles[mode]}
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
                  {descriptions[mode]}
                </p>
              </div>

              {message && (
                <div className="mb-5 rounded-xl border border-green-400/20 bg-green-400/10 p-3 text-sm leading-6 text-green-300">
                  {message}
                </div>
              )}

              {error && (
                <div className="mb-5 rounded-xl border border-red-400/20 bg-red-400/10 p-3 text-sm leading-6 text-red-300">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                {mode !== "update" && (
                  <div>
                    <label className="mb-2.5 block text-xs font-semibold tracking-wide text-slate-300">
                      Email address
                    </label>

                    <div className="flex min-h-[54px] items-center gap-3 rounded-xl border border-white/10 bg-[#080e19]/90 px-4 transition duration-200 focus-within:border-cyan-300/70 focus-within:ring-4 focus-within:ring-cyan-300/10">
                      <Mail size={18} className="text-slate-500" />

                      <input
                        type="email"
                        required
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        autoComplete="email"
                        className="w-full bg-transparent py-4 text-sm text-white outline-none placeholder:text-slate-600"
                      />
                    </div>
                  </div>
                )}

                {mode !== "forgot" && (
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      {mode === "update" ? "New password" : "Password"}
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080d18] px-4 focus-within:border-cyan-400">
                      <Lock size={18} className="text-slate-500" />

                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={8}
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
                      />

                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="rounded-lg p-1 text-slate-500 transition hover:text-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-300/30"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>
                )}

                {(mode === "signup" || mode === "update") && (
                  <div>
                    <label className="mb-2 block text-sm text-slate-300">
                      Confirm password
                    </label>

                    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080d18] px-4 focus-within:border-cyan-400">
                      <Lock size={18} className="text-slate-500" />

                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={8}
                        value={confirmPassword}
                        onChange={e => setConfirmPassword(e.target.value)}
                        placeholder="Enter your password again"
                        className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
                      />
                    </div>
                  </div>
                )}

                {mode === "login" && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-400">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={e => setRememberMe(e.target.checked)}
                        className="h-4 w-4 accent-cyan-400"
                      />
                      Remember me
                    </label>

                    <button
                      type="button"
                      onClick={() => changeMode("forgot")}
                      className="text-sm text-cyan-300 hover:text-cyan-200"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="group flex min-h-[54px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-cyan-300 to-teal-300 px-5 py-3.5 text-sm font-bold text-[#06111b] shadow-lg shadow-cyan-950/30 transition duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-cyan-900/30 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading && <Loader2 size={19} className="animate-spin" />}

                  {loading
                    ? "Please wait..."
                    : mode === "login"
                      ? "Sign in"
                      : mode === "signup"
                        ? "Create account"
                        : mode === "forgot"
                          ? "Send reset link"
                          : "Update password"}

                  {!loading && <ArrowRight size={18} />}
                </button>
              </form>

              <div className="mt-7 text-center text-sm text-slate-400">
                {mode === "login" && (
                  <>
                    Don't have an account?{" "}
                    <button
                      type="button"
                      onClick={() => changeMode("signup")}
                      className="font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Sign up
                    </button>
                  </>
                )}

                {mode === "signup" && (
                  <>
                    Already have an account?{" "}
                    <button
                      type="button"
                      onClick={() => changeMode("login")}
                      className="font-semibold text-cyan-300 hover:text-cyan-200"
                    >
                      Sign in
                    </button>
                  </>
                )}

                {mode === "forgot" && (
                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                    className="font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Back to sign in
                  </button>
                )}

                {mode === "update" && (
                  <button
                    type="button"
                    onClick={() => changeMode("login")}
                    className="font-semibold text-cyan-300 hover:text-cyan-200"
                  >
                    Back to sign in
                  </button>
                )}
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-[11px] text-slate-500"><span className="h-px w-8 bg-white/10"/><p className="text-center leading-5">Your engineering workspace, in one place.</p><span className="h-px w-8 bg-white/10"/></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [session, setSession] = useState(null);
  const [checkingSession, setCheckingSession] = useState(true);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [showAccountMenu, setShowAccountMenu] = useState(false);

  useEffect(() => {
    let mounted = true;

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event, currentSession) => {
      if (!mounted) return;

      setSession(currentSession);

      if (event === "PASSWORD_RECOVERY") {
        setRecoveryMode(true);
      }
    });

    let sessionTimeout;
    Promise.race([
      supabase.auth.getSession(),
      new Promise((_, reject) => {
        sessionTimeout = window.setTimeout(
          () => reject(new Error("Session check timed out. Check your internet connection and reload.")),
          15000
        );
      })
    ])
      .then(({ data, error }) => {
        if (!mounted) return;
        if (error) console.error("Session check failed:", error.message);
        setSession(data?.session ?? null);
      })
      .catch(error => {
        if (!mounted) return;
        console.error("Session check failed:", error.message);
        setSession(null);
      })
      .finally(() => {
        window.clearTimeout(sessionTimeout);
        if (mounted) setCheckingSession(false);
      });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      alert(error.message);
      return;
    }

    setShowAccountMenu(false);
  }

  if (checkingSession) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#080d18] text-cyan-300">
        <Loader2 size={32} className="animate-spin" />
      </div>
    );
  }

  if (recoveryMode) {
    return (
      <AuthScreen
        key="password-recovery"
        initialMode="update"
        onPasswordUpdated={() => setRecoveryMode(false)}
      />
    );
  }

  if (!session) {
    return <AuthScreen key="authentication" />;
  }

  return (
    <>
      <Dashboard accountEmail={session.user.email} onSignOut={handleLogout} />
    </>
  );
}

export default App;
