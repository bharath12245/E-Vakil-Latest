import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ScanFace, Mail, Lock, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";

export const AuthPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  
  // Instantly push them into the vault if they are authenticated
  useEffect(() => {
    if (user) {
      navigate("/analyze");
    }
  }, [user, navigate]);

  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    if (email.trim().length < 3 || password.length < 6) {
      setErrorMsg("Please enter valid credentials.");
      return;
    }

    setIsLoading(true);
    let error;

    if (isLogin) {
      const res = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      error = res.error;
    } else {
      const res = await supabase.auth.signUp({
        email: email.trim(),
        password,
      });
      error = res.error;
      // Handle the case where user already exists or needs email confirmation
      if (!error && res.data.user?.identities?.length === 0) {
        setErrorMsg("User already exists or check email for confirmation.");
      } else if (!error && !res.data.session) {
        setErrorMsg("Please check your email to verify your account.");
      }
    }

    if (error) {
      setErrorMsg(error.message);
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-primary/30 flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Abstract Background */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[150px] opacity-40 mix-blend-screen" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-white/5 rounded-full blur-[150px] opacity-40 mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay" />
      </div>

      <div className="absolute top-8 left-8 z-20">
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 flex items-center gap-2 transition-all bg-[#0a0a0a]/80 backdrop-blur-md"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-white/70" />
          <span className="font-display font-medium text-white/80 text-sm">Return Home</span>
        </button>
      </div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        <div className="glass-card rounded-[32px] p-10 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
          
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-50" />
          
          <div className="relative z-10">
            <div className="w-14 h-14 rounded-2xl bg-[#0a0a0a] border border-white/10 flex items-center justify-center mx-auto mb-8 shadow-inner shadow-primary/20">
              <ScanFace className="w-6 h-6 text-primary" />
            </div>

            <div className="text-center mb-8 space-y-3">
              <h1 className="font-display text-3xl font-medium text-white tracking-tight">
                {isLogin ? "Secure Login" : "Create Account"}
              </h1>
              <p className="font-sans text-white/40 text-sm font-light">
                {isLogin ? "Access your isolated workspace." : "Initialize your secure passport."}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-6 p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address"
                  className="w-full bg-[#0a0a0a]/50 border border-white/10 rounded-xl px-4 py-3.5 pl-12 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(var(--primary)/0.15)] transition-all font-sans text-sm"
                  required
                />
                <Mail className="w-4 h-4 text-white/30 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>

              <div className="relative pb-2">
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Password"
                  className="w-full bg-[#0a0a0a]/50 border border-white/10 rounded-xl px-4 py-3.5 pl-12 text-white placeholder:text-white/20 focus:outline-none focus:border-primary/50 focus:shadow-[0_0_15px_hsl(var(--primary)/0.15)] transition-all font-sans text-sm"
                  required
                  minLength={6}
                />
                <Lock className="w-4 h-4 text-white/30 absolute left-4 top-1/2 -translate-y-1/2" />
              </div>

              <button
                type="submit"
                disabled={isLoading || !email || password.length < 6}
                className="w-full bg-primary text-black font-sans font-semibold py-3.5 rounded-xl hover:bg-white transition-all shadow-[0_0_20px_hsl(var(--primary)/0.2)] hover:shadow-[0_0_30px_hsl(var(--primary)/0.4)] disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden flex justify-center items-center gap-2"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                <span>{isLogin ? "Authenticate" : "Create Vault"}</span>
              </button>
            </form>

            <div className="mt-8 text-center border-t border-white/5 pt-6">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg("");
                }}
                className="text-white/40 text-sm font-sans font-light hover:text-white/80 transition-colors"
              >
                {isLogin ? "Need a passport? Sign Up" : "Already have a passport? Log In"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
