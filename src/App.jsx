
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
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
          redirectTo: window.location.origin
        });

        if (error) throw error;

        setMessage("Password reset instructions have been sent to your email.");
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
    <div className="min-h-screen bg-[#080d18] px-4 py-10 text-slate-200">
      <div className="mx-auto flex min-h-[85vh] max-w-6xl items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-3xl border border-white/10 bg-[#101827] shadow-2xl lg:grid-cols-2">

          <div className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-gradient-to-br from-[#102638] via-[#14213b] to-[#211c3d] p-10 lg:flex">
            <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full border border-cyan-300/10" />
            <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full border border-violet-300/10" />

            <div className="relative flex items-center gap-3">
              <div className="rounded-xl bg-cyan-400/15 p-3 text-cyan-300">
                <HardHat size={30} />
              </div>
              <div>
                <p className="font-bold tracking-widest text-white">ENGINEERING HUB</p>
                <p className="text-[10px] tracking-widest text-cyan-300">
                  ALL ENGINEERING FIELDS
                </p>
              </div>
            </div>

            <div className="relative">
              <p className="mb-4 text-xs uppercase tracking-[0.25em] text-cyan-300">
                One platform. Every engineering field.
              </p>

              <h1 className="text-5xl font-bold leading-tight text-white">
                Think bigger.
                <br />
                Engineer anything.
              </h1>

              <p className="mt-5 max-w-md leading-7 text-slate-300">
                Learn, calculate, organize and explore your engineering ideas
                in one connected workspace.
              </p>

              <div className="mt-10 flex flex-wrap gap-2">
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
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300"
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

          <div className="flex items-center justify-center p-6 sm:p-10 lg:p-14">
            <div className="w-full max-w-md">

              <div className="mb-8 flex items-center gap-3 lg:hidden">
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

              <div className="mb-8">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300">
                  <ShieldCheck size={25} />
                </div>

                <h2 className="text-3xl font-bold text-white">
                  {titles[mode]}
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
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
                <div>
                  <label className="mb-2 block text-sm text-slate-300">
                    Email address
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#080d18] px-4 focus-within:border-cyan-400">
                    <Mail size={18} className="text-slate-500" />

                    <input
                      type="email"
                      required
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full bg-transparent py-3.5 text-sm text-white outline-none placeholder:text-slate-600"
                    />
                  </div>
                </div>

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
                        className="text-slate-500 hover:text-cyan-300"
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
                  <div className="flex items-center justify-between">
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
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-cyan-400 py-3.5 font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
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

              <p className="mt-10 text-center text-xs leading-5 text-slate-600">
                Keep your account credentials secure.
              </p>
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

    supabase.auth.getSession().then(({ data, error }) => {
      if (!mounted) return;

      if (error) {
        console.error("Session check failed:", error.message);
      }

      setSession(data?.session ?? null);
      setCheckingSession(false);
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
      <Dashboard />

      <div className="relative z-[60] flex justify-end px-4 pt-4">
        <button
          onClick={() => setShowAccountMenu(!showAccountMenu)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-cyan-400/30 bg-[#101827] font-bold text-cyan-300 shadow-lg"
          title="Account menu"
        >
          {session.user.email?.charAt(0).toUpperCase() || "U"}
        </button>

        {showAccountMenu && (
          <div className="absolute right-0 mt-2 w-64 rounded-xl border border-white/10 bg-[#101827] p-3 shadow-2xl">
            <p className="break-all border-b border-white/10 px-2 pb-3 text-xs text-slate-400">
              {session.user.email}
            </p>

            <button
              onClick={handleLogout}
              className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-3 text-sm text-red-300 hover:bg-red-400/10"
            >
              <LogOut size={17} />
              Sign out
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default App;
