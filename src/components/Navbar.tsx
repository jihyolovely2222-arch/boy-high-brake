import React, { useRef } from 'react';
import { 
  Sparkles, 
  Trophy, 
  ListOrdered, 
  Flame, 
  Users, 
  Edit3, 
  Eye, 
  Download, 
  Upload, 
  RotateCcw,
  CheckCircle2,
  Cloud,
  CloudUpload
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'ranking' | 'mission' | 'debut';
  setActiveTab: (tab: 'home' | 'ranking' | 'mission' | 'debut') => void;
  isEditMode: boolean;
  setIsEditMode: (mode: boolean) => void;
  showTitle: string;
  onExport: () => void;
  onImport: (file: File) => void;
  onReset: () => void;
  toastMessage: string | null;
  isSyncing?: boolean;
  isFirebaseConnected?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  isEditMode,
  setIsEditMode,
  showTitle,
  onExport,
  onImport,
  onReset,
  toastMessage,
  isSyncing,
  isFirebaseConnected
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-pink-500 via-fuchsia-600 to-violet-600 text-white shadow-lg shadow-pink-500/15">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="bg-white text-pink-700 text-xs font-bold py-1.5 px-4 text-center flex items-center justify-center gap-2 shadow-md transition-all animate-pulse border-b border-pink-100">
          <CheckCircle2 className="w-3.5 h-3.5 text-pink-600" />
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          
          {/* Logo & Show Title */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-white p-[2px] shadow-lg shadow-pink-600/30 group-hover:scale-105 transition">
              <div className="w-full h-full bg-gradient-to-br from-pink-500 to-violet-600 rounded-[10px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white group-hover:rotate-12 transition" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-black text-lg sm:text-xl tracking-wider text-white font-['Outfit'] drop-shadow-sm">
                  {showTitle || "BOY HIGH: Break the Grede"}
                </span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-full bg-white/20 text-white border border-white/30 backdrop-blur-sm">
                  7 DEBUT
                </span>
              </div>
              <p className="text-[11px] text-pink-100 font-medium">K-POP Survival Database & Archive</p>
            </div>
          </div>

          {/* Center Navigation Tabs */}
          <nav className="hidden md:flex items-center gap-1.5 bg-black/20 p-1.5 rounded-2xl backdrop-blur-md border border-white/15">
            <button
              onClick={() => setActiveTab('home')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'home'
                  ? 'bg-white text-pink-600 shadow-md uppercase'
                  : 'text-white/90 hover:text-white hover:bg-white/15 uppercase'
              }`}
            >
              <Trophy className="w-4 h-4" />
              <span>1. หน้าหลัก</span>
            </button>

            <button
              onClick={() => setActiveTab('ranking')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'ranking'
                  ? 'bg-white text-pink-600 shadow-md uppercase'
                  : 'text-white/90 hover:text-white hover:bg-white/15 uppercase'
              }`}
            >
              <ListOrdered className="w-4 h-4" />
              <span>2. หน้าอันดับ (Ranking)</span>
            </button>

            <button
              onClick={() => setActiveTab('mission')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'mission'
                  ? 'bg-white text-pink-600 shadow-md uppercase'
                  : 'text-white/90 hover:text-white hover:bg-white/15 uppercase'
              }`}
            >
              <Flame className="w-4 h-4" />
              <span>3. หน้าภารกิจ (Mission)</span>
            </button>

            <button
              onClick={() => setActiveTab('debut')}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition ${
                activeTab === 'debut'
                  ? 'bg-white text-pink-600 shadow-md uppercase'
                  : 'text-white/90 hover:text-white hover:bg-white/15 uppercase'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>4. หน้าเดบิวต์กรุป</span>
            </button>
          </nav>

          {/* Right Controls: Mode Switch & Data Tools */}
          <div className="flex items-center gap-2.5">
            
            {/* Cloud Sync Status Pill */}
            <div className="hidden sm:flex items-center gap-1.5 bg-black/20 border border-white/20 px-2.5 py-1 rounded-xl text-[11px] font-semibold text-white/90 backdrop-blur-md">
              {isSyncing ? (
                <>
                  <CloudUpload className="w-3.5 h-3.5 text-amber-300 animate-bounce" />
                  <span className="text-amber-200">กำลังบันทึก...</span>
                </>
              ) : isFirebaseConnected ? (
                <>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-sm shadow-emerald-400/80"></span>
                  <span className="text-emerald-200">Cloud Sync</span>
                </>
              ) : (
                <>
                  <Cloud className="w-3.5 h-3.5 text-white/60" />
                  <span className="text-white/70">Offline Mode</span>
                </>
              )}
            </div>

            {/* Mode Switcher */}
            <div className="flex items-center bg-black/20 border border-white/20 p-1 rounded-xl shadow-inner backdrop-blur-md">
              <button
                type="button"
                onClick={() => setIsEditMode(false)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  !isEditMode
                    ? 'bg-white text-violet-700 shadow-md'
                    : 'text-white/80 hover:text-white'
                }`}
                title="โหมดเข้าชม (ดูข้อมูลที่จัดระเบียบเรียบร้อย)"
              >
                <Eye className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">โหมดเข้าชม</span>
              </button>
              <button
                type="button"
                onClick={() => setIsEditMode(true)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                  isEditMode
                    ? 'bg-white text-pink-600 shadow-md ring-2 ring-white/50'
                    : 'text-white/80 hover:text-white'
                }`}
                title="โหมดแก้ไข (สามารถคลิกแก้ไขข้อความ ตัวเลข และอัปโหลดรูปได้ทุกจุด)"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>โหมดแก้ไข</span>
              </button>
            </div>

            {/* Quick Actions dropdown/buttons */}
            <div className="hidden lg:flex items-center gap-1.5 border-l border-white/20 pl-2.5">
              <button
                onClick={onExport}
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/20 transition backdrop-blur-md"
                title="ดาวน์โหลดสำรองข้อมูล JSON (Export)"
              >
                <Download className="w-4 h-4" />
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/20 transition backdrop-blur-md"
                title="นำเข้าไฟล์ข้อมูล JSON (Import)"
              >
                <Upload className="w-4 h-4" />
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                className="hidden"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    onImport(e.target.files[0]);
                  }
                }}
              />

              <button
                onClick={onReset}
                className="p-2 rounded-lg bg-white/15 hover:bg-white/25 text-white/90 hover:text-white border border-white/20 transition backdrop-blur-md"
                title="รีเซ็ตเป็นค่าเริ่มต้น"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="md:hidden flex items-center justify-around py-2.5 border-t border-white/15 overflow-x-auto gap-1">
          <button
            onClick={() => setActiveTab('home')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
              activeTab === 'home' ? 'bg-white text-pink-600 shadow-md' : 'text-white/85'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
            <span>1. หน้าหลัก</span>
          </button>
          <button
            onClick={() => setActiveTab('ranking')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
              activeTab === 'ranking' ? 'bg-white text-pink-600 shadow-md' : 'text-white/85'
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>2. อันดับ</span>
          </button>
          <button
            onClick={() => setActiveTab('mission')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
              activeTab === 'mission' ? 'bg-white text-pink-600 shadow-md' : 'text-white/85'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>3. ภารกิจ</span>
          </button>
          <button
            onClick={() => setActiveTab('debut')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap flex items-center gap-1.5 transition ${
              activeTab === 'debut' ? 'bg-white text-pink-600 shadow-md' : 'text-white/85'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>4. เดบิวต์</span>
          </button>
        </div>

      </div>
    </header>
  );
};
