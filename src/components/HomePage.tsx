import React, { useState } from 'react';
import { 
  Trophy, 
  Crown, 
  Sparkles, 
  Flame, 
  BookOpen, 
  ShieldAlert, 
  Search, 
  Upload, 
  Edit3, 
  Plus, 
  Trash2, 
  Check, 
  Layers,
  Star,
  Globe2,
  Calendar,
  Tv
} from 'lucide-react';
import { ShowInfo, Contestant, DebutGroupInfo, GradeType } from '../types/survival';
import { ImagePickerModal } from './ImagePickerModal';

interface HomePageProps {
  showInfo: ShowInfo;
  contestants: Contestant[];
  debutGroup: DebutGroupInfo;
  isEditMode: boolean;
  onUpdateShowInfo: (updated: Partial<ShowInfo>) => void;
  onUpdateContestant: (id: string, updated: Partial<Contestant>) => void;
  onAddContestant: (contestant: Omit<Contestant, 'id'>) => void;
  onDeleteContestant: (id: string) => void;
  onUpdateDebutGroup: (updated: Partial<DebutGroupInfo>) => void;
  onUpdateDebutMember: (id: string, updated: any) => void;
  onNavigateToTab: (tab: 'home' | 'ranking' | 'mission' | 'debut') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  showInfo,
  contestants,
  debutGroup,
  isEditMode,
  onUpdateShowInfo,
  onUpdateContestant,
  onAddContestant,
  onDeleteContestant,
  onUpdateDebutGroup,
  onUpdateDebutMember,
  onNavigateToTab
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [rankFilter, setRankFilter] = useState<string>('ALL');
  
  // Image picker state
  const [imageModalConfig, setImageModalConfig] = useState<{
    isOpen: boolean;
    title: string;
    currentUrl: string;
    isBanner?: boolean;
    onSave: (url: string) => void;
  }>({
    isOpen: false,
    title: '',
    currentUrl: '',
    isBanner: false,
    onSave: () => {}
  });

  // Edit contestant modal/form state
  const [editingContestant, setEditingContestant] = useState<Contestant | null>(null);
  const [isAddingContestant, setIsAddingContestant] = useState(false);
  const [newContestantForm, setNewContestantForm] = useState({
    name: '',
    realName: '',
    age: 20,
    nationality: 'เกาหลีใต้',
    initialRank: contestants.length + 1,
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
    status: 'active' as const,
    ranks: [null, null, null, null, null, null, null],
    notes: ''
  });

  // Filtered 22 contestants
  const filteredContestants = contestants.filter((c) => {
    const matchesSearch = c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.realName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.nationality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.initialRank.toString().includes(searchQuery);

    let matchesRank = true;
    if (rankFilter === 'TOP7') {
      matchesRank = c.initialRank <= 7;
    } else if (rankFilter === '8-15') {
      matchesRank = c.initialRank >= 8 && c.initialRank <= 15;
    } else if (rankFilter === '16-22') {
      matchesRank = c.initialRank >= 16;
    }

    return matchesSearch && matchesRank;
  });

  // Debut members ordered by rank
  const sortedDebutMembers = [...debutGroup.members].sort((a, b) => a.rank - b.rank);
  const rank1 = sortedDebutMembers.find(m => m.rank === 1);
  const rank2 = sortedDebutMembers.find(m => m.rank === 2);
  const rank3 = sortedDebutMembers.find(m => m.rank === 3);
  const rank4 = sortedDebutMembers.find(m => m.rank === 4);
  const rank5 = sortedDebutMembers.find(m => m.rank === 5);
  const rank6 = sortedDebutMembers.find(m => m.rank === 6);
  const rank7 = sortedDebutMembers.find(m => m.rank === 7);

  const getRankBadgeStyle = (rank: number) => {
    if (rank <= 3) {
      return 'bg-gradient-to-r from-amber-400 via-pink-500 to-rose-500 text-white font-black shadow-xs';
    }
    if (rank <= 7) {
      return 'bg-pink-100 text-pink-700 border border-pink-300 font-bold shadow-2xs';
    }
    return 'bg-slate-100 text-slate-700 border border-slate-200 font-semibold';
  };

