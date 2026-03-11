import React, { useState } from "react";
import { motion } from "motion/react";
import { Church, Lock, User, ArrowRight, Loader2, Settings } from "lucide-react";

interface AuthProps {
  onLogin: (token: string, church: any) => void;
  onAdminAccess: () => void;
}

export default function Auth({ onLogin, onAdminAccess }: AuthProps) {
  const [view, setView] = useState<"login" | "register" | "findId" | "resetPassword">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess("");

    try {
      if (view === "login") {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "인증에 실패했습니다.");
        onLogin(data.token, data.church);
      } else if (view === "register") {
        const res = await fetch("/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, password }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "가입에 실패했습니다.");
        onLogin(data.token, data.church);
      } else if (view === "findId") {
        const res = await fetch("/api/auth/find-id", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "아이디를 찾을 수 없습니다.");
        setSuccess(`교회 아이디(이름)는 [${data.name}] 입니다.`);
      } else if (view === "resetPassword") {
        const res = await fetch("/api/auth/reset-password", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email, newPassword }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "비밀번호 재설정에 실패했습니다.");
        setSuccess("비밀번호가 성공적으로 변경되었습니다. 로그인해 주세요.");
        setView("login");
      }
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const renderForm = () => {
    switch (view) {
      case "login":
        return (
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && <div className="p-4 bg-rose-50 text-rose-600 text-sm font-medium rounded-xl border border-rose-100">{error}</div>}
            {success && <div className="p-4 bg-emerald-50 text-emerald-600 text-sm font-medium rounded-xl border border-emerald-100">{success}</div>}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">교회 이름</label>
                <div className="relative">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A1A1AA]" />
                  <input required type="text" placeholder="교회 이름을 입력하세요" value={name} onChange={(e) => setName(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">비밀번호</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#A1A1AA]" />
                  <input required type="password" placeholder="비밀번호를 입력하세요" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
                </div>
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-[#1A1A1A] text-white font-bold rounded-xl shadow-lg shadow-black/10 hover:bg-black transition-all flex items-center justify-center disabled:opacity-50">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <>로그인 <ArrowRight className="w-5 h-5 ml-2" /></>}
            </button>
            <div className="flex flex-col gap-3 text-center text-sm">
              <button type="button" onClick={() => { setView("register"); setError(""); setSuccess(""); }} className="text-[#1A1A1A] font-bold hover:underline">교회 회원 가입</button>
              <div className="flex justify-center gap-4 text-[#71717A]">
                <button type="button" onClick={() => { setView("findId"); setError(""); setSuccess(""); }} className="hover:text-[#1A1A1A]">아이디 찾기</button>
                <span className="text-[#E5E5E5]">|</span>
                <button type="button" onClick={() => { setView("resetPassword"); setError(""); setSuccess(""); }} className="hover:text-[#1A1A1A]">비밀번호 찾기</button>
              </div>
            </div>
          </form>
        );
      case "register":
        return (
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && <div className="p-4 bg-rose-50 text-rose-600 text-sm font-medium rounded-xl border border-rose-100">{error}</div>}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">교회 이름</label>
                <input required type="text" placeholder="교회 이름을 입력하세요" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">이메일 (아이디/비밀번호 찾기용)</label>
                <input required type="email" placeholder="이메일을 입력하세요" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">비밀번호</label>
                <input required type="password" placeholder="비밀번호를 입력하세요" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-[#1A1A1A] text-white font-bold rounded-xl shadow-lg shadow-black/10 hover:bg-black transition-all flex items-center justify-center disabled:opacity-50">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "가입하기"}
            </button>
            <button type="button" onClick={() => setView("login")} className="w-full text-center text-sm text-[#71717A] hover:text-[#1A1A1A]">이미 계정이 있나요? 로그인</button>
          </form>
        );
      case "findId":
        return (
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && <div className="p-4 bg-rose-50 text-rose-600 text-sm font-medium rounded-xl border border-rose-100">{error}</div>}
            {success && <div className="p-4 bg-emerald-50 text-emerald-600 text-sm font-medium rounded-xl border border-emerald-100">{success}</div>}
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">가입 시 등록한 이메일</label>
              <input required type="email" placeholder="이메일을 입력하세요" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-[#1A1A1A] text-white font-bold rounded-xl shadow-lg shadow-black/10 hover:bg-black transition-all flex items-center justify-center disabled:opacity-50">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "아이디 찾기"}
            </button>
            <button type="button" onClick={() => setView("login")} className="w-full text-center text-sm text-[#71717A] hover:text-[#1A1A1A]">로그인으로 돌아가기</button>
          </form>
        );
      case "resetPassword":
        return (
          <form onSubmit={handleSubmit} className="p-8 space-y-6">
            {error && <div className="p-4 bg-rose-50 text-rose-600 text-sm font-medium rounded-xl border border-rose-100">{error}</div>}
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">교회 이름</label>
                <input required type="text" placeholder="교회 이름을 입력하세요" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">가입 시 등록한 이메일</label>
                <input required type="email" placeholder="이메일을 입력하세요" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-[#71717A]">새 비밀번호</label>
                <input required type="password" placeholder="새 비밀번호를 입력하세요" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className="w-full px-4 py-3 bg-[#F9FAFB] border border-[#E5E5E5] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/10 transition-all" />
              </div>
            </div>
            <button type="submit" disabled={loading} className="w-full py-4 bg-[#1A1A1A] text-white font-bold rounded-xl shadow-lg shadow-black/10 hover:bg-black transition-all flex items-center justify-center disabled:opacity-50">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "비밀번호 재설정"}
            </button>
            <button type="button" onClick={() => setView("login")} className="w-full text-center text-sm text-[#71717A] hover:text-[#1A1A1A]">로그인으로 돌아가기</button>
          </form>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#F5F5F4] flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-[#E5E5E5]"
      >
        <div className="p-8 bg-[#1A1A1A] text-white text-center">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm">
            <Church className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">교회 재정 시스템</h1>
          <p className="text-white/60 text-sm mt-2 uppercase tracking-widest font-medium">
            {view === "login" ? "Church Login" : view === "register" ? "Church Registration" : "Account Recovery"}
          </p>
        </div>

        {renderForm()}
      </motion.div>
    </div>
  );
}
