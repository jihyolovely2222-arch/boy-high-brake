import React, { useState } from 'react';
import { 
  ListOrdered, 
  Crown, 
  Sparkles, 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Search, 
  Filter, 
  Award,
  Users,
  CheckCircle,
  XCircle,
  HelpCircle
} from 'lucide-react';
import { Contestant } from '../types/survival';

interface RankingPageProps {
  contestants: Contestant[];
  isEditMode: boolean;
  onUpdateContestant: (id: string, updated: Partial<Contestant>) => void;
  onNavigateToTab: (tab: 'home' | 'ranking' | 'mission' | 'debut') => void;
}

export const RankingPage: React.FC<RankingPageProps> = ({
  contestants,
  isEditMode,
  onUpdateContestant,
  onNavigateToTab
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'DEBUT' | 'ACTIVE' | 'GRADUATED'>('ALL');
  const [sortColumn, setSortColumn] = useState<'final' | 'ep1' | 'ep7' | 'name' | 'number'>('final');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('asc');

  // Filter & Sort
  const processedContestants = contestants
    .filter((c) => {
      const matchesSearch =
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.realName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.nationality.toLowerCase().includes(searchQuery.toLowerCase());
      
      let matchesStatus = true;
      if (statusFilter === 'DEBUT') matchesStatus = c.status === 'debuted';
      if (statusFilter === 'ACTIVE') matchesStatus = c.status === 'active';
      if (statusFilter === 'GRADUATED') matchesStatus = c.status === 'graduated';

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      let valA: any = 999;
      let valB: any = 999;

      if (sortColumn === 'final') {
        valA = a.finalRank ?? 999;
        valB = b.finalRank ?? 999;
      } else if (sortColumn === 'ep1') {
        valA = a.ranks[0] ?? 999;
        valB = b.ranks[0] ?? 999;
      } else if (sortColumn === 'ep7') {
        valA = a.ranks[6] ?? 999;
        valB = b.ranks[6] ?? 999;
      } else if (sortColumn === 'name') {
        valA = a.name;
        valB = b.name;
      } else if (sortColumn === 'number') {
        valA = a.number;
        valB = b.number;
      }

      if (valA < valB) return sortDirection === 'asc' ? -1 : 1;
      if (valA > valB) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

  // Calculate trajectory (trend from first available rank to final rank)
  const getRankTrend = (ranks: (number | null)[]) => {
    const validRanks = ranks.filter((r): r is number => r !== null);
    if (validRanks.length < 2) return { type: 'neutral', diff: 0 };
    const first = validRanks[0];
    const last = validRanks[validRanks.length - 1];
    const diff = first - last; // if positive -> moved up (e.g. 7 to 4 = +3)
    if (diff > 0) return { type: 'up', diff };
    if (diff < 0) return { type: 'down', diff: Math.abs(diff) };
    return { type: 'same', diff: 0 };
  };

  // Helper to render special glow / style for ranks 1-7
  const renderRankNumber = (rank: number | null, isFinalColumn = false) => {
    if (rank === null) {
      return <span className="text-slate-400 font-mono">-</span>;
    }

    // Top 7 have glowing special badge
    if (rank <= 7) {
      let badgeStyle = '';
      if (rank === 1) {
        badgeStyle = 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black shadow-md shadow-amber-400/30 ring-1 ring-amber-300 scale-105';
      } else if (rank === 2) {
        badgeStyle = 'bg-gradient-to-r from-pink-500 to-rose-400 text-white font-black shadow-md shadow-pink-500/25 ring-1 ring-pink-300';
      } else if (rank === 3) {
        badgeStyle = 'bg-gradient-to-r from-violet-500 to-purple-400 text-white font-black shadow-md shadow-violet-500/25 ring-1 ring-violet-300';
      } else {
        badgeStyle = 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white font-black shadow-sm shadow-pink-500/20';
      }

      return (
        <span className={`inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-lg text-xs transition duration-200 ${badgeStyle}`}>
          {rank === 1 && <Crown className="w-3 h-3 mr-0.5 fill-slate-950 inline" />}
          {rank}
        </span>
      );
    }

    // Ranks 8+
    return (
      <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-1.5 rounded-md text-xs font-semibold bg-pink-50/50 text-slate-600 border border-pink-100">
        {rank}
      </span>
    );
  };

  return (
    <div className="space-y-10 pb-16">
      
      {/* Header Banner */}
      <section className="rounded-3xl p-6 sm:p-8 md:p-10 border border-pink-100 bg-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-pink-500/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-60 h-60 bg-violet-500/5 blur-3xl rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-pink-100 border border-pink-200 text-pink-600 text-xs font-bold uppercase tracking-widest mb-3">
              <ListOrdered className="w-4 h-4" />
              <span>OFFICIAL SURVIVAL RANKING ARCHIVE</span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 font-['Outfit']">
              ตารางแสดงอันดับผู้เข้าแข่งขันทั้ง 22 คน (Ep.1 - Ep.7)
            </h1>
            <p className="text-sm text-slate-500 mt-2 max-w-2xl font-medium">
              บันทึกประวัติอันดับแบบรายสัปดาห์ตั้งแต่สัปดาห์แรกจนถึงรอบชิงชนะเลิศ โดยอันดับ 1-7 (Debut Zone) จะแสดงผลด้วยเอฟเฟกต์สีสันสดใสพิเศษ
            </p>
          </div>

          {/* Quick Stat boxes */}
          <div className="flex items-center gap-3">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-center min-w-[110px]">
              <span className="text-[10px] uppercase font-bold text-amber-700 block">DEBUT SPOTS</span>
              <span className="text-2xl font-black text-amber-900 font-['Outfit']">TOP 7</span>
            </div>
            <div className="bg-pink-50 border border-pink-100 rounded-2xl p-4 text-center min-w-[110px]">
              <span className="text-[10px] uppercase font-bold text-pink-600 block">TOTAL EPISODES</span>
              <span className="text-2xl font-black text-pink-700 font-['Outfit']">7 EPs</span>
            </div>
          </div>
        </div>

        {/* Legend / Key indicators */}
        <div className="mt-8 pt-6 border-t border-pink-100 flex flex-wrap items-center gap-4 sm:gap-8 text-xs">
          <span className="text-slate-500 font-bold uppercase tracking-wider text-[11px]">สัญลักษณ์อันดับ:</span>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black flex items-center justify-center text-xs shadow">1</span>
            <span className="text-amber-800 font-medium">อันดับ 1 (Center)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-r from-pink-500 to-rose-400 text-white font-black flex items-center justify-center text-xs shadow">2</span>
            <span className="text-pink-700 font-medium">อันดับ 2 (Top Tier)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-r from-violet-500 to-purple-400 text-white font-black flex items-center justify-center text-xs shadow">3</span>
            <span className="text-violet-700 font-medium">อันดับ 3 (Top Tier)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white font-black flex items-center justify-center text-xs shadow">4-7</span>
            <span className="text-purple-700 font-medium">เดบิวต์โซน (Debut Lineup 4-7)</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-slate-100 text-slate-500 border border-slate-200 flex items-center justify-center text-xs">8+</span>
            <span className="text-slate-500">จบการศึกษา / นอกโควต้า</span>
          </div>
        </div>
      </section>

      {/* Main Ranking Table Section */}
      <section className="rounded-3xl p-6 sm:p-8 border border-pink-100 bg-white shadow-xl">
        
        {/* Table Filters & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
          <div className="relative flex-1 w-full max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="ค้นหาชื่อผู้เข้าแข่งขัน หรือสัญชาติ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-pink-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-500 shadow-sm"
            />
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
            <span className="text-xs text-slate-500 font-semibold whitespace-nowrap">กรองสถานะ:</span>
            {[
              { key: 'ALL', label: 'ทั้งหมด (22)' },
              { key: 'DEBUT', label: '✨ เดบิวต์ (7)' },
              { key: 'GRADUATED', label: 'จบการศึกษา (15)' }
            ].map((st) => (
              <button
                key={st.key}
                onClick={() => setStatusFilter(st.key as any)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  statusFilter === st.key
                    ? 'bg-pink-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-pink-100 hover:bg-pink-50'
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>
        </div>

        {/* 22 Contestants Weekly Ranking Table */}
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/80 text-slate-700 font-bold">
                <th className="py-4 px-4 text-center w-16">
                  <button 
                    onClick={() => {
                      setSortColumn('final');
                      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
                    }}
                    className="flex items-center justify-center gap-1 mx-auto hover:text-pink-600"
                  >
                    <span>อันดับไฟนอล</span>
                  </button>
                </th>
                <th className="py-4 px-4 min-w-[140px]">
                  <button 
                    onClick={() => {
                      setSortColumn('name');
                      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
                    }}
                    className="hover:text-pink-600"
                  >
                    ชื่อผู้เข้าแข่งขัน
                  </button>
                </th>
                <th className="py-4 px-3 text-center">สัญชาติ</th>
                
                {/* Ep 1 to 7 Columns */}
                <th className="py-4 px-3 text-center min-w-[50px]">Ep.1</th>
                <th className="py-4 px-3 text-center min-w-[50px]">Ep.2</th>
                <th className="py-4 px-3 text-center min-w-[50px]">Ep.3</th>
                <th className="py-4 px-3 text-center min-w-[50px]">Ep.4</th>
                <th className="py-4 px-3 text-center min-w-[50px]">Ep.5</th>
                <th className="py-4 px-3 text-center min-w-[50px]">Ep.6</th>
                <th className="py-4 px-3 text-center min-w-[55px] bg-pink-100/60 text-pink-700 font-black">
                  Ep.7 (Final)
                </th>

                {/* Summary columns */}
                <th className="py-4 px-4 text-center min-w-[80px]">แนวโน้ม</th>
                <th className="py-4 px-4 text-center min-w-[90px]">ผลสรุปรายการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-100/60">
              {processedContestants.length === 0 ? (
                <tr>
                  <td colSpan={12} className="py-8 text-center text-slate-400 font-medium">
                    ไม่พบข้อมูลผู้เข้าแข่งขัน
                  </td>
                </tr>
              ) : (
                processedContestants.map((contestant) => {
                  const isDebuted = contestant.status === 'debuted' || (contestant.finalRank && contestant.finalRank <= 7);
                  const trend = getRankTrend(contestant.ranks);

                  return (
                    <tr
                      key={contestant.id}
                      className={`hover:bg-pink-50/40 transition ${
                        isDebuted ? 'bg-pink-50/25' : ''
                      }`}
                    >
                      {/* Final Rank */}
                      <td className="py-3 px-4 text-center font-bold">
                        {isEditMode ? (
                          <input
                            type="number"
                            value={contestant.finalRank ?? ''}
                            onChange={(e) => {
                              const val = e.target.value ? Number(e.target.value) : null;
                              onUpdateContestant(contestant.id, { finalRank: val });
                            }}
                            placeholder="-"
                            className="w-12 bg-white border border-pink-200 rounded px-1.5 py-0.5 text-center text-xs text-pink-700 font-bold focus:outline-none focus:border-pink-500 shadow-sm"
                          />
                        ) : (
                          renderRankNumber(contestant.finalRank ?? null, true)
                        )}
                      </td>

                      {/* Name & Real name */}
                      <td className="py-3 px-4">
                        <div className="font-bold text-slate-900 flex items-center gap-1.5">
                          {isDebuted && <Crown className="w-3.5 h-3.5 text-amber-500 inline flex-shrink-0" />}
                          <span>{contestant.name}</span>
                        </div>
                        <div className="text-[11px] text-slate-500 truncate max-w-[130px]">
                          {contestant.realName}
                        </div>
                      </td>

                      {/* Nationality */}
                      <td className="py-3 px-3 text-center text-xs text-slate-600">
                        {contestant.nationality}
                      </td>

                      {/* Ep 1 to Ep 7 Ranks */}
                      {contestant.ranks.map((epRank, epIdx) => (
                        <td
                          key={epIdx}
                          className={`py-3 px-2 text-center ${
                            epIdx === 6 ? 'bg-pink-50/40' : ''
                          }`}
                        >
                          {isEditMode ? (
                            <input
                              type="number"
                              value={epRank ?? ''}
                              onChange={(e) => {
                                const newRanks = [...contestant.ranks];
                                newRanks[epIdx] = e.target.value ? Number(e.target.value) : null;
                                onUpdateContestant(contestant.id, { ranks: newRanks });
                              }}
                              placeholder="-"
                              className="w-9 bg-white border border-pink-200 rounded py-0.5 text-center text-xs text-slate-800 focus:outline-none focus:border-pink-500 shadow-sm"
                            />
                          ) : (
                            renderRankNumber(epRank)
                          )}
                        </td>
                      ))}

                      {/* Trend */}
                      <td className="py-3 px-4 text-center">
                        {trend.type === 'up' && (
                          <span className="inline-flex items-center gap-0.5 text-emerald-600 font-bold text-xs">
                            <TrendingUp className="w-3.5 h-3.5" />
                            <span>+{trend.diff}</span>
                          </span>
                        )}
                        {trend.type === 'down' && (
                          <span className="inline-flex items-center gap-0.5 text-rose-600 font-bold text-xs">
                            <TrendingDown className="w-3.5 h-3.5" />
                            <span>-{trend.diff}</span>
                          </span>
                        )}
                        {trend.type === 'same' && (
                          <span className="inline-flex items-center gap-0.5 text-slate-400 font-medium text-xs">
                            <Minus className="w-3.5 h-3.5" />
                            <span>คงที่</span>
                          </span>
                        )}
                        {trend.type === 'neutral' && (
                          <span className="text-slate-400 text-xs">-</span>
                        )}
                      </td>

                      {/* Summary Result */}
                      <td className="py-3 px-4 text-center">
                        {contestant.status === 'debuted' || (contestant.finalRank && contestant.finalRank <= 7) ? (
                          <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-black bg-gradient-to-r from-pink-500 via-fuchsia-600 to-violet-600 text-white shadow-sm shadow-pink-500/20">
                            ✨ DEBUT #{contestant.finalRank}
                          </span>
                        ) : contestant.status === 'graduated' ? (
                          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-slate-100 text-slate-500">
                            จบการศึกษา
                          </span>
                        ) : (
                          <span className="inline-block px-2 py-0.5 rounded text-[11px] font-semibold bg-pink-100 text-pink-700 border border-pink-200">
                            Active
                          </span>
                        )}
                      </td>

                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Summary Footer */}
        <div className="mt-6 p-4 rounded-2xl bg-pink-50/60 border border-pink-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-pink-600" />
            <span>
              <strong>สรุปผลการแข่งขัน:</strong> สมาชิก 7 อันดับแรกได้รับคัดเลือกเป็นสมาชิกเดบิวต์อย่างเป็นทางการ
            </span>
          </div>
          <button
            onClick={() => onNavigateToTab('debut')}
            className="text-pink-600 hover:text-pink-700 font-bold underline underline-offset-4"
          >
            ดูรายละเอียดวงและสมาชิกเดบิวต์ทั้งหมด &rarr;
          </button>
        </div>

      </section>

    </div>
  );
};
