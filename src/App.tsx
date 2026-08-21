import React from 'react';
import { useSurvivalData } from './hooks/useSurvivalData';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { RankingPage } from './components/RankingPage';
import { MissionPage } from './components/MissionPage';
import { DebutGroupPage } from './components/DebutGroupPage';
import { Edit3, Eye, Sparkles, CheckCircle2, ShieldCheck, Heart } from 'lucide-react';

export default function App() {
  const {
    data,
    isEditMode,
    setIsEditMode,
    activeTab,
    setActiveTab,
    selectedMissionId,
    setSelectedMissionId,
    toastMessage,
    resetToDefault,
    exportToJson,
    importFromJson,
    updateShowInfo,
    updateContestant,
    addContestant,
    deleteContestant,
    updateDebutGroup,
    updateDebutMember,
    updateMission,
    addMissionSubTable,
    updateMissionRow,
    addMissionRow,
    deleteMissionRow,
    updateMissionTableName,
    isSyncing,
    isFirebaseConnected,
  } = useSurvivalData();

  return (
    <div className="min-h-screen bg-[#faf5f9] text-slate-800 flex flex-col font-['Prompt',sans-serif] selection:bg-pink-500 selection:text-white">
      
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isEditMode={isEditMode}
        setIsEditMode={setIsEditMode}
        showTitle={data.showInfo.showTitle}
        onExport={exportToJson}
        onImport={importFromJson}
        onReset={resetToDefault}
        toastMessage={toastMessage}
        isSyncing={isSyncing}
        isFirebaseConnected={isFirebaseConnected}
      />

      {/* Mode Status Bar banner (Sticky hint) */}
      <div className={`py-2 px-4 text-xs font-semibold flex items-center justify-between border-b transition-colors ${
        isEditMode
          ? 'bg-pink-100/90 border-pink-200 text-pink-900'
          : 'bg-white/80 border-pink-100 text-slate-600 backdrop-blur-md'
      }`}>
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between px-2 sm:px-4">
          <div className="flex items-center gap-2">
            {isEditMode ? (
              <>
                <Edit3 className="w-3.5 h-3.5 text-pink-600 animate-pulse" />
                <span className="font-bold">โหมดแก้ไขเปิดอยู่:</span>
                <span className="hidden sm:inline text-pink-700">
                  คุณสามารถคลิกแก้ไขชื่อ ตัวเลข ข้อความ และอัปโหลดรูปภาพได้โดยตรง (ข้อมูลจะบันทึกลงเครื่องอัตโนมัติ)
                </span>
              </>
            ) : (
              <>
                <Eye className="w-3.5 h-3.5 text-violet-600" />
                <span className="font-bold text-slate-700">โหมดเข้าชม (Viewer Mode):</span>
                <span className="hidden sm:inline text-slate-500">
                  จัดแสดงข้อมูลเรียบร้อย สวยงาม และเป็นระเบียบ
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsEditMode(!isEditMode)}
              className={`text-[11px] underline font-bold transition ${
                isEditMode ? 'text-pink-700 hover:text-pink-900' : 'text-violet-600 hover:text-violet-800'
              }`}
            >
              {isEditMode ? 'สลับเป็นโหมดเข้าชม' : 'สลับเป็นโหมดแก้ไข'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {activeTab === 'home' && (
          <HomePage
            showInfo={data.showInfo}
            contestants={data.contestants}
            debutGroup={data.debutGroup}
            isEditMode={isEditMode}
            onUpdateShowInfo={updateShowInfo}
            onUpdateContestant={updateContestant}
            onAddContestant={addContestant}
            onDeleteContestant={deleteContestant}
            onUpdateDebutGroup={updateDebutGroup}
            onUpdateDebutMember={updateDebutMember}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'ranking' && (
          <RankingPage
            contestants={data.contestants}
            isEditMode={isEditMode}
            onUpdateContestant={updateContestant}
            onNavigateToTab={setActiveTab}
          />
        )}

        {activeTab === 'mission' && (
          <MissionPage
            missions={data.missions}
            selectedMissionId={selectedMissionId}
            setSelectedMissionId={setSelectedMissionId}
            isEditMode={isEditMode}
            onUpdateMission={updateMission}
            onAddSubTable={addMissionSubTable}
            onUpdateMissionRow={updateMissionRow}
            onAddMissionRow={addMissionRow}
            onDeleteMissionRow={deleteMissionRow}
            onUpdateTableName={updateMissionTableName}
          />
        )}

        {activeTab === 'debut' && (
          <DebutGroupPage
            debutGroup={data.debutGroup}
            isEditMode={isEditMode}
            onUpdateDebutGroup={updateDebutGroup}
            onUpdateDebutMember={updateDebutMember}
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-pink-100 bg-white/90 py-8 text-center text-xs text-slate-500 mt-12">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-pink-500" />
            <span className="font-semibold text-slate-700 font-['Outfit']">
              {data.showInfo.showTitle} Database & Archive
            </span>
            <span className="text-pink-200">|</span>
            <span>22 Contestants &bull; 7 Debut Members</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <span>ฐานข้อมูลเรียลไทม์ Firebase Firestore & Local Cache</span>
            <span>&bull;</span>
            <span>รองรับการ Export / Import ข้อมูล JSON</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
