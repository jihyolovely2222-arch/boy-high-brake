export type GradeType = 'HIGH' | 'MIDDLE' | 'LOW';

export type ContestantStatus = 'active' | 'graduated' | 'debuted';

export interface Contestant {
  id: string;
  number: number; // 1 to 22
  name: string; // ชื่อในวงการ / ชื่อที่ใช้ในรายการ
  realName: string; // ชื่อจริง
  age: number; // อายุ
  nationality: string; // สัญชาติ
  initialRank: number; // อันดับแรกเข้า
  photoUrl: string; // รูปโปรไฟล์ (สำหรับใช้ในอันดับ/พีระมิด/โมดอล)
  status: ContestantStatus; // active = อยู่ในการแข่งขัน, graduated = จบการศึกษา, debuted = ได้เดบิวต์
  ranks: (number | null)[]; // อันดับตั้งแต่ Ep.1 - Ep.7 (ความยาว 7 ตัว)
  finalRank?: number | null;
  notes?: string;
}

export interface DebutMemberProfile {
  id: string;
  rank: number; // 1 - 7
  stageName: string; // ชื่อ
  realName: string; // ชื่อจริง
  position: string; // ตำแหน่ง (เช่น Center, Leader, Main Vocal)
  age: number; // อายุ
  birthDate: string; // วันเกิด
  height: string; // ส่วนสูง (เช่น 181 cm)
  mbti: string; // MBTI
  photoUrl: string; // รูปภาพ
  nationality: string;
  representativeColor?: string;
  motto?: string;
}

export interface DebutGroupInfo {
  groupName: string;
  groupConcept: string;
  debutDate: string;
  agency: string;
  fandomName: string;
  greeting: string;
  logoUrl?: string;
  coverUrl?: string;
  members: DebutMemberProfile[];
}

export interface ShowInfo {
  showTitle: string;
  showSubtitle: string;
  coverImage: string;
  broadcastPeriod: string;
  network: string;
  totalContestants: number;
  debutSpots: number;
  conceptTitle: string;
  conceptDescription: string;
  rulesDescription: string;
  gradingCriteria: {
    grade: GradeType;
    title: string;
    description: string;
    color: string;
    benefits: string;
  }[];
}

export interface MissionRow {
  id: string;
  team: string; // ทีม
  song: string; // เพลง
  originalArtist: string; // ศิลปินต้นฉบับ
  contestantName: string; // ชื่อผู้เข้าแข่งขัน
  individualScore: string | number; // คะแนนรายบุคคล
  bonusScore: string | number; // คะแนนโบนัส (หรือ "ทั้งทีม" ใน Black Mission)
  totalScore: string | number; // คะแนนรวม
  matchResult: string; // ผลการแข่งขัน (เช่น ชนะ, แพ้, ผ่าน, จบการศึกษา)
  gradeOrRank: string; // เกรด (HIGH/MIDDLE/LOW สำหรับ Mission 1-4) หรือ อันดับ (1-22 สำหรับ Mission 5-7)
}

export interface MissionSubTable {
  id: string;
  tableName: string; // เช่น Summer Boy Mission, Hip-Hop Mission, Color Mission, Black Mission
  isSpecialBlackMission?: boolean; // Mission 5 Black mission flag
  rows: MissionRow[];
}

export interface Mission {
  id: number; // 1 to 7
  code: string;
  title: string; // ชื่อภาษาอังกฤษ/หลัก
  thaiTitle: string; // ชื่อภาษาไทย/คำอธิบาย
  evaluationType: 'grade' | 'rank'; // M1-4 is grade, M5-7 is rank
  description: string;
  tables: MissionSubTable[];
}

export interface SurvivalData {
  showInfo: ShowInfo;
  contestants: Contestant[];
  debutGroup: DebutGroupInfo;
  missions: Mission[];
}