  return (
    <div className="space-y-12 pb-16">
      
      {/* 1. ส่วนหัวรายการ (Show Hero Header) */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-violet-950 text-white shadow-2xl p-6 sm:p-10 md:p-12">
        {/* Subtle background glow accents */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-pink-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-violet-600/15 blur-3xl pointer-events-none" />

        <div className="relative z-10">
          
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3.5 py-1 rounded-full text-xs font-extrabold uppercase tracking-widest bg-gradient-to-r from-pink-500 via-fuchsia-600 to-violet-600 text-white shadow-lg shadow-pink-500/30 flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              OFFICIAL K-POP SURVIVAL
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/15 backdrop-blur-md flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5 text-pink-400" />
              {isEditMode ? (
                <input
                  type="text"
                  value={showInfo.network ?? ''}
                  onChange={(e) => onUpdateShowInfo({ network: e.target.value })}
                  className="bg-transparent border-b border-pink-300 focus:outline-none text-white text-xs px-1"
                />
              ) : (
                showInfo.network
              )}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-white border border-white/15 backdrop-blur-md flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              {isEditMode ? (
                <input
                  type="text"
                  value={showInfo.broadcastPeriod ?? ''}
                  onChange={(e) => onUpdateShowInfo({ broadcastPeriod: e.target.value })}
                  className="bg-transparent border-b border-pink-300 focus:outline-none text-white text-xs px-1"
                />
              ) : (
                showInfo.broadcastPeriod
              )}
            </span>
          </div>

          {/* Title & Subtitle */}
          {isEditMode ? (
            <div className="space-y-2 max-w-3xl">
              <input
                type="text"
                value={showInfo.showTitle ?? ''}
                onChange={(e) => onUpdateShowInfo({ showTitle: e.target.value })}
                className="text-3xl sm:text-5xl md:text-6xl font-black text-white bg-slate-950/70 border border-pink-400 rounded-xl px-4 py-2 w-full font-['Outfit'] focus:border-pink-300 focus:outline-none"
                placeholder="ชื่อรายการ"
              />
              <input
                type="text"
                value={showInfo.showSubtitle ?? ''}
                onChange={(e) => onUpdateShowInfo({ showSubtitle: e.target.value })}
                className="text-base sm:text-xl font-medium text-pink-100 bg-slate-950/70 border border-pink-400/80 rounded-xl px-4 py-1.5 w-full focus:border-pink-300 focus:outline-none"
                placeholder="สโลแกน / คำโปรยรายการ"
              />
            </div>
          ) : (
            <div>
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-violet-200 font-['Outfit'] tracking-tight drop-shadow-md">
                {showInfo.showTitle}
              </h1>
              <p className="mt-2 text-base sm:text-xl font-medium text-pink-200/90 max-w-2xl">
                {showInfo.showSubtitle}
              </p>
            </div>
          )}

          {/* Quick Stats bar */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 sm:gap-10 text-xs sm:text-sm">
            <div>
              <span className="text-pink-300/80 block text-[11px] uppercase tracking-wider font-semibold">ผู้เข้าแข่งขันทั้งหมด</span>
              <span className="text-xl sm:text-2xl font-black text-white font-['Outfit']">22 คน</span>
            </div>
            <div>
              <span className="text-amber-300/80 block text-[11px] uppercase tracking-wider font-semibold">โควต้าเดบิวต์ไฟนอล</span>
              <span className="text-xl sm:text-2xl font-black text-amber-300 font-['Outfit'] flex items-center gap-1">
                7 ที่นั่ง
                <Crown className="w-4 h-4 text-amber-300 inline" />
              </span>
            </div>
            <div>
              <span className="text-pink-300/80 block text-[11px] uppercase tracking-wider font-semibold">จำนวนภารกิจ</span>
              <span className="text-xl sm:text-2xl font-black text-pink-300 font-['Outfit']">7 Missions</span>
            </div>
            <div className="ml-auto hidden sm:block">
              <button
                onClick={() => onNavigateToTab('ranking')}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-white/10 hover:bg-white/20 text-white border border-white/15 backdrop-blur-md transition flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <Trophy className="w-3.5 h-3.5 text-amber-300" />
                ดูตารางอันดับ Ep.1-7
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. แท่นอันดับเดบิวต์ทั้ง 7 คน พร้อมชื่อวง แบบพีระมิด (Debut Lineup Pyramid) */}
      <section className="relative rounded-3xl p-6 sm:p-8 md:p-10 border border-pink-100 bg-white shadow-xl overflow-hidden">
        
        {/* Background glow ambiance */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-500/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-violet-500/5 blur-3xl rounded-full pointer-events-none" />

        {/* Header with Group Name */}
        <div className="relative z-10 text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 border border-amber-300 text-amber-800 text-xs font-bold uppercase tracking-widest mb-3">
            <Crown className="w-4 h-4 text-amber-600" />
            <span>THE 7 DEBUT FINAL LINEUP</span>
          </div>

          {isEditMode ? (
            <div className="space-y-2">
              <label className="text-xs text-slate-500">แก้ไขชื่อวงเดบิวต์:</label>
              <input
                type="text"
                value={debutGroup.groupName ?? ''}
                onChange={(e) => onUpdateDebutGroup({ groupName: e.target.value })}
                className="text-2xl sm:text-4xl font-extrabold text-slate-900 bg-white border border-pink-300 rounded-xl px-4 py-2 text-center w-full focus:outline-none focus:border-pink-500 shadow-sm"
                placeholder="ชื่อวงเดบิวต์"
              />
            </div>
          ) : (
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-fuchsia-600 to-violet-600 font-['Outfit'] tracking-tight">
              {debutGroup.groupName}
            </h2>
          )}

          <p className="text-sm text-slate-500 mt-2 font-medium">
            แท่นอันดับพีระมิด 7 สมาชิกผู้ชนะการแข่งขันที่จะก้าวสู่การเดบิวต์เป็นบอยกรุ๊ประดับโลก
          </p>
        </div>

        {/* PYRAMID PODIUM CONTAINER */}
        <div className="relative z-10 flex flex-col items-center gap-6 sm:gap-8 max-w-5xl mx-auto">
          
          {/* TIER 1: Apex Rank 1 (Center) */}
          <div className="flex justify-center w-full">
            {rank1 && (
              <div className="flex flex-col items-center group">
                <div className="relative">
                  {/* Glowing halo */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 rounded-2xl blur-md opacity-70 group-hover:opacity-100 transition" />
                  
                  {/* Photo container */}
                  <div className="relative w-36 h-44 sm:w-44 sm:h-52 rounded-2xl overflow-hidden border-2 border-amber-400 bg-amber-50 shadow-2xl">
                    <img
                      src={rank1.photoUrl}
                      alt={rank1.stageName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    
                    {/* Rank 1 Crown Badge */}
                    <div className="absolute top-2 left-2 bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black px-2.5 py-1 rounded-lg text-xs flex items-center gap-1 shadow-lg">
                      <Crown className="w-3.5 h-3.5 fill-slate-950" />
                      <span>RANK 1 (CENTER)</span>
                    </div>

                    {/* Change photo button */}
                    <button
                      type="button"
                      onClick={() => {
                        setImageModalConfig({
                          isOpen: true,
                          title: `เปลี่ยนรูป ${rank1.stageName} (Rank 1)`,
                          currentUrl: rank1.photoUrl,
                          isBanner: false,
                          onSave: (url) => onUpdateDebutMember(rank1.id, { photoUrl: url })
                        });
                      }}
                      className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-white text-xs font-semibold transition cursor-pointer ${
                        isEditMode ? 'bg-black/60 opacity-0 group-hover:opacity-100' : 'bg-black/40 opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      <div className="w-9 h-9 rounded-full bg-amber-500 flex items-center justify-center shadow-lg text-slate-950 font-bold">
                        <Upload className="w-4 h-4" />
                      </div>
                      <span className="bg-black/70 px-2 py-0.5 rounded-full text-[10px] font-bold">คลิกเปลี่ยนรูป</span>
                    </button>
                  </div>
                </div>

                {/* Name & Details below photo */}
                <div className="mt-3 text-center">
                  {isEditMode ? (
                    <input
                      type="text"
                      value={rank1.stageName}
                      onChange={(e) => onUpdateDebutMember(rank1.id, { stageName: e.target.value })}
                      className="text-base sm:text-lg font-bold text-amber-800 bg-white border border-amber-300 rounded-lg px-2 py-0.5 text-center focus:outline-none"
                    />
                  ) : (
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 tracking-wide">
                      {rank1.stageName}
                    </h3>
                  )}
                  <span className="text-xs text-slate-500 font-semibold block">{rank1.position}</span>
                </div>
              </div>
            )}
          </div>

          {/* TIER 2: Ranks 2 & 3 */}
          <div className="flex justify-center items-center gap-6 sm:gap-14 w-full">
            {[rank2, rank3].map((member) => {
              if (!member) return null;
              const isRank2 = member.rank === 2;
              const borderColor = isRank2 ? 'border-pink-400' : 'border-violet-400';
              const glowColor = isRank2 ? 'from-pink-400 to-rose-500' : 'from-violet-400 to-purple-500';
              const badgeBg = isRank2 ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white font-black' : 'bg-gradient-to-r from-violet-500 to-purple-500 text-white font-black';

              return (
                <div key={member.id} className="flex flex-col items-center group">
                  <div className="relative">
                    <div className={`absolute -inset-1.5 bg-gradient-to-r ${glowColor} rounded-2xl blur-sm opacity-50 group-hover:opacity-90 transition`} />
                    <div className={`relative w-28 h-36 sm:w-36 sm:h-44 rounded-2xl overflow-hidden border-2 ${borderColor} bg-pink-50/50 shadow-xl`}>
                      <img
                        src={member.photoUrl}
                        alt={member.stageName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className={`absolute top-2 left-2 ${badgeBg} px-2 py-0.5 rounded-lg text-[11px] shadow`}>
                        RANK {member.rank}
                      </div>

                      {/* Photo change overlay */}
                      <button
                        type="button"
                        onClick={() => {
                          setImageModalConfig({
                            isOpen: true,
                            title: `เปลี่ยนรูป ${member.stageName} (อันดับ ${member.rank})`,
                            currentUrl: member.photoUrl,
                            isBanner: false,
                            onSave: (url) => onUpdateDebutMember(member.id, { photoUrl: url })
                          });
                        }}
                        className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1.5 text-white text-xs font-bold transition cursor-pointer"
                      >
                        <div className="w-8 h-8 rounded-full bg-pink-600 flex items-center justify-center shadow-lg text-white">
                          <Upload className="w-4 h-4" />
                        </div>
                        <span className="bg-black/70 px-2 py-0.5 rounded-full text-[10px]">เปลี่ยนรูป</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-2.5 text-center">
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.stageName}
                        onChange={(e) => onUpdateDebutMember(member.id, { stageName: e.target.value })}
                        className="text-xs sm:text-sm font-bold text-slate-900 bg-white border border-pink-200 rounded px-2 py-0.5 text-center focus:outline-none"
                      />
                    ) : (
                      <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                        {member.stageName}
                      </h4>
                    )}
                    <span className="text-[11px] text-slate-500 font-medium block">{member.position}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* TIER 3: Ranks 4, 5, 6, 7 (Base) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-4xl justify-items-center">
            {[rank4, rank5, rank6, rank7].map((member) => {
              if (!member) return null;
              return (
                <div key={member.id} className="flex flex-col items-center group w-full max-w-[170px]">
                  <div className="relative w-full">
                    <div className="absolute -inset-1 bg-gradient-to-r from-pink-400/40 to-violet-400/40 rounded-xl blur-xs opacity-30 group-hover:opacity-80 transition" />
                    <div className="relative w-full h-32 sm:h-38 rounded-xl overflow-hidden border border-pink-100 hover:border-pink-400 bg-pink-50/30 shadow-sm transition">
                      <img
                        src={member.photoUrl}
                        alt={member.stageName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                      />
                      <div className="absolute top-1.5 left-1.5 bg-pink-100 text-pink-700 border border-pink-300 font-bold px-1.5 py-0.5 rounded text-[10px]">
                        RANK {member.rank}
                      </div>

                      {/* Change photo button */}
                      <button
                        type="button"
                        onClick={() => {
                          setImageModalConfig({
                            isOpen: true,
                            title: `เปลี่ยนรูป ${member.stageName} (Rank ${member.rank})`,
                            currentUrl: member.photoUrl,
                            isBanner: false,
                            onSave: (url) => onUpdateDebutMember(member.id, { photoUrl: url })
                          });
                        }}
                        className={`absolute inset-0 flex flex-col items-center justify-center gap-1 text-white text-xs font-semibold transition cursor-pointer ${
                          isEditMode ? 'bg-black/60 opacity-0 group-hover:opacity-100' : 'bg-black/40 opacity-0 group-hover:opacity-100'
                        }`}
                      >
                        <div className="w-7 h-7 rounded-full bg-pink-600 flex items-center justify-center shadow-md">
                          <Upload className="w-3.5 h-3.5 text-white" />
                        </div>
                        <span className="bg-black/70 px-1.5 py-0.5 rounded text-[9px] font-bold">เปลี่ยนรูป</span>
                      </button>
                    </div>
                  </div>

                  <div className="mt-2 text-center w-full">
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.stageName}
                        onChange={(e) => onUpdateDebutMember(member.id, { stageName: e.target.value })}
                        className="text-xs font-semibold text-slate-800 bg-white border border-pink-200 rounded px-1.5 py-0.5 text-center w-full focus:outline-none"
                      />
                    ) : (
                      <h4 className="text-xs font-bold text-slate-800 truncate">
                        {member.stageName}
                      </h4>
                    )}
                    <span className="text-[10px] text-slate-500 font-medium block truncate">{member.position}</span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* View Debut Group details CTA */}
        <div className="mt-10 text-center relative z-10">
          <button
            onClick={() => onNavigateToTab('debut')}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-500 via-fuchsia-600 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white font-bold text-sm shadow-lg shadow-pink-500/25 transition transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4" />
            <span>ดูข้อมูลประวัติโปรไฟล์ทั้ง 7 สมาชิกแบบละเอียด (หน้าเดบิวต์กรุป)</span>
          </button>
        </div>

      </section>

      {/* 3. คอนเซปต์รายการ (Show Concept) */}
      <section className="rounded-3xl p-6 sm:p-8 md:p-10 border border-pink-100 bg-white shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-600">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-pink-600">SHOW CONCEPT</span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">คอนเซปต์รายการ</h2>
          </div>
        </div>

        {isEditMode ? (
          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">หัวข้อคอนเซปต์</label>
              <input
                type="text"
                value={showInfo.conceptTitle ?? ''}
                onChange={(e) => onUpdateShowInfo({ conceptTitle: e.target.value })}
                className="w-full bg-white border border-pink-200 rounded-xl px-4 py-2.5 text-slate-900 font-semibold focus:outline-none focus:border-pink-500 shadow-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-slate-700 block mb-1">คำอธิบายคอนเซปต์รายการ</label>
              <textarea
                rows={4}
                value={showInfo.conceptDescription ?? ''}
                onChange={(e) => onUpdateShowInfo({ conceptDescription: e.target.value })}
                className="w-full bg-white border border-pink-200 rounded-xl p-4 text-slate-700 text-sm focus:outline-none focus:border-pink-500 leading-relaxed shadow-sm"
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-pink-600">
              {showInfo.conceptTitle}
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              {showInfo.conceptDescription}
            </p>
          </div>
        )}
      </section>

      {/* 4. ระบบการตัดเกรดและกติกาการแข่งขัน (Grading System & Rules) */}
      <section className="rounded-3xl p-6 sm:p-8 md:p-10 border border-pink-100 bg-white shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-violet-100 border border-violet-200 flex items-center justify-center text-violet-600">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-violet-600">EVALUATION SYSTEM & RULES</span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">ระบบการตัดเกรดและกติกาการแข่งขัน</h2>
          </div>
        </div>

        {/* Rules explanation */}
        <div className="mb-6 bg-pink-50/60 border border-pink-100 rounded-2xl p-5">
          <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2 mb-2">
            <ShieldAlert className="w-4 h-4 text-pink-600" />
            <span>กติกาและโครงสร้างการแข่งขัน (Survival Stages)</span>
          </h4>
          {isEditMode ? (
            <textarea
              rows={3}
              value={showInfo.rulesDescription ?? ''}
              onChange={(e) => onUpdateShowInfo({ rulesDescription: e.target.value })}
              className="w-full bg-white border border-pink-200 rounded-xl p-3 text-slate-800 text-xs sm:text-sm focus:outline-none focus:border-pink-500 shadow-sm"
            />
          ) : (
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {showInfo.rulesDescription}
            </p>
          )}
        </div>

        {/* 3 Grading Tiers: HIGH / MIDDLE / LOW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {showInfo.gradingCriteria.map((gradeInfo, index) => {
            const isHigh = gradeInfo.grade === 'HIGH';
            const isMid = gradeInfo.grade === 'MIDDLE';
            const badgeClass = isHigh
              ? 'bg-pink-600 text-white font-bold'
              : isMid
              ? 'bg-violet-600 text-white font-bold'
              : 'bg-rose-600 text-white font-bold';

            const cardBorder = isHigh
              ? 'border-pink-200 hover:border-pink-400 bg-pink-50/50'
              : isMid
              ? 'border-violet-200 hover:border-violet-400 bg-violet-50/50'
              : 'border-rose-200 hover:border-rose-400 bg-rose-50/50';

            return (
              <div
                key={index}
                className={`rounded-2xl p-5 border ${cardBorder} transition duration-300 flex flex-col justify-between shadow-sm`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-lg text-xs font-black tracking-wider ${badgeClass}`}>
                      GRADE: {gradeInfo.grade}
                    </span>
                    <span className="text-[11px] text-slate-500 font-semibold">Mission 1 - 4 System</span>
                  </div>

                  {isEditMode ? (
                    <div className="space-y-2 mt-2">
                      <input
                        type="text"
                        value={gradeInfo.title ?? ''}
                        onChange={(e) => {
                          const updated = [...showInfo.gradingCriteria];
                          updated[index].title = e.target.value;
                          onUpdateShowInfo({ gradingCriteria: updated });
                        }}
                        className="w-full bg-white border border-pink-200 rounded px-2 py-1 text-xs font-bold text-slate-900 focus:outline-none"
                      />
                      <textarea
                        rows={2}
                        value={gradeInfo.description ?? ''}
                        onChange={(e) => {
                          const updated = [...showInfo.gradingCriteria];
                          updated[index].description = e.target.value;
                          onUpdateShowInfo({ gradingCriteria: updated });
                        }}
                        className="w-full bg-white border border-pink-200 rounded p-2 text-xs text-slate-700 focus:outline-none"
                      />
                    </div>
                  ) : (
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 mb-1.5">{gradeInfo.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{gradeInfo.description}</p>
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-200/80">
                  <span className="text-[10px] uppercase font-bold text-slate-500 block mb-1">สิทธิประโยชน์ / ผลกระทบ</span>
                  {isEditMode ? (
                    <input
                      type="text"
                      value={gradeInfo.benefits ?? ''}
                      onChange={(e) => {
                        const updated = [...showInfo.gradingCriteria];
                        updated[index].benefits = e.target.value;
                        onUpdateShowInfo({ gradingCriteria: updated });
                      }}
                      className="w-full bg-white border border-pink-200 rounded px-2 py-1 text-xs text-pink-700 font-medium focus:outline-none"
                    />
                  ) : (
                    <p className="text-xs font-semibold text-pink-700">{gradeInfo.benefits}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. รายชื่อผู้เข้าแข่งขันทั้ง 22 คน แบบเป็นตาราง ไม่ต้องมีรูป */}
      <section className="rounded-3xl p-6 sm:p-8 md:p-10 border border-pink-100 bg-white shadow-xl">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-600">
              <Trophy className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-pink-600">CONTESTANTS ROSTER</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">รายชื่อผู้เข้าแข่งขันทั้ง 22 คน</h2>
            </div>
          </div>

          {/* Add contestant button in edit mode */}
          {isEditMode && (
            <button
              onClick={() => setIsAddingContestant(true)}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white shadow-lg shadow-pink-500/20 transition flex items-center gap-2 self-start sm:self-auto"
            >
              <Plus className="w-4 h-4" />
              <span>เพิ่มผู้เข้าแข่งขัน</span>
            </button>
          )}
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-6 bg-pink-50/50 p-3 rounded-2xl border border-pink-100">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="ค้นหาชื่อ, สัญชาติ หรือชื่อจริง..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-pink-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-pink-500 shadow-sm"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto">
            <span className="text-xs text-slate-500 font-semibold whitespace-nowrap mr-1">อันดับแรกเข้า:</span>
            {[
              { id: 'ALL', label: 'ทั้งหมด' },
              { id: 'TOP7', label: '✨ Top 7' },
              { id: '8-15', label: 'อันดับ 8-15' },
              { id: '16-22', label: 'อันดับ 16-22' }
            ].map((f) => (
              <button
                key={f.id}
                onClick={() => setRankFilter(f.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition whitespace-nowrap ${
                  rankFilter === f.id
                    ? 'bg-pink-600 text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-pink-100 hover:bg-pink-50'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* 22 Contestants Table (NO PHOTOS, STRICTLY COLUMNS: ลำดับ, ชื่อ, ชื่อจริง, อายุ, สัญชาติ, อันดับแรกเข้า) */}
        <div className="overflow-x-auto rounded-2xl border border-pink-100 bg-white shadow-sm">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-pink-100 bg-pink-50/80 text-slate-700 font-bold">
                <th className="py-3.5 px-4 w-16 text-center">ลำดับ</th>
                <th className="py-3.5 px-4">ชื่อ (Name)</th>
                <th className="py-3.5 px-4">ชื่อจริง (Full Name)</th>
                <th className="py-3.5 px-4 text-center">อายุ</th>
                <th className="py-3.5 px-4">สัญชาติ</th>
                <th className="py-3.5 px-4 text-center">อันดับแรกเข้า</th>
                {isEditMode && <th className="py-3.5 px-4 text-center w-24">จัดการ</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-pink-100/60">
              {filteredContestants.length === 0 ? (
                <tr>
                  <td colSpan={isEditMode ? 7 : 6} className="py-8 text-center text-slate-400 font-medium">
                    ไม่พบข้อมูลผู้เข้าแข่งขันที่ตรงกับการค้นหา
                  </td>
                </tr>
              ) : (
                filteredContestants.map((contestant, idx) => (
                  <tr
                    key={contestant.id}
                    className="hover:bg-pink-50/40 transition group"
                  >
                    <td className="py-3 px-4 text-center font-bold text-slate-400">
                      {idx + 1}
                    </td>

                    {/* ชื่อ */}
                    <td className="py-3 px-4 font-bold text-slate-900">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={contestant.name ?? ''}
                          onChange={(e) => onUpdateContestant(contestant.id, { name: e.target.value })}
                          className="bg-white border border-pink-200 rounded px-2 py-1 text-slate-900 font-bold w-full focus:outline-none focus:border-pink-500 text-xs"
                        />
                      ) : (
                        <span>{contestant.name}</span>
                      )}
                    </td>

                    {/* ชื่อจริง */}
                    <td className="py-3 px-4 text-slate-600 font-medium">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={contestant.realName ?? ''}
                          onChange={(e) => onUpdateContestant(contestant.id, { realName: e.target.value })}
                          className="bg-white border border-pink-200 rounded px-2 py-1 text-slate-700 w-full focus:outline-none focus:border-pink-500 text-xs"
                        />
                      ) : (
                        <span>{contestant.realName}</span>
                      )}
                    </td>

                    {/* อายุ */}
                    <td className="py-3 px-4 text-center font-semibold text-slate-700">
                      {isEditMode ? (
                        <input
                          type="number"
                          value={contestant.age ?? ''}
                          onChange={(e) => onUpdateContestant(contestant.id, { age: Number(e.target.value) })}
                          className="bg-white border border-pink-200 rounded px-1.5 py-1 text-center text-slate-700 w-14 focus:outline-none focus:border-pink-500 text-xs"
                        />
                      ) : (
                        <span>{contestant.age} ปี</span>
                      )}
                    </td>

                    {/* สัญชาติ */}
                    <td className="py-3 px-4 text-slate-600">
                      {isEditMode ? (
                        <input
                          type="text"
                          value={contestant.nationality ?? ''}
                          onChange={(e) => onUpdateContestant(contestant.id, { nationality: e.target.value })}
                          className="bg-white border border-pink-200 rounded px-2 py-1 text-slate-700 w-full focus:outline-none focus:border-pink-500 text-xs"
                        />
                      ) : (
                        <span className="flex items-center gap-1.5 font-medium">
                          <Globe2 className="w-3.5 h-3.5 text-pink-400 inline" />
                          {contestant.nationality}
                        </span>
                      )}
                    </td>

                    {/* อันดับแรกเข้า */}
                    <td className="py-3 px-4 text-center">
                      {isEditMode ? (
                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={contestant.initialRank ?? ''}
                          onChange={(e) => onUpdateContestant(contestant.id, { initialRank: Number(e.target.value) })}
                          className="bg-white border border-pink-200 rounded px-2 py-1 text-xs text-slate-800 font-bold text-center w-16 focus:outline-none focus:border-pink-500 shadow-sm mx-auto block"
                        />
                      ) : (
                        <span className={`inline-flex items-center justify-center gap-1 px-3 py-0.5 rounded-full text-xs ${getRankBadgeStyle(contestant.initialRank)}`}>
                          {contestant.initialRank <= 7 && <Crown className="w-3 h-3 text-amber-300" />}
                          <span>อันดับ {contestant.initialRank}</span>
                        </span>
                      )}
                    </td>

                    {/* Action in edit mode */}
                    {isEditMode && (
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => onDeleteContestant(contestant.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                          title="ลบผู้เข้าแข่งขัน"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    )}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer summary */}
        <div className="mt-4 flex items-center justify-between text-xs text-slate-500 px-2">
          <span>แสดง {filteredContestants.length} จากทั้งหมด 22 คน</span>
          <span>* ตารางนี้แสดงข้อมูลพื้นฐานแรกเข้าก่อนการแข่งขัน</span>
        </div>

      </section>

      {/* Add contestant modal */}
      {isAddingContestant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
          <div className="bg-white border border-pink-200 rounded-3xl w-full max-w-lg p-6 shadow-2xl space-y-4 text-slate-800">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-pink-600" />
              <span>เพิ่มข้อมูลผู้เข้าแข่งขันใหม่</span>
            </h3>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block text-slate-700 font-semibold mb-1">ชื่อในรายการ</label>
                <input
                  type="text"
                  placeholder="เช่น มินแจ (Minjae)"
                  value={newContestantForm.name}
                  onChange={(e) => setNewContestantForm({ ...newContestantForm, name: e.target.value })}
                  className="w-full bg-white border border-pink-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">ชื่อจริง</label>
                <input
                  type="text"
                  placeholder="ชื่อ-นามสกุลจริง"
                  value={newContestantForm.realName}
                  onChange={(e) => setNewContestantForm({ ...newContestantForm, realName: e.target.value })}
                  className="w-full bg-white border border-pink-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">อายุ (ปี)</label>
                <input
                  type="number"
                  value={newContestantForm.age}
                  onChange={(e) => setNewContestantForm({ ...newContestantForm, age: Number(e.target.value) })}
                  className="w-full bg-white border border-pink-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">สัญชาติ</label>
                <input
                  type="text"
                  placeholder="เช่น ไทย, เกาหลีใต้"
                  value={newContestantForm.nationality}
                  onChange={(e) => setNewContestantForm({ ...newContestantForm, nationality: e.target.value })}
                  className="w-full bg-white border border-pink-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-pink-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">อันดับแรกเข้า</label>
                <input
                  type="number"
                  min={1}
                  max={99}
                  value={newContestantForm.initialRank}
                  onChange={(e) => setNewContestantForm({ ...newContestantForm, initialRank: Number(e.target.value) })}
                  className="w-full bg-white border border-pink-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-pink-500 font-medium"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-semibold mb-1">สถานะ</label>
                <select
                  value={newContestantForm.status}
                  onChange={(e) => setNewContestantForm({ ...newContestantForm, status: e.target.value as any })}
                  className="w-full bg-white border border-pink-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-pink-500 font-medium"
                >
                  <option value="active">ACTIVE</option>
                  <option value="debuted">DEBUT</option>
                  <option value="graduated">จบการศึกษา</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-pink-100">
              <button
                onClick={() => setIsAddingContestant(false)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => {
                  if (!newContestantForm.name) {
                    alert('กรุณากรอกชื่อผู้เข้าแข่งขัน');
                    return;
                  }
                  onAddContestant({
                    number: contestants.length + 1,
                    ...newContestantForm
                  });
                  setIsAddingContestant(false);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-md shadow-pink-500/20"
              >
                บันทึก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Image Picker Modal */}
      <ImagePickerModal
        isOpen={imageModalConfig.isOpen}
        onClose={() => setImageModalConfig({ ...imageModalConfig, isOpen: false })}
        currentImageUrl={imageModalConfig.currentUrl}
        onSelectImage={imageModalConfig.onSave}
        title={imageModalConfig.title}
        isBanner={imageModalConfig.isBanner}
      />

    </div>
  );
};
