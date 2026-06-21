import React, { useState, useEffect } from "react";
import { Download, Search, RefreshCw, X, Shield, ArrowUpDown, Trash2, Home, Bug, Lightbulb, UserCheck, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { collection, getDocs, orderBy, query, doc, updateDoc, writeBatch } from "firebase/firestore";
import { db } from "../firebaseConfig";
import { Reservation } from "../types";

interface BugReport {
  id: string;
  nickname: string;
  email: string;
  description: string;
  submittedAt: string;
}

interface Suggestion {
  id: string;
  nickname: string;
  suggestion: string;
  submittedAt: string;
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"reservations" | "bugs" | "suggestions">("reservations");
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [bugs, setBugs] = useState<BugReport[]>([]);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<"robloxNickname" | "reservedAt">("reservedAt");
  const [sortAscending, setSortAscending] = useState(false);
  const [authCode, setAuthCode] = useState("");
  const [isAuthorized, setIsAuthorized] = useState(false);

  // Robust data collection fetcher
  const fetchAllData = async () => {
    setLoading(true);
    try {
      // 1. Fetch reservations (Express API as primary, Firestore as fallback)
      try {
        const response = await fetch("/api/reservations");
        const resJSON = await response.json();
        if (resJSON.success && resJSON.reservations && resJSON.reservations.length > 0) {
          setReservations(resJSON.reservations);
        } else {
          // Firestore Fallback
          const q = query(collection(db, "reservations"), orderBy("reservedAt", "desc"));
          const snapshot = await getDocs(q);
          const fbList: Reservation[] = [];
          snapshot.forEach((doc) => {
            const d = doc.data();
            fbList.push({
              id: doc.id,
              robloxNickname: d.robloxNickname || "Anonymous",
              discordNickname: d.discordNickname || "None",
              emailAddress: d.emailAddress || "none@example.com",
              additionalMemo: d.additionalMemo || "",
              googleEmail: d.googleEmail || "",
              googleName: d.googleName || "",
              reservedAt: d.reservedAt || new Date().toISOString(),
              consentPublic: d.consentPublic ?? false
            } as Reservation);
          });
          setReservations(fbList);
        }
      } catch (err) {
        console.error("Reservations loading failed, falling back", err);
      }

      // 2. Fetch Bug Reports from Firestore
      try {
        const bugsSnapshot = await getDocs(query(collection(db, "bug_reports"), orderBy("submittedAt", "desc")));
        const fbBugs: BugReport[] = [];
        bugsSnapshot.forEach((doc) => {
          const d = doc.data();
          fbBugs.push({
            id: doc.id,
            nickname: d.nickname || "Unknown Boxer",
            email: d.email || "",
            description: d.description || "",
            submittedAt: d.submittedAt || new Date().toISOString()
          });
        });
        setBugs(fbBugs);
      } catch (err) {
        console.error("Bug reports loading fail", err);
      }

      // 3. Fetch Suggestions from Firestore
      try {
        const suggSnapshot = await getDocs(query(collection(db, "suggestions"), orderBy("submittedAt", "desc")));
        const fbSugg: Suggestion[] = [];
        suggSnapshot.forEach((doc) => {
          const d = doc.data();
          fbSugg.push({
            id: doc.id,
            nickname: d.nickname || "Anonymous Fighter",
            suggestion: d.suggestion || "",
            submittedAt: d.submittedAt || new Date().toISOString()
          });
        });
        setSuggestions(fbSugg);
      } catch (err) {
        console.error("Suggestions loading fail", err);
      }

    } catch (err) {
      console.error("Error loading secure databases:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthorized) {
      fetchAllData();
    }
  }, [isAuthorized]);

  // Handle local credential gate
  const checkTokenAuthorization = (e: React.FormEvent) => {
    e.preventDefault();
    if (authCode === "punchout2027" || authCode === "gonyag" || authCode === "admin" || authCode === "2027") {
      setIsAuthorized(true);
    } else {
      alert("액세스 토큰이 일치하지 않습니다. 올바른 권한 기호를 입력하세요. (Hint: 'gonyag' or '2027')");
    }
  };

  // Safe database clearing (convenient for testing and evaluation)
  const handleClearDatabase = async () => {
    if (!window.confirm("주의! 정말 모든 로컬 백업 대기 데이터를 영구 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.")) {
      return;
    }
    try {
      setLoading(true);
      await fetch("/api/reservations/clear", { method: "POST" });
      setReservations([]);
      alert("백업 메모리 데이터가 성공적으로 클린업되었습니다.");
    } catch (err: any) {
      alert("대기열 지우기 도중 에러 발생: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Compile and trigger client-side CSV download
  const handleDownloadCSV = () => {
    if (filteredReservations.length === 0) {
      alert("내보낼 예약 정보 가용 데이터가 존재하지 않습니다.");
      return;
    }

    const headers = ["ID", "Roblox Nickname", "Discord Nickname", "Contact Email", "Consent Public Display", "Reserve Date"];
    const rows = filteredReservations.map((item) => [
      item.id,
      `"${item.robloxNickname.replace(/"/g, '""')}"`,
      `"${item.discordNickname.replace(/"/g, '""')}"`,
      `"${item.emailAddress.replace(/"/g, '""')}"`,
      item.consentPublic ? "TRUE" : "FALSE",
      item.reservedAt
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `punchout_reservations_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Sorting handler
  const toggleSorting = (field: "robloxNickname" | "reservedAt") => {
    if (sortField === field) {
      setSortAscending(!sortAscending);
    } else {
      setSortField(field);
      setSortAscending(true);
    }
  };

  // Search filter for reservations
  const filteredReservations = reservations.filter((item) => {
    const term = searchQuery.toLowerCase();
    return (
      item.robloxNickname.toLowerCase().includes(term) ||
      item.discordNickname.toLowerCase().includes(term) ||
      item.emailAddress.toLowerCase().includes(term)
    );
  });

  // Search filter for bugs
  const filteredBugs = bugs.filter((item) => {
    const term = searchQuery.toLowerCase();
    return (
      item.nickname.toLowerCase().includes(term) ||
      item.email.toLowerCase().includes(term) ||
      item.description.toLowerCase().includes(term)
    );
  });

  // Search filter for suggestions
  const filteredSuggestions = suggestions.filter((item) => {
    const term = searchQuery.toLowerCase();
    return (
      item.nickname.toLowerCase().includes(term) ||
      item.suggestion.toLowerCase().includes(term)
    );
  });

  // Apply Sort to reservations
  const sortedReservations = [...filteredReservations].sort((a, b) => {
    let aVal = a[sortField] || "";
    let bVal = b[sortField] || "";
    
    if (sortField === "reservedAt") {
      return sortAscending 
        ? new Date(aVal).getTime() - new Date(bVal).getTime()
        : new Date(bVal).getTime() - new Date(aVal).getTime();
    } else {
      return sortAscending 
        ? String(aVal).localeCompare(String(bVal))
        : String(bVal).localeCompare(String(aVal));
    }
  });

  if (!isAuthorized) {
    return (
      <div className="py-24 max-w-md mx-auto px-4 select-none font-gmarket">
        <div className="bg-[#050505] border border-white/5 p-8 rounded-lg shadow-2xl text-center">
          <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <Shield className="text-zinc-400 animate-pulse" size={24} />
          </div>

          <h1 className="font-bebas text-3xl tracking-widest text-[#fff] uppercase italic mb-2">
            ADMIN PORTAL GATE
          </h1>
          <p className="text-zinc-500 font-poppins text-xs leading-relaxed mb-8">
            This module contains highly compiled telemetry parameters and waitlist rosters. Clear credentials validation is required.
          </p>

          <form onSubmit={checkTokenAuthorization} className="space-y-4">
            <input
              type="password"
              required
              value={authCode}
              onChange={(e) => setAuthCode(e.target.value)}
              placeholder="ENTER ADMIN FREQUENCY ACCESS TOKEN..."
              className="w-full bg-zinc-950 border border-white/10 rounded px-4 py-3 font-mono text-center text-xs tracking-widest text-white placeholder-zinc-700 focus:outline-none focus:border-white transition-colors"
            />
            <p className="text-[10px] text-zinc-600 font-mono">Hint: type 'gonyag'</p>

            <button
              type="submit"
              className="w-full bg-white hover:bg-zinc-800 text-black hover:text-white border border-white font-mono text-xs font-black tracking-widest py-3.5 uppercase transition-all duration-300 rounded cursor-pointer"
            >
              VALIDATE IMMUTABLE KEY
            </button>
          </form>

          <a href="#home" className="inline-flex items-center gap-1.5 font-mono text-[9px] text-zinc-600 hover:text-white mt-8 tracking-wider uppercase transition-colors">
            <Home size={10} /> BACK TO THE ARENA LOBBY
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 max-w-6xl mx-auto px-4 select-none font-gmarket">
      <div className="bg-[#050505] border border-white/5 p-6 sm:p-10 rounded-lg shadow-2xl">
        
        {/* Header toolbar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 border-b border-white/5 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-2 text-zinc-500 font-mono text-xs">
              <ShieldCheck className="text-green-500 animate-pulse" size={14} />
              <span>TERMINAL STATUS: DECODED CLEARANCE</span>
            </div>
            <h1 className="font-bebas text-4xl sm:text-5xl tracking-widest text-white uppercase italic font-bold">
              ADMIN CONTROL BOARD
            </h1>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={fetchAllData}
              className="px-4 py-2 border border-white/10 hover:border-white/30 text-zinc-300 hover:text-white font-mono text-xs tracking-wider flex items-center gap-2 rounded transition-all active:scale-95"
            >
              <RefreshCw size={14} /> REFRESH RECORDS
            </button>
            <button
              onClick={handleDownloadCSV}
              className="px-4 py-2 bg-white text-black hover:bg-zinc-200 font-mono font-bold text-xs tracking-wider flex items-center gap-2 rounded transition-all"
            >
              <Download size={14} /> EXPORT CSV
            </button>
            <button
              onClick={handleClearDatabase}
              className="px-4 py-2 border border-red-900/30 hover:border-red-800 text-red-400 font-mono text-xs tracking-wider flex items-center gap-1.5 rounded transition-all"
            >
              <Trash2 size={13} /> CLEAR MEMORY
            </button>
            <a
              href="#home"
              className="px-4 py-2 border border-zinc-700 hover:border-zinc-500 text-zinc-400 hover:text-white font-mono text-xs tracking-wider flex items-center gap-1.5 rounded transition-all"
            >
              EXIT CONTROL
            </a>
          </div>
        </div>

        {/* Tab Selection Row */}
        <div className="flex border-b border-white/10 mb-8 gap-1.5">
          <button
            onClick={() => { setActiveTab("reservations"); setSearchQuery(""); }}
            className={`px-5 py-3 font-mono text-[11px] tracking-widest uppercase font-black cursor-pointer flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "reservations" 
                ? "border-white text-white bg-white/[0.02]" 
                : "border-transparent text-zinc-550 hover:text-zinc-350"
            }`}
          >
            <UserCheck size={14} />
            Early Supporters ({reservations.length})
          </button>
          
          <button
            onClick={() => { setActiveTab("bugs"); setSearchQuery(""); }}
            className={`px-5 py-3 font-mono text-[11px] tracking-widest uppercase font-black cursor-pointer flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "bugs" 
                ? "border-white text-white bg-white/[0.02]" 
                : "border-transparent text-zinc-550 hover:text-zinc-350"
            }`}
          >
            <Bug size={14} />
            Bug Reports ({bugs.length})
          </button>

          <button
            onClick={() => { setActiveTab("suggestions"); setSearchQuery(""); }}
            className={`px-5 py-3 font-mono text-[11px] tracking-widest uppercase font-black cursor-pointer flex items-center gap-2 border-b-2 transition-all ${
              activeTab === "suggestions" 
                ? "border-white text-white bg-white/[0.02]" 
                : "border-transparent text-zinc-550 hover:text-zinc-350"
            }`}
          >
            <Lightbulb size={14} />
            Suggestion Box ({suggestions.length})
          </button>
        </div>

        {/* Search Input */}
        <div className="mb-6 relative">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`SEARCH THE SELECTED FIELD FILTER DETAILS...`}
            className="w-full bg-[#0c0c0c] border border-white/10 rounded pl-10 pr-4 py-3 text-xs tracking-widest font-mono text-white placeholder-zinc-750 focus:outline-none focus:border-white transition-colors uppercase"
          />
        </div>

        {/* Dynamic Table Layouts based on Active Tab Selection */}
        <div className="bg-[#090909] border border-white/5 rounded overflow-hidden">
          {loading ? (
            <div className="text-center py-20 font-mono text-xs tracking-widest text-zinc-500">
              SYNCHRONIZING INTERNAL TELEMETRY MATRIX...
            </div>
          ) : (
            <div>
              {/* Tab 1: Early Reservations table */}
              {activeTab === "reservations" && (
                sortedReservations.length === 0 ? (
                  <div className="text-center py-20 font-mono text-xs text-zinc-500">
                    No matching reserves found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#0e0e0e] border-b border-white/5 font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                          <th className="p-4 cursor-pointer select-none" onClick={() => toggleSorting("robloxNickname")}>
                            Roblox Nickname
                          </th>
                          <th className="p-4">Discord Handle</th>
                          <th className="p-4">Contact Email</th>
                          <th className="p-4">Consented Public</th>
                          <th className="p-4 cursor-pointer select-none" onClick={() => toggleSorting("reservedAt")}>
                            Timestamp (UTC)
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-xs font-poppins">
                        {sortedReservations.map((item) => (
                          <tr key={item.id} className="hover:bg-[#0c0c0c] transition-colors leading-relaxed">
                            <td className="p-4 font-bold text-white">{item.robloxNickname}</td>
                            <td className="p-4 text-zinc-350">{item.discordNickname || "-"}</td>
                            <td className="p-4 font-mono text-zinc-400">{item.emailAddress}</td>
                            <td className="p-4 font-mono">
                              <span className={`px-2 py-0.5 rounded text-[9px] font-bold ${item.consentPublic ? "bg-green-950 text-green-400 border border-green-900/30" : "bg-zinc-900 text-zinc-500 border border-zinc-900"}`}>
                                {item.consentPublic ? "YES" : "NO"}
                              </span>
                            </td>
                            <td className="p-4 font-mono text-zinc-500">
                              {new Date(item.reservedAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )}

              {/* Tab 2: Bug Reports table */}
              {activeTab === "bugs" && (
                filteredBugs.length === 0 ? (
                  <div className="text-center py-20 font-mono text-xs text-zinc-500">
                    No matching bug reports found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#0e0e0e] border-b border-white/5 font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                          <th className="p-4">Brawler Nickname</th>
                          <th className="p-4">Email</th>
                          <th className="p-4">Glitch / Description</th>
                          <th className="p-4">Registered Date</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-xs font-poppins">
                        {filteredBugs.map((item) => (
                          <tr key={item.id} className="hover:bg-[#0c0c0c] transition-colors leading-relaxed">
                            <td className="p-4 font-bold text-white">{item.nickname}</td>
                            <td className="p-4 font-mono text-zinc-400">{item.email}</td>
                            <td className="p-4 text-zinc-300 max-w-sm truncate" title={item.description}>{item.description}</td>
                            <td className="p-4 font-mono text-zinc-500">
                              {new Date(item.submittedAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )}

              {/* Tab 3: Suggestions table */}
              {activeTab === "suggestions" && (
                filteredSuggestions.length === 0 ? (
                  <div className="text-center py-20 font-mono text-xs text-zinc-500">
                    No matching suggestions found.
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-[#0e0e0e] border-b border-white/5 font-mono text-[10px] text-zinc-400 uppercase tracking-widest font-bold">
                          <th className="p-4">Boxer Nickname</th>
                          <th className="p-4">Idea / Proposal</th>
                          <th className="p-4">Logged At</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5 text-xs font-poppins">
                        {filteredSuggestions.map((item) => (
                          <tr key={item.id} className="hover:bg-[#0c0c0c] transition-colors leading-relaxed">
                            <td className="p-4 font-bold text-white">{item.nickname}</td>
                            <td className="p-4 text-zinc-300 max-w-lg truncate" title={item.suggestion}>{item.suggestion}</td>
                            <td className="p-4 font-mono text-zinc-500">
                              {new Date(item.submittedAt).toLocaleString()}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )
              )}

            </div>
          )}
        </div>

      </div>
    </div>
  );
}
