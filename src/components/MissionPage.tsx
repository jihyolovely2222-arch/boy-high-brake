import React, { useState } from 'react';
import { 
  Flame, 
  Layers, 
  Trophy, 
  Plus, 
  Trash2, 
  Edit3, 
  Sparkles, 
  Music, 
  Users, 
  CheckCircle2, 
  Award, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { Mission, MissionSubTable, MissionRow, GradeType } from '../types/survival';

interface MissionPageProps {
  missions: Mission[];
  selectedMissionId: number;
  setSelectedMissionId: (id: number) => void;
  isEditMode: boolean;
  onUpdateMission: (missionId: number, updated: Partial<Mission>) => void;
  onAddSubTable: (missionId: number, tableName: string) => void;
  onUpdateMissionRow: (missionId: number, tableId: string, rowId: string, updated: Partial<MissionRow>) => void;
  onAddMissionRow: (missionId: number, tableId: string, initialRow?: Partial<MissionRow>) => void;
  onDeleteMissionRow: (missionId: number, tableId: string, rowId: string) => void;
  onUpdateTableName: (missionId: number, tableId: string, newName: string) => void;
}

// Helper function to group rows by team
function getTeamGroups(rows: MissionRow[]) {
  const groups: {
    teamKey: string;
    teamName: string;
    song: string;
    originalArtist: string;
    bonusScore: string | number;
    matchResult: string;
    rows: { row: MissionRow; originalIndex: number }[];
  }[] = [];

  const map = new Map<string, typeof groups[0]>();

  rows.forEach((row, idx) => {
    const key = (row.team || 'ไม่มีทีม').trim();
    if (!map.has(key)) {
      const g = {
        teamKey: key,
        teamName: row.team ?? '',
        song: row.song ?? '',
        originalArtist: row.originalArtist ?? '',
        bonusScore: row.bonusScore ?? '',
        matchResult: row.matchResult ?? '',
        rows: []
      };
      map.set(key, g);
      groups.push(g);
    }
    map.get(key)!.rows.push({ row, originalIndex: idx });
  });

  return groups;
}

export const MissionPage: React.FC<MissionPageProps> = ({
  missions,
  selectedMissionId,
  setSelectedMissionId,
  isEditMode,
  onUpdateMission,
  onAddSubTable,
  onUpdateMissionRow,
  onAddMissionRow,
  onDeleteMissionRow,
  onUpdateTableName
}) => {
  const currentMission = missions.find((m) => m.id === selectedMissionId) || missions[0];

  // Quick add team modal / state
  const [newTeamModalTableId, setNewTeamModalTableId] = useState<string | null>(null);
  const [newTeamForm, setNewTeamForm] = useState({
    team: 'Team New',
    song: 'New Song',
    originalArtist: 'Artist',
    memberNames: 'ผู้เข้าแข่งขัน 1, ผู้เข้าแข่งขัน 2'
  });

  const getEvaluationBadge = (type: 'grade' | 'rank', id: number) => {
    if (type === 'grade') {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-bold bg-pink-100 text-pink-700 border border-pink-200 flex items-center gap-1.5 shadow-sm">
          <Layers className="w-3.5 h-3.5" />
          <span>ระบบประเมินเกรด (HIGH / MIDDLE / LOW)</span>
        </span>
      );
    }
    return (
      <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200 flex items-center gap-1.5 shadow-sm">
        <Trophy className="w-3.5 h-3.5" />
        <span>ระบบจัดอันดับโกลบอล (Rank Evaluation)</span>
      </span>
    );
  };

  const getResultBadgeStyle = (result: string) => {
    if (result.includes('DEBUT') || result.includes('ชนะเลิศ') || result.includes('1st')) {
      return 'bg-amber-100 text-amber-900 border border-amber-300 font-bold';
    }
    if (result.includes('ชนะ') || result.includes('ผ่าน') || result.includes('ยอดเยี่ยม')) {
      return 'bg-pink-100 text-pink-700 border border-pink-200 font-bold';
    }
    if (result.includes('จบการศึกษา')) {
      return 'bg-rose-100 text-rose-700 border border-rose-200 font-bold';
    }
    return 'bg-pink-50/50 text-slate-700 border border-pink-100';
  };

  const handleAddTeamSubmit = (tableId: string) => {
    const names = newTeamForm.memberNames.split(/[,|\n]/).map(n => n.trim()).filter(Boolean);
    if (names.length === 0) {
      names.push('ชื่อผู้เข้าแข่งขัน');
    }

    names.forEach((name) => {
      onAddMissionRow(currentMission.id, tableId, {
        team: newTeamForm.team,
        song: newTeamForm.song,
        originalArtist: newTeamForm.originalArtist,
        contestantName: name,
        individualScore: currentMission.id === 5 ? '-' : 0,
        bonusScore: currentMission.id === 5 ? '0 คะแนนทั้งทีม' : 0,
        totalScore: currentMission.id === 5 ? '-' : 0,
        matchResult: 'รอประเมินผล',
        gradeOrRank: currentMission.evaluationType === 'grade' ? 'MIDDLE' : 'อันดับ 1'
      });
    });

    setNewTeamModalTableId(null);
    setNewTeamForm({
      team: 'Team New',
      song: 'New Song',
      originalArtist: 'Artist',
      memberNames: 'ผู้เข้าแข่งขัน 1, ผู้เข้าแข่งขัน 2'
    });
  };

  return (
    <div className="space-y-10 pb-16">
      
      {/* Top Mission Switcher Tabs */}
      <section className="rounded-3xl p-6 border border-pink-100 bg-white shadow-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-pink-600 mb-1">
              <Flame className="w-4 h-4" />
              <span>SURVIVAL MISSION STAGES (1 - 7)</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900">
              ภารกิจการแข่งขันทั้งหมด (Missions)
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            {getEvaluationBadge(currentMission.evaluationType, currentMission.id)}
          </div>
        </div>

        {/* 7 Missions Horizontal Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {missions.map((mission) => {
            const isSelected = mission.id === selectedMissionId;
            const isGrade = mission.evaluationType === 'grade';

            return (
              <button
                key={mission.id}
                onClick={() => setSelectedMissionId(mission.id)}
                className={`p-3 rounded-2xl border text-left transition relative flex flex-col justify-between min-h-[90px] ${
                  isSelected
                    ? 'bg-gradient-to-r from-pink-500 to-violet-600 text-white border-transparent shadow-md shadow-pink-500/25 ring-2 ring-pink-400'
                    : 'bg-white hover:bg-pink-50/50 border-pink-100 hover:border-pink-200 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                    isSelected ? 'bg-white text-pink-600 shadow-sm' : 'bg-pink-50 text-slate-600 border border-pink-100'
                  }`}>
                    M{mission.id}
                  </span>
                  <span className={`text-[9px] font-bold ${isSelected ? 'text-pink-100' : (isGrade ? 'text-pink-600' : 'text-amber-600')}`}>
                    {isGrade ? 'GRADE' : 'RANK'}
                  </span>
                </div>

                <div className="mt-2">
                  <span className={`text-xs font-bold block leading-tight truncate ${
                    isSelected ? 'text-white' : 'text-slate-800'
                  }`}>
                    {mission.title}
                  </span>
                  <span className={`text-[10px] block truncate ${
                    isSelected ? 'text-pink-100' : 'text-slate-400'
                  }`}>
                    {mission.id <= 4 ? 'เกรด H/M/L' : 'จัดอันดับ'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Selected Mission Header Banner */}
      <section className="rounded-3xl p-6 sm:p-8 border border-pink-100 bg-white shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-sm shadow-pink-500/20">
                MISSION #{currentMission.id}
              </span>
              <span className="text-xs text-slate-500 font-medium">
                {currentMission.evaluationType === 'grade' ? '• ประเมินผลเกรด HIGH / MIDDLE / LOW' : '• ประเมินผลระบบอันดับ (Rank 1-22)'}
              </span>
              <span className="text-xs text-rose-600 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200 font-semibold">
                ผู้ถูกคัดออก: "จบการศึกษา"
              </span>
            </div>

            {isEditMode ? (
              <div className="space-y-2 pt-2">
                <input
                  type="text"
                  value={currentMission.title ?? ''}
                  onChange={(e) => onUpdateMission(currentMission.id, { title: e.target.value })}
                  className="text-xl sm:text-2xl font-bold text-slate-900 bg-white border border-pink-200 rounded-xl px-3 py-1.5 w-full focus:outline-none focus:border-pink-500 shadow-sm"
                />
                <input
                  type="text"
                  value={currentMission.thaiTitle ?? ''}
                  onChange={(e) => onUpdateMission(currentMission.id, { thaiTitle: e.target.value })}
                  className="text-sm text-pink-600 font-bold bg-white border border-pink-200 rounded-xl px-3 py-1 w-full focus:outline-none focus:border-pink-500 shadow-sm"
                />
                <textarea
                  rows={2}
                  value={currentMission.description ?? ''}
                  onChange={(e) => onUpdateMission(currentMission.id, { description: e.target.value })}
                  className="text-xs text-slate-700 bg-white border border-pink-200 rounded-xl p-3 w-full focus:outline-none focus:border-pink-500 shadow-sm"
                />
              </div>
            ) : (
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Outfit']">
                  {currentMission.title}
                </h2>
                <p className="text-sm font-bold text-pink-600 mt-1">
                  {currentMission.thaiTitle}
                </p>
                <p className="text-xs sm:text-sm text-slate-600 mt-2 max-w-3xl leading-relaxed font-medium">
                  {currentMission.description}
                </p>
              </div>
            )}
          </div>

          {/* Add SubTable in edit mode */}
          {isEditMode && (
            <div className="flex-shrink-0">
              <button
                onClick={() => {
                  const name = prompt('กรุณากรอกชื่อตารางภารกิจใหม่:');
                  if (name) onAddSubTable(currentMission.id, name);
                }}
                className="px-4 py-2.5 rounded-xl text-xs font-bold bg-pink-600 hover:bg-pink-700 text-white shadow-md flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>เพิ่มตารางในมิชชันนี้</span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* RENDER ALL TABLES FOR THIS MISSION */}
      <div className="space-y-10">
        {currentMission.tables.map((table, tableIndex) => {
          const isBlackMission = table.isSpecialBlackMission;

          return (
            <section
              key={table.id}
              className={`rounded-3xl p-6 sm:p-8 border shadow-xl ${
                isBlackMission
                  ? 'border-violet-300 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white'
                  : 'border-pink-100 bg-white'
              }`}
            >
              {/* Table Header & Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    isBlackMission
                      ? 'bg-purple-900/80 border border-purple-500/50 text-purple-200'
                      : 'bg-pink-100 border border-pink-200 text-pink-600'
                  }`}>
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    {isEditMode ? (
                      <input
                        type="text"
                        value={table.tableName ?? ''}
                        onChange={(e) => onUpdateTableName(currentMission.id, table.id, e.target.value)}
                        className={`text-lg sm:text-xl font-bold rounded px-2 py-0.5 focus:outline-none ${
                          isBlackMission 
                            ? 'text-white bg-slate-900 border border-purple-500' 
                            : 'text-slate-900 bg-white border border-pink-200 focus:border-pink-500'
                        }`}
                      />
                    ) : (
                      <h3 className={`text-lg sm:text-xl font-bold flex items-center gap-2 ${
                        isBlackMission ? 'text-white' : 'text-slate-900'
                      }`}>
                        <span>{table.tableName}</span>
                        {isBlackMission && (
                          <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase">
                            Special Black Mission
                          </span>
                        )}
                      </h3>
                    )}
                    <span className={`text-xs ${isBlackMission ? 'text-purple-300' : 'text-slate-400'}`}>
                      ตารางที่ {tableIndex + 1} • {table.rows.length} ผู้เข้าแข่งขัน
                    </span>
                  </div>
                </div>

                {/* Actions: Add Team / Add Member */}
                {isEditMode && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setNewTeamModalTableId(table.id)}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-90 text-white flex items-center gap-1.5 shadow"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>เพิ่มทีมใหม่</span>
                    </button>
                    <button
                      onClick={() => onAddMissionRow(currentMission.id, table.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 ${
                        isBlackMission
                          ? 'bg-slate-800 hover:bg-slate-700 text-purple-200 border border-purple-500/40'
                          : 'bg-pink-50 hover:bg-pink-100 text-pink-700 border border-pink-200'
                      }`}
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>เพิ่มแถวสมาชิก</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Special Note for Black Mission if applicable */}
              {isBlackMission && (
                <div className="mb-4 p-3 rounded-xl bg-purple-900/40 border border-purple-500/40 text-xs text-purple-200 flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-purple-400 flex-shrink-0" />
                  <span>
                    <strong>กติกาพิเศษ Black Mission:</strong> ไม่มีคะแนนรายบุคคลและคะแนนรวม คะแนนโบนัสจะระบุเป็น <em>"ทั้งทีม"</em> ไม่มีเกรด/อันดับ และตัดสินผลการแข่งขันเป็นรายบุคคล
                  </span>
                </div>
              )}

              {/* MISSION DATA TABLE */}
              <div className={`overflow-x-auto rounded-2xl border shadow-sm ${
                isBlackMission
                  ? 'border-purple-800/80 bg-slate-950/90'
                  : 'border-pink-100 bg-white'
              }`}>
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className={`border-b font-bold ${
                      isBlackMission
                        ? 'border-purple-800 bg-purple-950/80 text-purple-200'
                        : 'border-pink-100 bg-pink-50/80 text-slate-700'
                    }`}>
                      <th className="py-3.5 px-3 w-12 text-center">#</th>
                      <th className="py-3.5 px-4 min-w-[120px]">ทีม (Team)</th>
                      <th className="py-3.5 px-4 min-w-[130px]">เพลง (Song)</th>
                      <th className="py-3.5 px-4 min-w-[120px]">ศิลปินต้นฉบับ</th>
                      <th className="py-3.5 px-4 min-w-[140px]">ชื่อผู้เข้าแข่งขัน</th>

                      {/* Columns conditional based on Black Mission vs Standard */}
                      {!isBlackMission ? (
                        <>
                          <th className="py-3.5 px-3 text-center min-w-[95px]">คะแนนรายบุคคล</th>
                          <th className="py-3.5 px-3 text-center min-w-[85px]">คะแนนโบนัส</th>
                          <th className="py-3.5 px-3 text-center min-w-[90px] bg-pink-100/60 text-pink-700 font-bold">คะแนนรวม</th>
                        </>
                      ) : (
                        <th className="py-3.5 px-4 text-center min-w-[160px] text-purple-300">
                          คะแนนโบนัส (ทั้งทีม)
                        </th>
                      )}

                      <th className="py-3.5 px-4 text-center min-w-[130px]">ผลการแข่งขัน</th>

                      {!isBlackMission && (
                        <th className="py-3.5 px-3 text-center min-w-[95px]">
                          {currentMission.evaluationType === 'grade' ? 'เกรด (Grade)' : 'อันดับ (Rank)'}
                        </th>
                      )}

                      {isEditMode && <th className="py-3.5 px-3 text-center w-16">ลบ</th>}
                    </tr>
                  </thead>
                  <tbody className="text-slate-700">
                    {table.rows.length === 0 ? (
                      <tr>
                        <td colSpan={isBlackMission ? 7 : (isEditMode ? 10 : 9)} className="py-8 text-center text-slate-400 font-medium">
                          ยังไม่มีข้อมูลในตารางนี้ คลิก "เพิ่มทีมใหม่" หรือ "เพิ่มแถวสมาชิก" เพื่อเริ่มกรอกข้อมูล
                        </td>
                      </tr>
                    ) : (
                      (() => {
                        const teamGroups = getTeamGroups(table.rows);

                        return teamGroups.map((group, groupIdx) => {
                          const rowCount = group.rows.length;
                          const isEvenGroup = groupIdx % 2 === 0;
                          const teamNumber = groupIdx + 1;

                          return group.rows.map(({ row }, rIdxInGroup) => {
                            const isFirstInGroup = rIdxInGroup === 0;
                            const isLastInGroup = rIdxInGroup === rowCount - 1;

                            // Group styling
                            const trBorderClass = isLastInGroup
                              ? (isBlackMission ? 'border-b-2 border-purple-700/70' : 'border-b-2 border-pink-200/90')
                              : (isBlackMission ? 'border-b border-purple-900/40' : 'border-b border-pink-100/60');

                            const trBgClass = isBlackMission
                              ? (isEvenGroup ? 'bg-slate-950/80 hover:bg-purple-950/40' : 'bg-purple-950/20 hover:bg-purple-950/50')
                              : (isEvenGroup ? 'bg-white hover:bg-pink-50/40' : 'bg-pink-50/15 hover:bg-pink-50/50');

                            return (
                              <tr key={row.id} className={`${trBorderClass} ${trBgClass} transition`}>
                                {/* # Sequence Number - MERGED FOR SAME TEAM (Shows Team Number) */}
                                {isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className={`py-3.5 px-3 text-center font-bold text-sm align-middle border-r ${
                                      isBlackMission 
                                        ? 'border-purple-800/80 text-purple-300 bg-purple-950/30' 
                                        : 'border-pink-100 text-pink-700 bg-pink-50/20'
                                    }`}
                                  >
                                    <span className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-xs font-black shadow-xs ${
                                      isBlackMission 
                                        ? 'bg-purple-900/80 text-purple-200 border border-purple-600/50' 
                                        : 'bg-pink-100 text-pink-700 border border-pink-200'
                                    }`}>
                                      {teamNumber}
                                    </span>
                                  </td>
                                )}

                                {/* 1. ทีม (Team) - MERGED FOR SAME TEAM */}
                                {isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className={`py-3.5 px-4 font-semibold align-middle border-r ${
                                      isBlackMission 
                                        ? 'border-purple-800/80 bg-purple-950/40' 
                                        : 'border-pink-100 bg-pink-50/30'
                                    }`}
                                  >
                                    {isEditMode ? (
                                      <div className="space-y-1.5 min-w-[140px]">
                                        <input
                                          type="text"
                                          value={group.teamName ?? ''}
                                          onChange={(e) => {
                                            const newTeam = e.target.value;
                                            group.rows.forEach(({ row: r }) => {
                                              onUpdateMissionRow(currentMission.id, table.id, r.id, { team: newTeam });
                                            });
                                          }}
                                          placeholder="ชื่อทีม"
                                          className={`rounded-lg px-2.5 py-1 text-xs font-bold w-full focus:outline-none ${
                                            isBlackMission
                                              ? 'bg-slate-900 border border-purple-700 text-purple-200 focus:border-purple-400'
                                              : 'bg-white border border-pink-300 text-pink-700 focus:border-pink-500 shadow-sm'
                                          }`}
                                        />
                                        <div className="flex items-center justify-between gap-1 pt-0.5">
                                          <span className="text-[10px] text-slate-400 font-medium">
                                            {rowCount} สมาชิก
                                          </span>
                                          <button
                                            type="button"
                                            onClick={() => {
                                              onAddMissionRow(currentMission.id, table.id, {
                                                team: group.teamName,
                                                song: group.song,
                                                originalArtist: group.originalArtist,
                                                contestantName: 'ผู้เข้าแข่งขันใหม่',
                                                individualScore: isBlackMission ? '-' : '0',
                                                bonusScore: group.bonusScore || (isBlackMission ? '0 คะแนนทั้งทีม' : '0'),
                                                totalScore: isBlackMission ? '-' : '0',
                                                matchResult: group.matchResult || 'รอประเมินผล',
                                                gradeOrRank: currentMission.evaluationType === 'grade' ? 'MIDDLE' : 'อันดับ 1'
                                              });
                                            }}
                                            className={`px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1 transition ${
                                              isBlackMission
                                                ? 'bg-purple-900/80 hover:bg-purple-800 text-purple-200 border border-purple-600'
                                                : 'bg-pink-100 hover:bg-pink-200 text-pink-700 border border-pink-200'
                                            }`}
                                            title="เพิ่มสมาชิกเข้าทีมนี้"
                                          >
                                            <Plus className="w-2.5 h-2.5" />
                                            <span>เพิ่มคนในทีม</span>
                                          </button>
                                        </div>
                                      </div>
                                    ) : (
                                      <div className="space-y-1">
                                        <span className={`font-black text-sm block leading-tight ${
                                          isBlackMission ? 'text-purple-300' : 'text-pink-600'
                                        }`}>
                                          {group.teamName || '-'}
                                        </span>
                                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                                          isBlackMission 
                                            ? 'bg-purple-900/60 text-purple-200 border border-purple-500/30' 
                                            : 'bg-pink-100/90 text-pink-700 border border-pink-200 shadow-xs'
                                        }`}>
                                          <Users className="w-3 h-3" />
                                          {rowCount} สมาชิก
                                        </span>
                                      </div>
                                    )}
                                  </td>
                                )}

                                {/* 2. เพลง (Song) - MERGED FOR SAME TEAM */}
                                {isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className={`py-3.5 px-4 align-middle border-r ${
                                      isBlackMission ? 'border-purple-800/80' : 'border-pink-100'
                                    }`}
                                  >
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={group.song ?? ''}
                                        onChange={(e) => {
                                          const newSong = e.target.value;
                                          group.rows.forEach(({ row: r }) => {
                                            onUpdateMissionRow(currentMission.id, table.id, r.id, { song: newSong });
                                          });
                                        }}
                                        placeholder="ชื่อเพลง"
                                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold w-full focus:outline-none ${
                                          isBlackMission
                                            ? 'bg-slate-900 border border-purple-700 text-white focus:border-purple-400'
                                            : 'bg-white border border-pink-200 text-slate-800 focus:border-pink-500 shadow-sm'
                                        }`}
                                      />
                                    ) : (
                                      <div className="flex items-center gap-1.5 font-semibold">
                                        <Music className="w-3.5 h-3.5 text-pink-500 flex-shrink-0" />
                                        <span className={isBlackMission ? 'text-white' : 'text-slate-800'}>
                                          {group.song || '-'}
                                        </span>
                                      </div>
                                    )}
                                  </td>
                                )}

                                {/* 3. ศิลปินต้นฉบับ (Original Artist) - MERGED FOR SAME TEAM */}
                                {isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className={`py-3.5 px-4 align-middle border-r ${
                                      isBlackMission ? 'border-purple-800/80' : 'border-pink-100'
                                    }`}
                                  >
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={group.originalArtist ?? ''}
                                        onChange={(e) => {
                                          const newArtist = e.target.value;
                                          group.rows.forEach(({ row: r }) => {
                                            onUpdateMissionRow(currentMission.id, table.id, r.id, { originalArtist: newArtist });
                                          });
                                        }}
                                        placeholder="ศิลปินต้นฉบับ"
                                        className={`rounded-lg px-2.5 py-1 text-xs w-full focus:outline-none ${
                                          isBlackMission
                                            ? 'bg-slate-900 border border-purple-700 text-slate-300 focus:border-purple-400'
                                            : 'bg-white border border-pink-200 text-slate-600 focus:border-pink-500 shadow-sm'
                                        }`}
                                      />
                                    ) : (
                                      <span className={isBlackMission ? 'text-slate-400' : 'text-slate-500 font-medium'}>
                                        {group.originalArtist || '-'}
                                      </span>
                                    )}
                                  </td>
                                )}

                                {/* 4. ชื่อผู้เข้าแข่งขัน (Contestant Name) */}
                                <td className="py-3.5 px-4 font-bold align-middle">
                                  {isEditMode ? (
                                    <input
                                      type="text"
                                      value={row.contestantName ?? ''}
                                      onChange={(e) => onUpdateMissionRow(currentMission.id, table.id, row.id, { contestantName: e.target.value })}
                                      className={`rounded px-2 py-1 text-xs font-bold w-full focus:outline-none ${
                                        isBlackMission ? 'bg-slate-900 border border-purple-700 text-white' : 'bg-white border border-pink-200 text-slate-900 focus:border-pink-500'
                                      }`}
                                    />
                                  ) : (
                                    <span className={isBlackMission ? 'text-white' : 'text-slate-900'}>
                                      {row.contestantName}
                                    </span>
                                  )}
                                </td>

                                {/* If Standard Table: 5. คะแนนรายบุคคล */}
                                {!isBlackMission && (
                                  <td className="py-3 px-3 text-center align-middle">
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={row.individualScore ?? ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          const numInd = Number(val);
                                          const numBon = Number(group.bonusScore ?? row.bonusScore);
                                          const autoTotal = !isNaN(numInd) && !isNaN(numBon) ? numInd + numBon : row.totalScore;
                                          onUpdateMissionRow(currentMission.id, table.id, row.id, {
                                            individualScore: val,
                                            totalScore: autoTotal
                                          });
                                        }}
                                        className="bg-white border border-pink-200 rounded px-1.5 py-1 text-center text-xs text-slate-800 w-16 focus:outline-none focus:border-pink-500 shadow-sm"
                                      />
                                    ) : (
                                      <span className="font-mono">{row.individualScore}</span>
                                    )}
                                  </td>
                                )}

                                {/* 6. คะแนนโบนัส (Bonus Score) - MERGED FOR SAME TEAM */}
                                {!isBlackMission && isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className="py-3.5 px-3 text-center text-amber-700 font-bold align-middle border-r border-l border-pink-100 bg-amber-50/20"
                                  >
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={group.bonusScore ?? ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          group.rows.forEach(({ row: r }) => {
                                            const numInd = Number(r.individualScore);
                                            const numBon = Number(val);
                                            const autoTotal = !isNaN(numInd) && !isNaN(numBon) ? numInd + numBon : r.totalScore;
                                            onUpdateMissionRow(currentMission.id, table.id, r.id, {
                                              bonusScore: val,
                                              totalScore: autoTotal
                                            });
                                          });
                                        }}
                                        className="bg-white border border-pink-200 rounded px-1.5 py-1 text-center text-xs text-amber-700 font-bold w-16 focus:outline-none focus:border-pink-500 shadow-sm mx-auto block"
                                      />
                                    ) : (
                                      <span className="font-mono text-xs px-2 py-0.5 rounded-full bg-amber-100/80 text-amber-800 border border-amber-200/60 shadow-2xs">
                                        +{group.bonusScore}
                                      </span>
                                    )}
                                  </td>
                                )}

                                {/* 7. คะแนนรวม (Total Score) */}
                                {!isBlackMission && (
                                  <td className="py-3 px-3 text-center font-black text-pink-700 bg-pink-50/40 align-middle border-r border-pink-100">
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={row.totalScore ?? ''}
                                        onChange={(e) => onUpdateMissionRow(currentMission.id, table.id, row.id, { totalScore: e.target.value })}
                                        className="bg-white border border-pink-200 rounded px-1.5 py-1 text-center text-xs text-pink-700 font-black w-18 focus:outline-none focus:border-pink-500 shadow-sm mx-auto block"
                                      />
                                    ) : (
                                      <span className="font-mono">{row.totalScore}</span>
                                    )}
                                  </td>
                                )}

                                {/* If Black Mission: Single Bonus Score column containing "ทั้งทีม" (Merged for team) */}
                                {isBlackMission && isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className="py-3.5 px-4 text-center font-bold text-purple-300 align-middle border-r border-purple-800/80"
                                  >
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={group.bonusScore ?? ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          group.rows.forEach(({ row: r }) => {
                                            onUpdateMissionRow(currentMission.id, table.id, r.id, { bonusScore: val });
                                          });
                                        }}
                                        className="bg-slate-900 border border-purple-700 rounded px-2 py-1 text-center text-xs text-purple-300 w-full focus:outline-none focus:border-purple-400"
                                        placeholder="+50,000 คะแนนทั้งทีม"
                                      />
                                    ) : (
                                      <span className="px-3 py-1 rounded-full bg-purple-900/60 border border-purple-500/40 text-purple-200 text-xs shadow-sm">
                                        {group.bonusScore || '-'}
                                      </span>
                                    )}
                                  </td>
                                )}

                                {/* 8. ผลการแข่งขัน (Match Result) - MERGED FOR SAME TEAM */}
                                {isFirstInGroup && (
                                  <td
                                    rowSpan={rowCount}
                                    className={`py-3.5 px-4 text-center align-middle border-r ${
                                      isBlackMission ? 'border-purple-800/80 bg-purple-950/20' : 'border-pink-100 bg-pink-50/15'
                                    }`}
                                  >
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={group.matchResult ?? ''}
                                        onChange={(e) => {
                                          const val = e.target.value;
                                          group.rows.forEach(({ row: r }) => {
                                            onUpdateMissionRow(currentMission.id, table.id, r.id, { matchResult: val });
                                          });
                                        }}
                                        className={`rounded px-2 py-1 text-xs w-full focus:outline-none ${
                                          isBlackMission ? 'bg-slate-900 border border-purple-700 text-white' : 'bg-white border border-pink-200 text-slate-800 focus:border-pink-500'
                                        }`}
                                        placeholder="เช่น ผ่าน, ชนะ, จบการศึกษา"
                                      />
                                    ) : (
                                      <span className={`inline-block px-3 py-1 rounded-md text-xs font-semibold shadow-xs ${getResultBadgeStyle(group.matchResult || '')}`}>
                                        {group.matchResult || '-'}
                                      </span>
                                    )}
                                  </td>
                                )}

                                {/* 9. เกรด (M1-4) หรือ อันดับ (M5-7) (Omitted in Black Mission) */}
                                {!isBlackMission && (
                                  <td className="py-3.5 px-3 text-center align-middle">
                                    {isEditMode ? (
                                      <input
                                        type="text"
                                        value={row.gradeOrRank ?? ''}
                                        onChange={(e) => onUpdateMissionRow(currentMission.id, table.id, row.id, { gradeOrRank: e.target.value })}
                                        className="bg-white border border-pink-200 rounded px-1.5 py-1 text-center text-xs text-slate-800 w-20 focus:outline-none focus:border-pink-500 shadow-sm"
                                        placeholder={currentMission.evaluationType === 'grade' ? 'HIGH/MID/LOW' : 'อันดับ 1'}
                                      />
                                    ) : (
                                      <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold ${
                                        row.gradeOrRank === 'HIGH' || row.gradeOrRank === 'อันดับ 1'
                                          ? 'bg-amber-100 text-amber-900 border border-amber-300 shadow-sm'
                                          : row.gradeOrRank === 'MIDDLE'
                                          ? 'bg-pink-100 text-pink-700 border border-pink-200'
                                          : row.gradeOrRank === 'LOW'
                                          ? 'bg-rose-100 text-rose-700 border border-rose-200'
                                          : 'bg-pink-50 text-slate-600 border border-pink-100'
                                      }`}>
                                        {row.gradeOrRank}
                                      </span>
                                    )}
                                  </td>
                                )}

                                {/* Action delete row in edit mode */}
                                {isEditMode && (
                                  <td className="py-3.5 px-3 text-center align-middle">
                                    <button
                                      onClick={() => onDeleteMissionRow(currentMission.id, table.id, row.id)}
                                      className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
                                      title="ลบแถวนี้"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </td>
                                )}
                              </tr>
                            );
                          });
                        });
                      })()
                    )}
                  </tbody>
                </table>
              </div>

            </section>
          );
        })}
      </div>

      {/* Add New Team Modal */}
      {newTeamModalTableId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white border border-pink-200 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-pink-600" />
              <span>เพิ่มทีมใหม่ในตาราง</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-semibold mb-1">ชื่อทีม (Team Name)</label>
                <input
                  type="text"
                  placeholder="เช่น Team Horizon Spark"
                  value={newTeamForm.team}
                  onChange={(e) => setNewTeamForm({ ...newTeamForm, team: e.target.value })}
                  className="w-full bg-pink-50/40 border border-pink-200 rounded-xl p-2.5 text-slate-800 focus:border-pink-500 focus:outline-none shadow-sm"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-semibold mb-1">เพลง (Song Title)</label>
                <input
                  type="text"
                  placeholder="เช่น Kick It"
                  value={newTeamForm.song}
                  onChange={(e) => setNewTeamForm({ ...newTeamForm, song: e.target.value })}
                  className="w-full bg-pink-50/40 border border-pink-200 rounded-xl p-2.5 text-slate-800 focus:border-pink-500 focus:outline-none shadow-sm"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-semibold mb-1">ศิลปินต้นฉบับ (Original Artist)</label>
                <input
                  type="text"
                  placeholder="เช่น NCT 127"
                  value={newTeamForm.originalArtist}
                  onChange={(e) => setNewTeamForm({ ...newTeamForm, originalArtist: e.target.value })}
                  className="w-full bg-pink-50/40 border border-pink-200 rounded-xl p-2.5 text-slate-800 focus:border-pink-500 focus:outline-none shadow-sm"
                />
              </div>
              <div>
                <label className="block text-slate-600 font-semibold mb-1">รายชื่อสมาชิกในทีม (คั่นด้วยเครื่องหมายจุลภาค , หรือบรรทัดใหม่)</label>
                <textarea
                  rows={3}
                  placeholder="เร็น (Ren), มินโฮ (Minho), วิน (Win)"
                  value={newTeamForm.memberNames}
                  onChange={(e) => setNewTeamForm({ ...newTeamForm, memberNames: e.target.value })}
                  className="w-full bg-pink-50/40 border border-pink-200 rounded-xl p-2.5 text-slate-800 focus:border-pink-500 focus:outline-none shadow-sm"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-3 border-t border-pink-100">
              <button
                onClick={() => setNewTeamModalTableId(null)}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800"
              >
                ยกเลิก
              </button>
              <button
                onClick={() => handleAddTeamSubmit(newTeamModalTableId)}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-pink-500 to-violet-600 hover:opacity-95 text-white shadow-md shadow-pink-500/20"
              >
                เพิ่มทีมและสมาชิกทั้งหมด
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
