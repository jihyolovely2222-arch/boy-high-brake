import React, { useState } from 'react';
import { 
  Crown, 
  Sparkles, 
  Upload, 
  Calendar, 
  Building2, 
  Music, 
  Heart, 
  PartyPopper,
  Edit3,
  User,
  Ruler,
  BrainCircuit,
  MessageSquare,
  Flame,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { DebutGroupInfo, DebutMemberProfile } from '../types/survival';
import { ImagePickerModal } from './ImagePickerModal';

interface DebutGroupPageProps {
  debutGroup: DebutGroupInfo;
  isEditMode: boolean;
  onUpdateDebutGroup: (updated: Partial<DebutGroupInfo>) => void;
  onUpdateDebutMember: (id: string, updated: Partial<DebutMemberProfile>) => void;
}

export const DebutGroupPage: React.FC<DebutGroupPageProps> = ({
  debutGroup,
  isEditMode,
  onUpdateDebutGroup,
  onUpdateDebutMember
}) => {
  // Image modal state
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

  const fireConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ['#F59E0B', '#06B6D4', '#EC4899', '#8B5CF6', '#10B981', '#ffffff']
    });
  };

  // Sort members by rank 1 to 7
  const sortedMembers = [...debutGroup.members].sort((a, b) => a.rank - b.rank);

  return (
    <div className="space-y-12 pb-20">
      
      {/* Group Hero Showcase Header */}
      <section className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-950 via-purple-950/50 to-slate-950 text-white shadow-2xl p-6 sm:p-10 md:p-12">
        {/* Subtle glowing ambient lights */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-pink-600/15 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-purple-600/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <span className="px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-widest bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 fill-white" />
              OFFICIAL DEBUT BOY GROUP (7 MEMBERS)
            </span>
            <button
              onClick={fireConfetti}
              className="px-3.5 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-violet-600 to-pink-500 hover:opacity-95 text-white border border-pink-300/40 backdrop-blur-md transition flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <PartyPopper className="w-3.5 h-3.5" />
              <span>จุดพลุฉลองเดบิวต์ (Confetti)</span>
            </button>
          </div>

            {/* Group Name */}
            {isEditMode ? (
              <div className="space-y-2 mt-2">
                <label className="text-xs text-pink-200 font-semibold">ชื่อวงเดบิวต์:</label>
                <input
                  type="text"
                  value={debutGroup.groupName ?? ''}
                  onChange={(e) => onUpdateDebutGroup({ groupName: e.target.value })}
                  className="text-3xl sm:text-5xl font-black text-white bg-slate-950/80 border border-pink-400/50 rounded-xl px-4 py-2 w-full font-['Outfit'] focus:border-pink-400 focus:outline-none"
                  placeholder="ชื่อวงเดบิวต์"
                />
              </div>
            ) : (
              <h1 className="text-3xl sm:text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-purple-200 to-amber-300 font-['Outfit'] tracking-tight drop-shadow-lg">
                {debutGroup.groupName}
              </h1>
            )}

            {/* Greeting */}
            {isEditMode ? (
              <div className="mt-2">
                <label className="text-xs text-pink-200 font-semibold">คำทักทายประจำวง (Official Greeting):</label>
                <input
                  type="text"
                  value={debutGroup.greeting ?? ''}
                  onChange={(e) => onUpdateDebutGroup({ greeting: e.target.value })}
                  className="text-sm font-semibold text-pink-300 bg-slate-950/80 border border-pink-400/50 rounded-lg px-3 py-1.5 w-full focus:outline-none focus:border-pink-400"
                />
              </div>
            ) : (
              <p className="text-sm sm:text-base font-semibold text-pink-300 mt-2 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-pink-400 flex-shrink-0" />
                <span>"{debutGroup.greeting}"</span>
              </p>
            )}

            {/* 4 Core Group Info Fields: คอนเซปต์วง, วันที่เดบิวต์, สังกัด, แฟนดอม */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
              
              {/* 1. คอนเซปต์วง */}
              <div className="bg-slate-950/70 border border-white/15 rounded-2xl p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-amber-400 font-bold uppercase tracking-wider text-[11px] mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>คอนเซปต์วง (Concept)</span>
                </div>
                {isEditMode ? (
                  <textarea
                    rows={2}
                    value={debutGroup.groupConcept ?? ''}
                    onChange={(e) => onUpdateDebutGroup({ groupConcept: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white focus:outline-none focus:border-amber-400"
                  />
                ) : (
                  <p className="text-white font-semibold leading-snug">{debutGroup.groupConcept}</p>
                )}
              </div>

              {/* 2. วันที่เดบิวต์ */}
              <div className="bg-slate-950/70 border border-white/15 rounded-2xl p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-pink-300 font-bold uppercase tracking-wider text-[11px] mb-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>วันที่เดบิวต์ (Debut Date)</span>
                </div>
                {isEditMode ? (
                  <input
                    type="text"
                    value={debutGroup.debutDate ?? ''}
                    onChange={(e) => onUpdateDebutGroup({ debutDate: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white focus:outline-none focus:border-pink-400"
                  />
                ) : (
                  <p className="text-white font-semibold">{debutGroup.debutDate}</p>
                )}
              </div>

              {/* 3. สังกัด */}
              <div className="bg-slate-950/70 border border-white/15 rounded-2xl p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-violet-300 font-bold uppercase tracking-wider text-[11px] mb-1">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>สังกัด (Agency)</span>
                </div>
                {isEditMode ? (
                  <input
                    type="text"
                    value={debutGroup.agency ?? ''}
                    onChange={(e) => onUpdateDebutGroup({ agency: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white focus:outline-none focus:border-violet-400"
                  />
                ) : (
                  <p className="text-white font-semibold">{debutGroup.agency}</p>
                )}
              </div>

              {/* 4. ชื่อแฟนดอม */}
              <div className="bg-slate-950/70 border border-white/15 rounded-2xl p-3.5 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-pink-400 font-bold uppercase tracking-wider text-[11px] mb-1">
                  <Heart className="w-3.5 h-3.5" />
                  <span>ชื่อแฟนคลับ (Fandom)</span>
                </div>
                {isEditMode ? (
                  <input
                    type="text"
                    value={debutGroup.fandomName ?? ''}
                    onChange={(e) => onUpdateDebutGroup({ fandomName: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-700 rounded p-1.5 text-xs text-white focus:outline-none focus:border-pink-400"
                  />
                ) : (
                  <p className="text-white font-semibold">{debutGroup.fandomName}</p>
                )}
              </div>

            </div>

        </div>
      </section>

      {/* 7 DEBUT MEMBERS PROFILES (7 สมาชิกเดบิวต์) */}
      <section className="space-y-6">
        
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pink-100 border border-pink-200 flex items-center justify-center text-pink-600">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-pink-600">MEMBERS PROFILE</span>
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900">รายละเอียดข้อมูลส่วนตัวสมาชิกทั้ง 7 คน</h2>
            </div>
          </div>
          <span className="text-xs text-slate-400 hidden sm:inline">
            * เรียงตามอันดับเดบิวต์ Rank 1 ถึง Rank 7
          </span>
        </div>

        {/* 7 Members Profile Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {sortedMembers.map((member) => {
            const isRank1 = member.rank === 1;
            const isRank2 = member.rank === 2;
            const isRank3 = member.rank === 3;

            let rankBadgeBg = 'bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white';
            let cardBorder = 'border-pink-100 hover:border-pink-200 bg-white';

            if (isRank1) {
              rankBadgeBg = 'bg-gradient-to-r from-amber-400 to-yellow-300 text-slate-950 font-black';
              cardBorder = 'border-amber-300 hover:border-amber-400 bg-amber-50/20 ring-1 ring-amber-300/40 shadow-md';
            } else if (isRank2) {
              rankBadgeBg = 'bg-gradient-to-r from-pink-500 to-rose-400 text-white font-black';
              cardBorder = 'border-pink-200 hover:border-pink-300 bg-pink-50/20 shadow-md';
            } else if (isRank3) {
              rankBadgeBg = 'bg-gradient-to-r from-violet-500 to-purple-400 text-white font-black';
              cardBorder = 'border-violet-200 hover:border-violet-300 bg-violet-50/20 shadow-md';
            }

            return (
              <div
                key={member.id}
                className={`rounded-3xl overflow-hidden border shadow-xl transition duration-300 flex flex-col justify-between ${cardBorder}`}
              >
                {/* Photo & Rank Badge */}
                <div className="relative aspect-[4/4.8] w-full overflow-hidden bg-slate-950 group">
                  <img
                    src={member.photoUrl}
                    alt={member.stageName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />

                  {/* Debut Rank Badge (1-7) */}
                  <div className={`absolute top-3 left-3 px-3 py-1 rounded-xl text-xs font-black tracking-wider shadow-lg flex items-center gap-1.5 ${rankBadgeBg}`}>
                    {isRank1 && <Crown className="w-3.5 h-3.5 fill-slate-950 inline" />}
                    <span>อันดับ {member.rank}</span>
                    {isRank1 && <span className="text-[10px] uppercase font-bold">(CENTER)</span>}
                  </div>

                  {/* Upload photo button / overlay */}
                  <button
                    type="button"
                    onClick={() => {
                      setImageModalConfig({
                        isOpen: true,
                        title: `อัปโหลด/เปลี่ยนรูปสมาชิก: ${member.stageName} (อันดับ ${member.rank})`,
                        currentUrl: member.photoUrl,
                        isBanner: false,
                        onSave: (url) => onUpdateDebutMember(member.id, { photoUrl: url })
                      });
                    }}
                    className={`absolute inset-0 flex flex-col items-center justify-center gap-1.5 text-white text-xs font-semibold transition cursor-pointer ${
                      isEditMode
                        ? 'bg-black/60 opacity-0 group-hover:opacity-100'
                        : 'bg-black/40 opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-full bg-pink-600/90 flex items-center justify-center shadow-lg transform group-hover:scale-110 transition">
                      <Upload className="w-5 h-5 text-white" />
                    </div>
                    <span className="bg-black/70 px-2.5 py-1 rounded-full text-[11px] font-bold">
                      คลิกเพื่อเปลี่ยนรูป
                    </span>
                  </button>

                  {/* Stage Name & Position overlay on bottom of photo */}
                  <div className="absolute bottom-3 left-4 right-4">
                    {isEditMode ? (
                      <div className="space-y-1">
                        <input
                          type="text"
                          value={member.stageName ?? ''}
                          onChange={(e) => onUpdateDebutMember(member.id, { stageName: e.target.value })}
                          className="text-lg font-bold text-white bg-slate-950/80 border border-slate-700 rounded px-2 py-0.5 w-full focus:outline-none"
                          placeholder="ชื่อในวงการ"
                        />
                        <input
                          type="text"
                          value={member.position ?? ''}
                          onChange={(e) => onUpdateDebutMember(member.id, { position: e.target.value })}
                          className="text-xs text-pink-300 bg-slate-950/80 border border-slate-700 rounded px-2 py-0.5 w-full focus:outline-none"
                          placeholder="ตำแหน่งในวง"
                        />
                      </div>
                    ) : (
                      <div>
                        <h3 className="text-xl font-black text-white font-['Outfit'] drop-shadow">
                          {member.stageName}
                        </h3>
                        <span className="text-xs font-bold text-pink-300 block">
                          {member.position}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* PERSONAL INFO FIELDS (ข้อมูลส่วนตัว) */}
                <div className="p-5 space-y-3 text-xs bg-pink-50/30">
                  
                  {/* ชื่อจริง */}
                  <div className="flex items-center justify-between py-1 border-b border-pink-100/80">
                    <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      ชื่อจริง:
                    </span>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.realName ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { realName: e.target.value })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-slate-900 font-medium focus:border-pink-500 focus:outline-none w-36 shadow-sm"
                      />
                    ) : (
                      <span className="font-bold text-slate-900">{member.realName}</span>
                    )}
                  </div>

                  {/* ตำแหน่ง */}
                  {isEditMode && (
                    <div className="flex items-center justify-between py-1 border-b border-pink-100/80">
                      <span className="text-slate-500 font-medium">ตำแหน่ง:</span>
                      <input
                        type="text"
                        value={member.position ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { position: e.target.value })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-pink-600 font-bold focus:border-pink-500 focus:outline-none w-36 shadow-sm"
                      />
                    </div>
                  )}

                  {/* อายุ */}
                  <div className="flex items-center justify-between py-1 border-b border-pink-100/80">
                    <span className="text-slate-500 font-medium">อายุ:</span>
                    {isEditMode ? (
                      <input
                        type="number"
                        value={member.age ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { age: Number(e.target.value) })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-slate-900 font-medium focus:border-pink-500 focus:outline-none w-20 shadow-sm"
                      />
                    ) : (
                      <span className="font-semibold text-slate-800">{member.age} ปี</span>
                    )}
                  </div>

                  {/* วันเกิด */}
                  <div className="flex items-center justify-between py-1 border-b border-pink-100/80">
                    <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      วันเกิด:
                    </span>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.birthDate ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { birthDate: e.target.value })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-slate-900 font-medium focus:border-pink-500 focus:outline-none w-36 shadow-sm"
                      />
                    ) : (
                      <span className="font-semibold text-slate-800">{member.birthDate}</span>
                    )}
                  </div>

                  {/* ส่วนสูง */}
                  <div className="flex items-center justify-between py-1 border-b border-pink-100/80">
                    <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                      <Ruler className="w-3.5 h-3.5 text-slate-400" />
                      ส่วนสูง:
                    </span>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.height ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { height: e.target.value })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-slate-900 font-medium focus:border-pink-500 focus:outline-none w-24 shadow-sm"
                      />
                    ) : (
                      <span className="font-semibold text-slate-800">{member.height}</span>
                    )}
                  </div>

                  {/* MBTI */}
                  <div className="flex items-center justify-between py-1 border-b border-pink-100/80">
                    <span className="text-slate-500 flex items-center gap-1.5 font-medium">
                      <BrainCircuit className="w-3.5 h-3.5 text-slate-400" />
                      MBTI:
                    </span>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.mbti ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { mbti: e.target.value.toUpperCase() })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-pink-700 font-bold focus:border-pink-500 focus:outline-none w-24 shadow-sm"
                      />
                    ) : (
                      <span className="font-bold text-pink-700 bg-pink-100 px-2 py-0.5 rounded border border-pink-200">
                        {member.mbti}
                      </span>
                    )}
                  </div>

                  {/* สัญชาติ */}
                  <div className="flex items-center justify-between py-1">
                    <span className="text-slate-500 font-medium">สัญชาติ:</span>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.nationality ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { nationality: e.target.value })}
                        className="bg-white border border-pink-200 rounded px-2 py-0.5 text-right text-slate-900 font-medium focus:border-pink-500 focus:outline-none w-28 shadow-sm"
                      />
                    ) : (
                      <span className="font-semibold text-slate-800">{member.nationality}</span>
                    )}
                  </div>

                </div>

                {/* Motto quote */}
                {member.motto && (
                  <div className="px-5 pb-4 pt-1 bg-pink-50/30">
                    {isEditMode ? (
                      <input
                        type="text"
                        value={member.motto ?? ''}
                        onChange={(e) => onUpdateDebutMember(member.id, { motto: e.target.value })}
                        className="w-full bg-white border border-pink-200 rounded px-2 py-1 text-[11px] text-slate-700 italic focus:border-pink-500 focus:outline-none shadow-sm"
                        placeholder="คติประจำใจ"
                      />
                    ) : (
                      <p className="text-[11px] text-slate-500 italic text-center border-t border-pink-100 pt-2">
                        "{member.motto}"
                      </p>
                    )}
                  </div>
                )}

              </div>
            );
          })}
        </div>

      </section>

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
