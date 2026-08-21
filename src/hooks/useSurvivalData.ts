import { useState, useEffect, useRef, useCallback } from 'react';
import { doc, onSnapshot, setDoc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { SurvivalData, Contestant, DebutMemberProfile, DebutGroupInfo, ShowInfo, Mission, MissionRow, MissionSubTable } from '../types/survival';
import { defaultSurvivalData } from '../data/defaultData';
import { compressDataUrlString } from '../utils/imageOptimizer';

const FIRESTORE_BASE_PATH = 'survival_shows/boy_high_break_the_grade';
const LOCAL_STORAGE_KEY = 'kpop_survival_show_data_v3';

// Section sub-document IDs
const SECTION_SHOW_INFO = 'show_info';
const SECTION_DEBUT_GROUP = 'debut_group';
const SECTION_CONTESTANTS = 'contestants';
const SECTION_MISSIONS = 'missions';

export function useSurvivalData() {
  // Initialize state with default or local fallback
  const [data, setData] = useState<SurvivalData>(() => {
    try {
      const saved = 
        localStorage.getItem(LOCAL_STORAGE_KEY) || 
        localStorage.getItem('kpop_survival_show_data_v2') || 
        localStorage.getItem('kpop_survival_show_data_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.showInfo && (parsed.showInfo.showTitle === 'PROJECT: 7 HORIZON' || !parsed.showInfo.showTitle)) {
          parsed.showInfo.showTitle = 'BOY HIGH: Break the Grede';
        }
        return parsed;
      }
    } catch (e) {
      console.error('Failed to load initial cached data:', e);
    }
    return defaultSurvivalData;
  });

  const [isEditMode, setIsEditMode] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'home' | 'ranking' | 'mission' | 'debut'>('home');
  const [selectedMissionId, setSelectedMissionId] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [isFirebaseConnected, setIsFirebaseConnected] = useState<boolean>(false);

  // Ref to track local edits vs remote snapshots
  const lastLocalEditTimeRef = useRef<number>(0);
  const isSavingToFirestoreRef = useRef<boolean>(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  // Background sanitization for any legacy oversized base64 images
  useEffect(() => {
    let isMounted = true;
    const sanitizeLargeImages = async () => {
      let hasChanges = false;
      const updatedMembers = [...data.debutGroup.members];

      for (let i = 0; i < updatedMembers.length; i++) {
        const m = updatedMembers[i];
        if (m.photoUrl && m.photoUrl.startsWith('data:image') && m.photoUrl.length > 50000) {
          const compressed = await compressDataUrlString(m.photoUrl, 420, 420, 0.72);
          if (compressed !== m.photoUrl) {
            updatedMembers[i] = { ...m, photoUrl: compressed };
            hasChanges = true;
          }
        }
      }

      let updatedCover = data.debutGroup.coverUrl;
      if (updatedCover && updatedCover.startsWith('data:image') && updatedCover.length > 100000) {
        const compressed = await compressDataUrlString(updatedCover, 960, 540, 0.72);
        if (compressed !== updatedCover) {
          updatedCover = compressed;
          hasChanges = true;
        }
      }

      if (hasChanges && isMounted) {
        setData(prev => ({
          ...prev,
          debutGroup: {
            ...prev.debutGroup,
            coverUrl: updatedCover,
            members: updatedMembers
          }
        }));
      }
    };

    sanitizeLargeImages();
    return () => { isMounted = false; };
  }, []);

  // 1. Subscribe to modular Firestore Section documents (multi-doc architecture)
  useEffect(() => {
    const showInfoDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_SHOW_INFO);
    const debutGroupDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_DEBUT_GROUP);
    const contestantsDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_CONTESTANTS);
    const missionsDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_MISSIONS);

    // Track initialization
    let showInfoLoaded = false;
    let debutGroupLoaded = false;
    let contestantsLoaded = false;
    let missionsLoaded = false;

    const checkAndSeedDefaults = async () => {
      try {
        const sSnap = await getDoc(showInfoDocRef);
        if (!sSnap.exists()) {
          // Initialize sections
          await Promise.all([
            setDoc(showInfoDocRef, { ...defaultSurvivalData.showInfo, _updatedAt: Date.now() }),
            setDoc(debutGroupDocRef, { ...defaultSurvivalData.debutGroup, _updatedAt: Date.now() }),
            setDoc(contestantsDocRef, { list: defaultSurvivalData.contestants, _updatedAt: Date.now() }),
            setDoc(missionsDocRef, { list: defaultSurvivalData.missions, _updatedAt: Date.now() }),
          ]);
        }
      } catch (err) {
        console.warn('Firestore seeding check (offline/graceful):', err);
      }
    };

    checkAndSeedDefaults();

    // Listener 1: Show Info
    const unsubShowInfo = onSnapshot(showInfoDocRef, (snap) => {
      setIsFirebaseConnected(true);
      showInfoLoaded = true;
      if (snap.exists()) {
        const val = snap.data() as ShowInfo & { _updatedAt?: number };
        if (Date.now() - lastLocalEditTimeRef.current > 2000) {
          isSavingToFirestoreRef.current = true;
          setData(prev => ({ ...prev, showInfo: val }));
          setTimeout(() => { isSavingToFirestoreRef.current = false; }, 300);
        }
      }
    }, () => setIsFirebaseConnected(false));

    // Listener 2: Debut Group
    const unsubDebutGroup = onSnapshot(debutGroupDocRef, (snap) => {
      setIsFirebaseConnected(true);
      debutGroupLoaded = true;
      if (snap.exists()) {
        const val = snap.data() as DebutGroupInfo & { _updatedAt?: number };
        if (Date.now() - lastLocalEditTimeRef.current > 2000) {
          isSavingToFirestoreRef.current = true;
          setData(prev => ({ ...prev, debutGroup: val }));
          setTimeout(() => { isSavingToFirestoreRef.current = false; }, 300);
        }
      }
    }, () => setIsFirebaseConnected(false));

    // Listener 3: Contestants
    const unsubContestants = onSnapshot(contestantsDocRef, (snap) => {
      setIsFirebaseConnected(true);
      contestantsLoaded = true;
      if (snap.exists()) {
        const val = snap.data() as { list: Contestant[]; _updatedAt?: number };
        if (val.list && Date.now() - lastLocalEditTimeRef.current > 2000) {
          isSavingToFirestoreRef.current = true;
          setData(prev => ({ ...prev, contestants: val.list }));
          setTimeout(() => { isSavingToFirestoreRef.current = false; }, 300);
        }
      }
    }, () => setIsFirebaseConnected(false));

    // Listener 4: Missions
    const unsubMissions = onSnapshot(missionsDocRef, (snap) => {
      setIsFirebaseConnected(true);
      missionsLoaded = true;
      if (snap.exists()) {
        const val = snap.data() as { list: Mission[]; _updatedAt?: number };
        if (val.list && Date.now() - lastLocalEditTimeRef.current > 2000) {
          isSavingToFirestoreRef.current = true;
          setData(prev => ({ ...prev, missions: val.list }));
          setTimeout(() => { isSavingToFirestoreRef.current = false; }, 300);
        }
      }
    }, () => setIsFirebaseConnected(false));

    return () => {
      unsubShowInfo();
      unsubDebutGroup();
      unsubContestants();
      unsubMissions();
    };
  }, []);

  // 2. Persist local state changes to Firestore (modular multi-document save) and localStorage
  useEffect(() => {
    // Save to local storage cache immediately
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
    } catch (e) {
      console.warn('LocalStorage save failed:', e);
    }

    if (isSavingToFirestoreRef.current) return;

    lastLocalEditTimeRef.current = Date.now();
    setIsSyncing(true);

    const timeoutId = setTimeout(async () => {
      try {
        const now = Date.now();
        const showInfoDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_SHOW_INFO);
        const debutGroupDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_DEBUT_GROUP);
        const contestantsDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_CONTESTANTS);
        const missionsDocRef = doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_MISSIONS);

        await Promise.allSettled([
          setDoc(showInfoDocRef, { ...data.showInfo, _updatedAt: now }),
          setDoc(debutGroupDocRef, { ...data.debutGroup, _updatedAt: now }),
          setDoc(contestantsDocRef, { list: data.contestants, _updatedAt: now }),
          setDoc(missionsDocRef, { list: data.missions, _updatedAt: now }),
        ]);

        setIsSyncing(false);
      } catch (error) {
        console.error('Error saving modular sections to Firestore:', error);
        setIsSyncing(false);
      }
    }, 450);

    return () => clearTimeout(timeoutId);
  }, [data]);

  // Reset to default
  const resetToDefault = async () => {
    if (window.confirm('คุณต้องการรีเซ็ตข้อมูลทั้งหมดกลับเป็นค่าเริ่มต้นใช่หรือไม่? (ข้อมูลบน Firebase จะถูกรีเซ็ตด้วย)')) {
      lastLocalEditTimeRef.current = Date.now();
      setData(defaultSurvivalData);
      try {
        const now = Date.now();
        await Promise.all([
          setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_SHOW_INFO), { ...defaultSurvivalData.showInfo, _updatedAt: now }),
          setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_DEBUT_GROUP), { ...defaultSurvivalData.debutGroup, _updatedAt: now }),
          setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_CONTESTANTS), { list: defaultSurvivalData.contestants, _updatedAt: now }),
          setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_MISSIONS), { list: defaultSurvivalData.missions, _updatedAt: now }),
        ]);
        showToast('รีเซ็ตข้อมูลบน Firebase เรียบร้อยแล้ว');
      } catch (err) {
        showToast('รีเซ็ตข้อมูลภายในแอปเรียบร้อยแล้ว');
      }
    }
  };

  // Export JSON
  const exportToJson = () => {
    const jsonStr = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `boy-high-break-the-grade-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('ดาวน์โหลดไฟล์ข้อมูลสำรอง JSON สำเร็จ');
  };

  // Import JSON
  const importFromJson = async (file: File) => {
    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const parsed = JSON.parse(e.target?.result as string);
        if (parsed.showInfo && parsed.contestants && parsed.debutGroup && parsed.missions) {
          lastLocalEditTimeRef.current = Date.now();
          setData(parsed);
          try {
            const now = Date.now();
            await Promise.all([
              setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_SHOW_INFO), { ...parsed.showInfo, _updatedAt: now }),
              setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_DEBUT_GROUP), { ...parsed.debutGroup, _updatedAt: now }),
              setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_CONTESTANTS), { list: parsed.contestants, _updatedAt: now }),
              setDoc(doc(db, `${FIRESTORE_BASE_PATH}/sections`, SECTION_MISSIONS), { list: parsed.missions, _updatedAt: now }),
            ]);
          } catch (err) {
            console.error('Failed to sync imported JSON to Firestore:', err);
          }
          showToast('นำเข้าข้อมูลและอัปเดตลง Firebase สำเร็จแล้ว');
        } else {
          alert('โครงสร้างไฟล์ JSON ไม่ถูกต้องสำหรับข้อมูลรายการเซอร์ไววัล');
        }
      } catch (err) {
        alert('ไม่สามารถอ่านไฟล์ JSON ได้ กรุณาตรวจสอบความถูกต้องของไฟล์');
      }
    };
    reader.readAsText(file);
  };

  // Update Show Info
  const updateShowInfo = (updated: Partial<ShowInfo>) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      showInfo: {
        ...prev.showInfo,
        ...updated,
      },
    }));
    showToast('บันทึกข้อมูลรายการเรียบร้อย (Sync Firebase)');
  };

  // Update Contestant
  const updateContestant = (contestantId: string, updated: Partial<Contestant>) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      contestants: prev.contestants.map((c) =>
        c.id === contestantId ? { ...c, ...updated } : c
      ),
    }));
    showToast('อัปเดตข้อมูลผู้เข้าแข่งขันแล้ว');
  };

  // Add Contestant
  const addContestant = (newContestant: Omit<Contestant, 'id'>) => {
    lastLocalEditTimeRef.current = Date.now();
    const id = `c-${Date.now()}`;
    const contestant: Contestant = { ...newContestant, id };
    setData((prev) => ({
      ...prev,
      contestants: [...prev.contestants, contestant],
    }));
    showToast('เพิ่มผู้เข้าแข่งขันเรียบร้อย');
  };

  // Delete Contestant
  const deleteContestant = (contestantId: string) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      contestants: prev.contestants.filter((c) => c.id !== contestantId),
    }));
    showToast('ลบผู้เข้าแข่งขันแล้ว');
  };

  // Update Debut Group
  const updateDebutGroup = (updated: Partial<DebutGroupInfo>) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      debutGroup: {
        ...prev.debutGroup,
        ...updated,
      },
    }));
    showToast('อัปเดตข้อมูลวงเดบิวต์แล้ว');
  };

  // Update Debut Member
  const updateDebutMember = (memberId: string, updated: Partial<DebutMemberProfile>) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      debutGroup: {
        ...prev.debutGroup,
        members: prev.debutGroup.members.map((m) =>
          m.id === memberId ? { ...m, ...updated } : m
        ),
      },
    }));
    showToast('อัปเดตข้อมูลสมาชิกเดบิวต์แล้ว (Cloud Synced)');
  };

  // Update Mission details
  const updateMission = (missionId: number, updated: Partial<Mission>) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      missions: prev.missions.map((m) =>
        m.id === missionId ? { ...m, ...updated } : m
      ),
    }));
    showToast('อัปเดตข้อมูลมิชชันแล้ว');
  };

  // Add Mission Table
  const addMissionSubTable = (missionId: number, tableName: string) => {
    lastLocalEditTimeRef.current = Date.now();
    const newTable: MissionSubTable = {
      id: `table-${Date.now()}`,
      tableName: tableName || 'ตารางภารกิจใหม่',
      rows: []
    };
    setData((prev) => ({
      ...prev,
      missions: prev.missions.map((m) =>
        m.id === missionId ? { ...m, tables: [...m.tables, newTable] } : m
      ),
    }));
    showToast('เพิ่มตารางในมิชชันเรียบร้อย');
  };

  // Update Mission Row
  const updateMissionRow = (missionId: number, tableId: string, rowId: string, updated: Partial<MissionRow>) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      missions: prev.missions.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          tables: m.tables.map((t) => {
            if (t.id !== tableId) return t;
            return {
              ...t,
              rows: t.rows.map((r) => (r.id === rowId ? { ...r, ...updated } : r)),
            };
          }),
        };
      }),
    }));
  };

  // Add Mission Row
  const addMissionRow = (missionId: number, tableId: string, initialRow?: Partial<MissionRow>) => {
    lastLocalEditTimeRef.current = Date.now();
    const newRow: MissionRow = {
      id: `row-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      team: initialRow?.team || 'Team New',
      song: initialRow?.song || 'Song Name',
      originalArtist: initialRow?.originalArtist || 'Artist',
      contestantName: initialRow?.contestantName || 'ชื่อผู้เข้าแข่งขัน',
      individualScore: initialRow?.individualScore ?? (missionId === 5 ? '-' : 0),
      bonusScore: initialRow?.bonusScore ?? (missionId === 5 ? '0 คะแนนทั้งทีม' : 0),
      totalScore: initialRow?.totalScore ?? 0,
      matchResult: initialRow?.matchResult || (missionId <= 4 ? 'ชนะ' : 'ผ่าน'),
      gradeOrRank: initialRow?.gradeOrRank || (missionId <= 4 ? 'HIGH' : '1')
    };

    setData((prev) => ({
      ...prev,
      missions: prev.missions.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          tables: m.tables.map((t) => {
            if (t.id !== tableId) return t;
            return {
              ...t,
              rows: [...t.rows, newRow],
            };
          }),
        };
      }),
    }));
    showToast('เพิ่มแถวข้อมูลเรียบร้อย');
  };

  // Delete Mission Row
  const deleteMissionRow = (missionId: number, tableId: string, rowId: string) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      missions: prev.missions.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          tables: m.tables.map((t) => {
            if (t.id !== tableId) return t;
            return {
              ...t,
              rows: t.rows.filter((r) => r.id !== rowId),
            };
          }),
        };
      }),
    }));
    showToast('ลบแถวข้อมูลแล้ว');
  };

  // Update table name
  const updateMissionTableName = (missionId: number, tableId: string, newName: string) => {
    lastLocalEditTimeRef.current = Date.now();
    setData((prev) => ({
      ...prev,
      missions: prev.missions.map((m) => {
        if (m.id !== missionId) return m;
        return {
          ...m,
          tables: m.tables.map((t) => (t.id === tableId ? { ...t, tableName: newName } : t)),
        };
      }),
    }));
  };

  return {
    data,
    setData,
    isEditMode,
    setIsEditMode,
    activeTab,
    setActiveTab,
    selectedMissionId,
    setSelectedMissionId,
    toastMessage,
    showToast,
    isSyncing,
    isFirebaseConnected,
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
  };
}
