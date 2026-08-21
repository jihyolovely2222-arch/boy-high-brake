import { SurvivalData } from '../types/survival';

export const defaultSurvivalData: SurvivalData = {
  showInfo: {
    showTitle: "BOY HIGH: Break the Grede",
    showSubtitle: "K-POP Global Boy Group Survival Reality Show",
    coverImage: "",
    broadcastPeriod: "Ep.1 - Ep.7 (จบซีซั่น)",
    network: "GLOBAL K-STAGE & M-STREAM",
    totalContestants: 22,
    debutSpots: 7,
    conceptTitle: "NEW ERA, NEW STARS: เส้นทางสู่การเดบิวต์ 7 คนสุดท้าย",
    conceptDescription: "การแข่งขันเซอร์ไววัลสุดเข้มข้นของผู้เข้าแข่งขันมากความสามารถทั้ง 22 คนจากทั่วโลก เพื่อเฟ้นหา 7 สมาชิกบอยกรุ๊ประดับโกลบอล ผู้ชมทั่วโลกและโปรดิวเซอร์ระดับตำนานร่วมกันตัดสินผ่าน 7 ภารกิจหลัก ทั้งการทดสอบศักยภาพ (Tryout), การประชันแบบเดธแมตช์, ภารกิจออลราวน์เดอร์, และการประเมินรอบไฟนอล",
    rulesDescription: "การแข่งขันแบ่งออกเป็น 7 สเตจ (Mission 1-7) โดยใน Mission 1-4 จะประเมินผลด้วยระบบเกรด (HIGH / MIDDLE / LOW) และตั้งแต่ Mission 5-7 เป็นต้นไป จะเข้าสู่ระบบจัดอันดับโกลบอล (Rank 1-22) ผู้ที่ไม่ผ่านเกณฑ์ในแต่ละรอบจะได้รับการประกาศ 'จบการศึกษา' จากรายการ จนกระทั่งเหลือ 7 อันดับแรกที่จะได้เดบิวต์อย่างเป็นทางการ",
    gradingCriteria: [
      {
        grade: 'HIGH',
        title: 'เกรด HIGH (ระดับยอดเยี่ยม)',
        description: 'ผู้เข้าแข่งขันที่มีทักษะการร้อง การเต้น และคาริสม่าบนเวทีระดับแนวหน้า มีสิทธิ์เลือกเพลงและตำแหน่งในภารกิจถัดไปก่อน',
        color: 'from-amber-400 to-yellow-500 text-amber-950 border-amber-300',
        benefits: 'สิทธิพิเศษเลือกเพลงก่อน + โบนัสแอร์ไทม์ + พื้นที่เซ็นเตอร์'
      },
      {
        grade: 'MIDDLE',
        title: 'เกรด MIDDLE (ระดับมาตรฐาน)',
        description: 'ผู้เข้าแข่งขันที่มีทักษะมั่นคง พร้อมพัฒนาและแข่งขันต่อ สามารถท้าชิงขึ้นสู่เกรด HIGH ได้ในทุกมิชชัน',
        color: 'from-cyan-400 to-blue-500 text-cyan-950 border-cyan-300',
        benefits: 'มีสิทธิ์ถูกเลือกเข้าทีมหลัก + โอกาสเลื่อนขั้นสู่เกรด HIGH'
      },
      {
        grade: 'LOW',
        title: 'เกรด LOW (ระดับต้องพัฒนาเร่งด่วน)',
        description: 'ผู้เข้าแข่งขันที่ยังต้องปรับปรุงทักษะพื้นฐานและต้องผ่านการประเมินพิเศษ เสี่ยงต่อการถูกประกาศจบการศึกษา',
        color: 'from-rose-400 to-pink-500 text-rose-950 border-rose-300',
        benefits: 'เข้าคอร์สเทรนนิ่งเข้มข้น + หากไม่ผ่านจะถูกคัดออก/จบการศึกษา'
      }
    ]
  },
  contestants: [
    {
      id: 'c-01',
      number: 1,
      name: 'เร็น (Ren)',
      realName: 'คัง ฮยอนอู (Kang Hyun-woo)',
      age: 20,
      nationality: 'เกาหลีใต้',
      initialRank: 2,
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [2, 1, 1, 2, 1, 1, 1],
      finalRank: 1,
      notes: 'All-Rounder Center ตัวเต็งอันดับ 1 ตลอดรายการ'
    },
    {
      id: 'c-02',
      number: 2,
      name: 'มินโฮ (Minho)',
      realName: 'อี มินโฮ (Lee Min-ho)',
      age: 21,
      nationality: 'เกาหลีใต้',
      initialRank: 1,
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [1, 2, 2, 1, 2, 2, 2],
      finalRank: 2,
      notes: 'Main Vocal เสียงทรงพลังและลีดเดอร์ชิปโดดเด่น'
    },
    {
      id: 'c-03',
      number: 3,
      name: 'ริว (Ryu)',
      realName: 'ทากาฮาชิ ริวเซย์ (Takahashi Ryusei)',
      age: 19,
      nationality: 'ญี่ปุ่น',
      initialRank: 4,
      photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [4, 3, 3, 3, 3, 3, 3],
      finalRank: 3,
      notes: 'Main Dancer เท้าไฟ สเต็ปเต้นระดับมืออาชีพ'
    },
    {
      id: 'c-04',
      number: 4,
      name: 'วิน (Win)',
      realName: 'กวินทร์ พิชญเดชา (Kawin Pitchayadecha)',
      age: 20,
      nationality: 'ไทย',
      initialRank: 7,
      photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [7, 6, 5, 4, 4, 4, 4],
      finalRank: 4,
      notes: 'Lead Vocal & Visual เจ้าเสน่ห์จากประเทศไทย'
    },
    {
      id: 'c-05',
      number: 5,
      name: 'เจย์เดน (Jayden)',
      realName: 'เจย์เดน หลิว (Jayden Liu)',
      age: 21,
      nationality: 'แคนาดา',
      initialRank: 3,
      photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [3, 4, 4, 5, 5, 5, 5],
      finalRank: 5,
      notes: 'Main Rapper ลื่นไหล ไรห์มทรงพลังและโปรดิวซ์เพลงได้'
    },
    {
      id: 'c-06',
      number: 6,
      name: 'ชิออน (Shion)',
      realName: 'วาตานาเบะ ชิออน (Watanabe Shion)',
      age: 18,
      nationality: 'ญี่ปุ่น',
      initialRank: 6,
      photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [6, 7, 6, 6, 7, 6, 6],
      finalRank: 6,
      notes: 'Lead Dancer & Sub Vocal ไหวพริบยอดเยี่ยม'
    },
    {
      id: 'c-07',
      number: 7,
      name: 'ฮานึล (Haneul)',
      realName: 'พัค ฮานึล (Park Ha-neul)',
      age: 17,
      nationality: 'เกาหลีใต้',
      initialRank: 9,
      photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
      status: 'debuted',
      ranks: [9, 8, 7, 7, 6, 7, 7],
      finalRank: 7,
      notes: 'มักเน่เจ้าพลัง รอยยิ้มกระชากใจแฟนคลับ'
    },
    {
      id: 'c-08',
      number: 8,
      name: 'ลีโอ (Leo)',
      realName: 'ลีโอ หวัง (Leo Wang)',
      age: 22,
      nationality: 'จีน',
      initialRank: 5,
      photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [5, 5, 8, 8, 8, 8, 8],
      finalRank: 8,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-09',
      number: 9,
      name: 'กาย (Guy)',
      realName: 'ภัทรดนัย สิริวัฒนกุล (Phattharadanai Siriwattanakul)',
      age: 20,
      nationality: 'ไทย',
      initialRank: 8,
      photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [8, 9, 9, 9, 9, 9, 9],
      finalRank: 9,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-10',
      number: 10,
      name: 'โดฮยอน (Dohyun)',
      realName: 'ชเว โดฮยอน (Choi Do-hyun)',
      age: 21,
      nationality: 'เกาหลีใต้',
      initialRank: 10,
      photoUrl: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [10, 10, 10, 10, 10, 10, 10],
      finalRank: 10,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-11',
      number: 11,
      name: 'อเล็กซ์ (Alex)',
      realName: 'อเล็กซานเดอร์ โช (Alexander Cho)',
      age: 19,
      nationality: 'สหรัฐอเมริกา',
      initialRank: 12,
      photoUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [12, 11, 11, 11, 11, 11, 11],
      finalRank: 11,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-12',
      number: 12,
      name: 'ฮารุ (Haru)',
      realName: 'ซาซากิ ฮารุโตะ (Sasaki Haruto)',
      age: 18,
      nationality: 'ญี่ปุ่น',
      initialRank: 11,
      photoUrl: 'https://images.unsplash.com/photo-1480429370139-e0132c086e2a?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [11, 12, 12, 12, 12, 12, 12],
      finalRank: 12,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-13',
      number: 13,
      name: 'จินซอง (Jinsung)',
      realName: 'ยุน จินซอง (Yoon Jin-sung)',
      age: 22,
      nationality: 'เกาหลีใต้',
      initialRank: 13,
      photoUrl: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [13, 13, 13, 13, 13, 13, 13],
      finalRank: 13,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-14',
      number: 14,
      name: 'ไค (Kai)',
      realName: 'จาง ซินไค (Zhang Xinkai)',
      age: 19,
      nationality: 'จีน',
      initialRank: 16,
      photoUrl: 'https://images.unsplash.com/photo-1528892952291-009c663ce843?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [16, 15, 14, 14, 14, 14, 14],
      finalRank: 14,
      notes: 'จบการศึกษาในรอบ Final Debut'
    },
    {
      id: 'c-15',
      number: 15,
      name: 'ซอนอู (Sunwoo)',
      realName: 'ฮัน ซอนอู (Han Sun-woo)',
      age: 19,
      nationality: 'เกาหลีใต้',
      initialRank: 14,
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [14, 14, 15, 15, 15, 15, null],
      finalRank: 15,
      notes: 'จบการศึกษาในรอบ Mission 6'
    },
    {
      id: 'c-16',
      number: 16,
      name: 'คิม (Kim)',
      realName: 'คิม จูวอน (Kim Ju-won)',
      age: 20,
      nationality: 'เกาหลีใต้',
      initialRank: 15,
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [15, 16, 16, 16, 16, 16, null],
      finalRank: 16,
      notes: 'จบการศึกษาในรอบ Mission 6'
    },
    {
      id: 'c-17',
      number: 17,
      name: 'ยูมะ (Yuma)',
      realName: 'มัตสึดะ ยูมะ (Matsuda Yuma)',
      age: 18,
      nationality: 'ญี่ปุ่น',
      initialRank: 17,
      photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [17, 17, 17, 17, 17, null, null],
      finalRank: 17,
      notes: 'จบการศึกษาในรอบ Mission 5'
    },
    {
      id: 'c-18',
      number: 18,
      name: 'โอ๊ต (Oat)',
      realName: 'นรภัทร ชาญเจริญ (Noraphat Charnjaroen)',
      age: 21,
      nationality: 'ไทย',
      initialRank: 19,
      photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [19, 18, 18, 18, 18, null, null],
      finalRank: 18,
      notes: 'จบการศึกษาในรอบ Mission 5'
    },
    {
      id: 'c-19',
      number: 19,
      name: 'ลูคัส (Lucas)',
      realName: 'ลูคัส เฉิน (Lucas Chen)',
      age: 20,
      nationality: 'ออสเตรเลีย',
      initialRank: 18,
      photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [18, 19, 19, 19, null, null, null],
      finalRank: 19,
      notes: 'จบการศึกษาในรอบ Mission 4'
    },
    {
      id: 'c-20',
      number: 20,
      name: 'มินแจ (Minjae)',
      realName: 'คิม มินแจ (Kim Min-jae)',
      age: 22,
      nationality: 'เกาหลีใต้',
      initialRank: 20,
      photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [20, 20, 20, 20, null, null, null],
      finalRank: 20,
      notes: 'จบการศึกษาในรอบ Mission 4'
    },
    {
      id: 'c-21',
      number: 21,
      name: 'เร็นจิ (Renji)',
      realName: 'โอกาวะ เร็นจิ (Ogawa Renji)',
      age: 19,
      nationality: 'ญี่ปุ่น',
      initialRank: 21,
      photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [21, 21, 21, null, null, null, null],
      finalRank: 21,
      notes: 'จบการศึกษาในรอบ Mission 3'
    },
    {
      id: 'c-22',
      number: 22,
      name: 'แทน (Tan)',
      realName: 'แทนคุณ อภิรมย์รักษ์ (Thankhun Apiromrak)',
      age: 23,
      nationality: 'ไทย',
      initialRank: 22,
      photoUrl: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=600&auto=format&fit=crop',
      status: 'graduated',
      ranks: [22, 22, 22, null, null, null, null],
      finalRank: 22,
      notes: 'จบการศึกษาในรอบ Mission 3'
    }
  ],
  debutGroup: {
    groupName: "HORIZON:7 (ฮอไรซัน เซเว่น)",
    groupConcept: "NEO-FUTURISTIC PASSION & YOUTH GLOW",
    debutDate: "24 พฤศจิกายน 2026",
    agency: "HORIZON ENTERTAINMENT & BEAT GLOBAL",
    fandomName: "AURORA (ออโรร่า)",
    greeting: "Beyond the Limit! สวัสดีครับ พวกเรา HORIZON:7 ครับ!",
    logoUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=400&auto=format&fit=crop",
    coverUrl: "",
    members: [
      {
        id: 'c-01',
        rank: 1,
        stageName: 'เร็น (Ren)',
        realName: 'คัง ฮยอนอู (Kang Hyun-woo)',
        position: 'Center / Lead Vocal / All-Rounder',
        age: 20,
        birthDate: '14 พฤษภาคม 2006',
        height: '182 cm',
        mbti: 'ENFJ',
        photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop',
        nationality: 'เกาหลีใต้',
        representativeColor: '#F59E0B',
        motto: 'ส่องประกายด้วยความพยายามที่ไม่เคยหยุดนิ่ง'
      },
      {
        id: 'c-02',
        rank: 2,
        stageName: 'มินโฮ (Minho)',
        realName: 'อี มินโฮ (Lee Min-ho)',
        position: 'Leader / Main Vocalist',
        age: 21,
        birthDate: '25 ตุลาคม 2005',
        height: '180 cm',
        mbti: 'ENTJ',
        photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop',
        nationality: 'เกาหลีใต้',
        representativeColor: '#06B6D4',
        motto: 'เสียงร้องคือหัวใจที่จะพาทุกคนก้าวไปด้วยกัน'
      },
      {
        id: 'c-03',
        rank: 3,
        stageName: 'ริว (Ryu)',
        realName: 'ทากาฮาชิ ริวเซย์ (Takahashi Ryusei)',
        position: 'Main Dancer / Sub Rapper',
        age: 19,
        birthDate: '3 มีนาคม 2007',
        height: '179 cm',
        mbti: 'ISTP',
        photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop',
        nationality: 'ญี่ปุ่น',
        representativeColor: '#EC4899',
        motto: 'จังหวะและสเต็ปบนเวทีคือตัวตนที่แท้จริงของผม'
      },
      {
        id: 'c-04',
        rank: 4,
        stageName: 'วิน (Win)',
        realName: 'กวินทร์ พิชญเดชา (Kawin Pitchayadecha)',
        position: 'Lead Vocalist / Visual',
        age: 20,
        birthDate: '12 สิงหาคม 2006',
        height: '183 cm',
        mbti: 'ISFP',
        photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop',
        nationality: 'ไทย',
        representativeColor: '#8B5CF6',
        motto: 'รอยยิ้มและความจริงใจคือสะพานเชื่อมสู่ผู้ฟังทุกคน'
      },
      {
        id: 'c-05',
        rank: 5,
        stageName: 'เจย์เดน (Jayden)',
        realName: 'เจย์เดน หลิว (Jayden Liu)',
        position: 'Main Rapper / Producer',
        age: 21,
        birthDate: '19 มกราคม 2005',
        height: '185 cm',
        mbti: 'INTP',
        photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop',
        nationality: 'แคนาดา',
        representativeColor: '#10B981',
        motto: 'สร้างบทเพลงที่เป็นตัวแทนความฝันของคนรุ่นใหม่'
      },
      {
        id: 'c-06',
        rank: 6,
        stageName: 'ชิออน (Shion)',
        realName: 'วาตานาเบะ ชิออน (Watanabe Shion)',
        position: 'Lead Dancer / Sub Vocalist',
        age: 18,
        birthDate: '7 กรกฎาคม 2008',
        height: '177 cm',
        mbti: 'ESFP',
        photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop',
        nationality: 'ญี่ปุ่น',
        representativeColor: '#3B82F6',
        motto: 'มอบพลังบวกและความสดใสให้ทุกคนในทุกโชว์'
      },
      {
        id: 'c-07',
        rank: 7,
        stageName: 'ฮานึล (Haneul)',
        realName: 'พัค ฮานึล (Park Ha-neul)',
        position: 'Maknae / Sub Vocalist / Energy Maker',
        age: 17,
        birthDate: '9 กันยายน 2009',
        height: '178 cm',
        mbti: 'ENFP',
        photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop',
        nationality: 'เกาหลีใต้',
        representativeColor: '#F43F5E',
        motto: 'เติบโตขึ้นในทุกวันเพื่อเป็นน้องเล็กที่ทุกคนภาคภูมิใจ'
      }
    ]
  },
  missions: [
    {
      id: 1,
      code: "mission-1",
      title: "Tryout Mission",
      thaiTitle: "มิชชัน 1: ประเมินเกรดแรกเข้าและศักยภาพเดี่ยว/กลุ่ม",
      evaluationType: 'grade',
      description: "ผู้เข้าแข่งขันทั้ง 22 คนต้องแสดงศักยภาพทักษะการร้อง การเต้น และการแร็ปต่อหน้าคณะกรรมการ เพื่อจัดกลุ่มเกรดแรกเข้า (HIGH / MIDDLE / LOW)",
      tables: [
        {
          id: "m1-main",
          tableName: "Tryout Evaluation Stage",
          rows: [
            { id: "m1-r1", team: "Team Alpha", song: "Kick It", originalArtist: "NCT 127", contestantName: "เร็น (Ren)", individualScore: 98, bonusScore: 10, totalScore: 108, matchResult: "ผ่าน (ยอดเยี่ยม)", gradeOrRank: "HIGH" },
            { id: "m1-r2", team: "Team Alpha", song: "Kick It", originalArtist: "NCT 127", contestantName: "ริว (Ryu)", individualScore: 96, bonusScore: 10, totalScore: 106, matchResult: "ผ่าน (ยอดเยี่ยม)", gradeOrRank: "HIGH" },
            { id: "m1-r3", team: "Team Alpha", song: "Kick It", originalArtist: "NCT 127", contestantName: "เจย์เดน (Jayden)", individualScore: 95, bonusScore: 10, totalScore: 105, matchResult: "ผ่าน (ยอดเยี่ยม)", gradeOrRank: "HIGH" },
            { id: "m1-r4", team: "Team Beta", song: "Maniac", originalArtist: "Stray Kids", contestantName: "มินโฮ (Minho)", individualScore: 97, bonusScore: 5, totalScore: 102, matchResult: "ผ่าน (ยอดเยี่ยม)", gradeOrRank: "HIGH" },
            { id: "m1-r5", team: "Team Beta", song: "Maniac", originalArtist: "Stray Kids", contestantName: "วิน (Win)", individualScore: 88, bonusScore: 5, totalScore: 93, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m1-r6", team: "Team Beta", song: "Maniac", originalArtist: "Stray Kids", contestantName: "ชิออน (Shion)", individualScore: 86, bonusScore: 5, totalScore: 91, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m1-r7", team: "Team Gamma", song: "Crown", originalArtist: "TXT", contestantName: "ฮานึล (Haneul)", individualScore: 84, bonusScore: 0, totalScore: 84, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m1-r8", team: "Team Gamma", song: "Crown", originalArtist: "TXT", contestantName: "ลีโอ (Leo)", individualScore: 92, bonusScore: 0, totalScore: 92, matchResult: "ผ่าน (ยอดเยี่ยม)", gradeOrRank: "HIGH" },
            { id: "m1-r9", team: "Team Delta", song: "Love Scenario", originalArtist: "iKON", contestantName: "กาย (Guy)", individualScore: 85, bonusScore: 0, totalScore: 85, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m1-r10", team: "Team Delta", song: "Love Scenario", originalArtist: "iKON", contestantName: "ไค (Kai)", individualScore: 72, bonusScore: 0, totalScore: 72, matchResult: "ต้องปรับปรุง", gradeOrRank: "LOW" },
            { id: "m1-r11", team: "Team Delta", song: "Love Scenario", originalArtist: "iKON", contestantName: "โอ๊ต (Oat)", individualScore: 70, bonusScore: 0, totalScore: 70, matchResult: "ต้องปรับปรุง", gradeOrRank: "LOW" }
          ]
        }
      ]
    },
    {
      id: 2,
      code: "mission-2",
      title: "Death Match Mission",
      thaiTitle: "มิชชัน 2: ศึกประชันแบบ 1-on-1 และ Team Battle",
      evaluationType: 'grade',
      description: "การแข่งขันประชันระหว่าง 2 ทีมในบทเพลงเดียวกัน ทีมที่ชนะจะได้รับคะแนนโบนัสยกทีม และผู้ที่ทำผลงานเด่นจะได้เลื่อนเกรดทันที",
      tables: [
        {
          id: "m2-main",
          tableName: "Death Match Battle Stage",
          rows: [
            { id: "m2-r1", team: "Team Supernova (1)", song: "Super", originalArtist: "SEVENTEEN", contestantName: "เร็น (Ren)", individualScore: 285, bonusScore: 50, totalScore: 335, matchResult: "ชนะ", gradeOrRank: "HIGH" },
            { id: "m2-r2", team: "Team Supernova (1)", song: "Super", originalArtist: "SEVENTEEN", contestantName: "มินโฮ (Minho)", individualScore: 290, bonusScore: 50, totalScore: 340, matchResult: "ชนะ", gradeOrRank: "HIGH" },
            { id: "m2-r3", team: "Team Supernova (1)", song: "Super", originalArtist: "SEVENTEEN", contestantName: "วิน (Win)", individualScore: 270, bonusScore: 50, totalScore: 320, matchResult: "ชนะ (เลื่อนเกรด)", gradeOrRank: "HIGH" },
            { id: "m2-r4", team: "Team Supernova (2)", song: "Super", originalArtist: "SEVENTEEN", contestantName: "ริว (Ryu)", individualScore: 288, bonusScore: 0, totalScore: 288, matchResult: "แพ้ (ฟอร์มดี)", gradeOrRank: "HIGH" },
            { id: "m2-r5", team: "Team Supernova (2)", song: "Super", originalArtist: "SEVENTEEN", contestantName: "เจย์เดน (Jayden)", individualScore: 275, bonusScore: 0, totalScore: 275, matchResult: "แพ้", gradeOrRank: "HIGH" },
            { id: "m2-r6", team: "Team Supernova (2)", song: "Super", originalArtist: "SEVENTEEN", contestantName: "ฮานึล (Haneul)", individualScore: 260, bonusScore: 0, totalScore: 260, matchResult: "แพ้", gradeOrRank: "MIDDLE" },
            { id: "m2-r7", team: "Team Rising (1)", song: "Growl", originalArtist: "EXO", contestantName: "ชิออน (Shion)", individualScore: 265, bonusScore: 50, totalScore: 315, matchResult: "ชนะ", gradeOrRank: "MIDDLE" },
            { id: "m2-r8", team: "Team Rising (1)", song: "Growl", originalArtist: "EXO", contestantName: "ลีโอ (Leo)", individualScore: 272, bonusScore: 50, totalScore: 322, matchResult: "ชนะ", gradeOrRank: "HIGH" },
            { id: "m2-r9", team: "Team Rising (2)", song: "Growl", originalArtist: "EXO", contestantName: "กาย (Guy)", individualScore: 255, bonusScore: 0, totalScore: 255, matchResult: "แพ้", gradeOrRank: "MIDDLE" },
            { id: "m2-r10", team: "Team Rising (2)", song: "Growl", originalArtist: "EXO", contestantName: "แทน (Tan)", individualScore: 210, bonusScore: 0, totalScore: 210, matchResult: "แพ้", gradeOrRank: "LOW" }
          ]
        }
      ]
    },
    {
      id: 3,
      code: "mission-3",
      title: "All-Rounder Mission",
      thaiTitle: "มิชชัน 3: ภารกิจพิสูจน์ความเป็นศิลปินรอบด้าน (2 คอนเซปต์)",
      evaluationType: 'grade',
      description: "แบ่งการแข่งขันออกเป็น 2 ตารางหลัก: Summer Boy Mission (สไตล์สดใสซัมเมอร์) และ Hip-Hop Mission (สไตล์ฮิปฮอปดุดันทรงพลัง) จบรอบนี้คัดออกเป็น 'จบการศึกษา'",
      tables: [
        {
          id: "m3-summer",
          tableName: "Summer Boy Mission",
          rows: [
            { id: "m3s-r1", team: "Team Blue Wave", song: "Plot Twist", originalArtist: "TWS", contestantName: "วิน (Win)", individualScore: 295, bonusScore: 40, totalScore: 335, matchResult: "ชนะเลิศประจำกลุ่ม", gradeOrRank: "HIGH" },
            { id: "m3s-r2", team: "Team Blue Wave", song: "Plot Twist", originalArtist: "TWS", contestantName: "ชิออน (Shion)", individualScore: 282, bonusScore: 40, totalScore: 322, matchResult: "ชนะ (ผลงานเด่น)", gradeOrRank: "HIGH" },
            { id: "m3s-r3", team: "Team Blue Wave", song: "Plot Twist", originalArtist: "TWS", contestantName: "ฮานึล (Haneul)", individualScore: 278, bonusScore: 40, totalScore: 318, matchResult: "ชนะ", gradeOrRank: "MIDDLE" },
            { id: "m3s-r4", team: "Team Sun Shower", song: "Get A Guitar", originalArtist: "RIIZE", contestantName: "กาย (Guy)", individualScore: 270, bonusScore: 0, totalScore: 270, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m3s-r5", team: "Team Sun Shower", song: "Get A Guitar", originalArtist: "RIIZE", contestantName: "ฮารุ (Haru)", individualScore: 262, bonusScore: 0, totalScore: 262, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m3s-r6", team: "Team Sun Shower", song: "Get A Guitar", originalArtist: "RIIZE", contestantName: "แทน (Tan)", individualScore: 195, bonusScore: 0, totalScore: 195, matchResult: "จบการศึกษา", gradeOrRank: "LOW" }
          ]
        },
        {
          id: "m3-hiphop",
          tableName: "Hip-Hop Mission",
          rows: [
            { id: "m3h-r1", team: "Team Street Kings", song: "Bite Me", originalArtist: "ENHYPEN", contestantName: "เร็น (Ren)", individualScore: 298, bonusScore: 40, totalScore: 338, matchResult: "ชนะเลิศประจำกลุ่ม", gradeOrRank: "HIGH" },
            { id: "m3h-r2", team: "Team Street Kings", song: "Bite Me", originalArtist: "ENHYPEN", contestantName: "ริว (Ryu)", individualScore: 294, bonusScore: 40, totalScore: 334, matchResult: "ชนะ", gradeOrRank: "HIGH" },
            { id: "m3h-r3", team: "Team Street Kings", song: "Bite Me", originalArtist: "ENHYPEN", contestantName: "เจย์เดน (Jayden)", individualScore: 290, bonusScore: 40, totalScore: 330, matchResult: "ชนะ (MVP Rap)", gradeOrRank: "HIGH" },
            { id: "m3h-r4", team: "Team Cypher", song: "MIC Drop", originalArtist: "BTS", contestantName: "มินโฮ (Minho)", individualScore: 288, bonusScore: 0, totalScore: 288, matchResult: "ผ่าน", gradeOrRank: "HIGH" },
            { id: "m3h-r5", team: "Team Cypher", song: "MIC Drop", originalArtist: "BTS", contestantName: "ลีโอ (Leo)", individualScore: 275, bonusScore: 0, totalScore: 275, matchResult: "ผ่าน", gradeOrRank: "HIGH" },
            { id: "m3h-r6", team: "Team Cypher", song: "MIC Drop", originalArtist: "BTS", contestantName: "เร็นจิ (Renji)", individualScore: 205, bonusScore: 0, totalScore: 205, matchResult: "จบการศึกษา", gradeOrRank: "LOW" }
          ]
        }
      ]
    },
    {
      id: 4,
      code: "mission-4",
      title: "The Specialist Mission",
      thaiTitle: "มิชชัน 4: การแข่งขันแยกสายความเชี่ยวชาญ (Vocal / Dance / Rap)",
      evaluationType: 'grade',
      description: "ผู้เข้าแข่งขันเลือกสายความถนัดเฉพาะตัว (Vocal Specialist, Dance Specialist, Rap Specialist) ตัดสินผลด้วยระบบเกรดรอบสุดท้ายก่อนเปลี่ยนสู่ระบบอันดับ",
      tables: [
        {
          id: "m4-main",
          tableName: "Specialist Position Evaluation Stage",
          rows: [
            { id: "m4-r1", team: "Vocal Unit A", song: "Love wins all", originalArtist: "IU", contestantName: "มินโฮ (Minho)", individualScore: 300, bonusScore: 30, totalScore: 330, matchResult: "1st Vocalist (ยอดเยี่ยม)", gradeOrRank: "HIGH" },
            { id: "m4-r2", team: "Vocal Unit A", song: "Love wins all", originalArtist: "IU", contestantName: "วิน (Win)", individualScore: 289, bonusScore: 30, totalScore: 319, matchResult: "ผ่าน (เสียงละมุน)", gradeOrRank: "HIGH" },
            { id: "m4-r3", team: "Dance Unit A", song: "Guilty", originalArtist: "TAEMIN", contestantName: "ริว (Ryu)", individualScore: 299, bonusScore: 30, totalScore: 329, matchResult: "1st Dancer (สมบูรณ์แบบ)", gradeOrRank: "HIGH" },
            { id: "m4-r4", team: "Dance Unit A", song: "Guilty", originalArtist: "TAEMIN", contestantName: "เร็น (Ren)", individualScore: 295, bonusScore: 30, totalScore: 325, matchResult: "ผ่าน (คาริสม่า)", gradeOrRank: "HIGH" },
            { id: "m4-r5", team: "Dance Unit B", song: "Smoke", originalArtist: "Dynamic Duo", contestantName: "ชิออน (Shion)", individualScore: 280, bonusScore: 0, totalScore: 280, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m4-r6", team: "Rap Unit A", song: "Daechwita", originalArtist: "Agust D", contestantName: "เจย์เดน (Jayden)", individualScore: 296, bonusScore: 30, totalScore: 326, matchResult: "1st Rapper", gradeOrRank: "HIGH" },
            { id: "m4-r7", team: "Rap Unit A", song: "Daechwita", originalArtist: "Agust D", contestantName: "ลีโอ (Leo)", individualScore: 278, bonusScore: 30, totalScore: 308, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m4-r8", team: "Vocal Unit B", song: "To. X", originalArtist: "TAEYEON", contestantName: "ฮานึล (Haneul)", individualScore: 274, bonusScore: 0, totalScore: 274, matchResult: "ผ่าน", gradeOrRank: "MIDDLE" },
            { id: "m4-r9", team: "Vocal Unit B", song: "To. X", originalArtist: "TAEYEON", contestantName: "ลูคัส (Lucas)", individualScore: 220, bonusScore: 0, totalScore: 220, matchResult: "จบการศึกษา", gradeOrRank: "LOW" },
            { id: "m4-r10", team: "Dance Unit B", song: "Smoke", originalArtist: "Dynamic Duo", contestantName: "มินแจ (Minjae)", individualScore: 215, bonusScore: 0, totalScore: 215, matchResult: "จบการศึกษา", gradeOrRank: "LOW" }
          ]
        }
      ]
    },
    {
      id: 5,
      code: "mission-5",
      title: "Concept Game Mission",
      thaiTitle: "มิชชัน 5: ศึกชิงคอนเซปต์ (Color Mission & Black Mission)",
      evaluationType: 'rank',
      description: "เริ่มใช้ระบบอันดับ (Rank). มี 2 ตาราง: Color Mission (ตารางปกติ 9 ช่อง) และ Black Mission ซึ่งเป็นตารางพิเศษ: ไม่มีคะแนนรายบุคคล, ไม่มีคะแนนรวม, ช่องคะแนนโบนัสมีคำว่า 'ทั้งทีม', ไม่มีช่องเกรด/อันดับ, ตัดสินผลการแข่งขันเป็นรายบุคคล",
      tables: [
        {
          id: "m5-color",
          tableName: "Color Mission",
          rows: [
            { id: "m5c-r1", team: "Team Neon Prism", song: "S-Class", originalArtist: "Stray Kids", contestantName: "เร็น (Ren)", individualScore: 480, bonusScore: 100, totalScore: 580, matchResult: "ชนะเลิศ (MVP)", gradeOrRank: "อันดับ 1" },
            { id: "m5c-r2", team: "Team Neon Prism", song: "S-Class", originalArtist: "Stray Kids", contestantName: "มินโฮ (Minho)", individualScore: 475, bonusScore: 100, totalScore: 575, matchResult: "ชนะ", gradeOrRank: "อันดับ 2" },
            { id: "m5c-r3", team: "Team Neon Prism", song: "S-Class", originalArtist: "Stray Kids", contestantName: "ริว (Ryu)", individualScore: 470, bonusScore: 100, totalScore: 570, matchResult: "ชนะ", gradeOrRank: "อันดับ 3" },
            { id: "m5c-r4", team: "Team Velvet Crimson", song: "Chaconne", originalArtist: "ENHYPEN", contestantName: "วิน (Win)", individualScore: 460, bonusScore: 0, totalScore: 460, matchResult: "ผ่าน", gradeOrRank: "อันดับ 4" },
            { id: "m5c-r5", team: "Team Velvet Crimson", song: "Chaconne", originalArtist: "ENHYPEN", contestantName: "เจย์เดน (Jayden)", individualScore: 455, bonusScore: 0, totalScore: 455, matchResult: "ผ่าน", gradeOrRank: "อันดับ 5" },
            { id: "m5c-r6", team: "Team Velvet Crimson", song: "Chaconne", originalArtist: "ENHYPEN", contestantName: "ฮานึล (Haneul)", individualScore: 442, bonusScore: 0, totalScore: 442, matchResult: "ผ่าน", gradeOrRank: "อันดับ 6" },
            { id: "m5c-r7", team: "Team Velvet Crimson", song: "Chaconne", originalArtist: "ENHYPEN", contestantName: "ชิออน (Shion)", individualScore: 438, bonusScore: 0, totalScore: 438, matchResult: "ผ่าน", gradeOrRank: "อันดับ 7" }
          ]
        },
        {
          id: "m5-black",
          tableName: "Black Mission",
          isSpecialBlackMission: true,
          rows: [
            { id: "m5b-r1", team: "Team Shadow Black", song: "The 7th Sense", originalArtist: "NCT U", contestantName: "ลีโอ (Leo)", individualScore: "-", bonusScore: "+50,000 คะแนนทั้งทีม", totalScore: "-", matchResult: "ผ่านเข้ารอบ", gradeOrRank: "-" },
            { id: "m5b-r2", team: "Team Shadow Black", song: "The 7th Sense", originalArtist: "NCT U", contestantName: "กาย (Guy)", individualScore: "-", bonusScore: "+50,000 คะแนนทั้งทีม", totalScore: "-", matchResult: "ผ่านเข้ารอบ", gradeOrRank: "-" },
            { id: "m5b-r3", team: "Team Shadow Black", song: "The 7th Sense", originalArtist: "NCT U", contestantName: "โดฮยอน (Dohyun)", individualScore: "-", bonusScore: "+50,000 คะแนนทั้งทีม", totalScore: "-", matchResult: "ผ่านเข้ารอบ", gradeOrRank: "-" },
            { id: "m5b-r4", team: "Team Eclipse Black", song: "Black Swan", originalArtist: "BTS", contestantName: "ยูมะ (Yuma)", individualScore: "-", bonusScore: "0 คะแนนทั้งทีม", totalScore: "-", matchResult: "จบการศึกษา", gradeOrRank: "-" },
            { id: "m5b-r5", team: "Team Eclipse Black", song: "Black Swan", originalArtist: "BTS", contestantName: "โอ๊ต (Oat)", individualScore: "-", bonusScore: "0 คะแนนทั้งทีม", totalScore: "-", matchResult: "จบการศึกษา", gradeOrRank: "-" }
          ]
        }
      ]
    },
    {
      id: 6,
      code: "mission-6",
      title: "Image Training Mission",
      thaiTitle: "มิชชัน 6: ภารกิจฝึกฝนภาพลักษณ์ไอดอล (Original & Global Song)",
      evaluationType: 'rank',
      description: "การแข่งขันก่อนรอบไฟนอล มี 2 ตาราง: Original Mission (เพลงแต่งใหม่สำหรับรายการ) และ Global K-POP Song Mission (เพลงฮิตระดับโลก)",
      tables: [
        {
          id: "m6-original",
          tableName: "Original Mission",
          rows: [
            { id: "m6o-r1", team: "Team Horizon Spark", song: "Starlight Runner (Original)", originalArtist: "Project 7 Prod.", contestantName: "เร็น (Ren)", individualScore: 680, bonusScore: 150, totalScore: 830, matchResult: "อันดับ 1 ประจำรอบ", gradeOrRank: "อันดับ 1" },
            { id: "m6o-r2", team: "Team Horizon Spark", song: "Starlight Runner (Original)", originalArtist: "Project 7 Prod.", contestantName: "มินโฮ (Minho)", individualScore: 672, bonusScore: 150, totalScore: 822, matchResult: "ผ่าน", gradeOrRank: "อันดับ 2" },
            { id: "m6o-r3", team: "Team Horizon Spark", song: "Starlight Runner (Original)", originalArtist: "Project 7 Prod.", contestantName: "วิน (Win)", individualScore: 650, bonusScore: 150, totalScore: 800, matchResult: "ผ่าน", gradeOrRank: "อันดับ 4" },
            { id: "m6o-r4", team: "Team Horizon Spark", song: "Starlight Runner (Original)", originalArtist: "Project 7 Prod.", contestantName: "ชิออน (Shion)", individualScore: 630, bonusScore: 150, totalScore: 780, matchResult: "ผ่าน", gradeOrRank: "อันดับ 6" },
            { id: "m6o-r5", team: "Team Cyber Nova", song: "Quantum Heart (Original)", originalArtist: "Project 7 Prod.", contestantName: "ซอนอู (Sunwoo)", individualScore: 540, bonusScore: 0, totalScore: 540, matchResult: "จบการศึกษา", gradeOrRank: "อันดับ 15" }
          ]
        },
        {
          id: "m6-global",
          tableName: "Global K-POP Song Mission",
          rows: [
            { id: "m6g-r1", team: "Team Global Titans", song: "God of Music", originalArtist: "SEVENTEEN", contestantName: "ริว (Ryu)", individualScore: 675, bonusScore: 150, totalScore: 825, matchResult: "ชนะเลิศทีมโกลบอล", gradeOrRank: "อันดับ 3" },
            { id: "m6g-r2", team: "Team Global Titans", song: "God of Music", originalArtist: "SEVENTEEN", contestantName: "เจย์เดน (Jayden)", individualScore: 660, bonusScore: 150, totalScore: 810, matchResult: "ผ่าน", gradeOrRank: "อันดับ 5" },
            { id: "m6g-r3", team: "Team Global Titans", song: "God of Music", originalArtist: "SEVENTEEN", contestantName: "ฮานึล (Haneul)", individualScore: 640, bonusScore: 150, totalScore: 790, matchResult: "ผ่าน", gradeOrRank: "อันดับ 7" },
            { id: "m6g-r4", team: "Team World Beat", song: "Dynamite", originalArtist: "BTS", contestantName: "ลีโอ (Leo)", individualScore: 620, bonusScore: 0, totalScore: 620, matchResult: "ผ่าน", gradeOrRank: "อันดับ 8" },
            { id: "m6g-r5", team: "Team World Beat", song: "Dynamite", originalArtist: "BTS", contestantName: "กาย (Guy)", individualScore: 610, bonusScore: 0, totalScore: 610, matchResult: "ผ่าน", gradeOrRank: "อันดับ 9" },
            { id: "m6g-r6", team: "Team World Beat", song: "Dynamite", originalArtist: "BTS", contestantName: "คิม (Kim)", individualScore: 535, bonusScore: 0, totalScore: 535, matchResult: "จบการศึกษา", gradeOrRank: "อันดับ 16" }
          ]
        }
      ]
    },
    {
      id: 7,
      code: "mission-7",
      title: "Final Debut Mission",
      thaiTitle: "มิชชัน 7: ศึกชิงบัลลังก์เดบิวต์ 7 คนสุดท้าย (Live Final Stage)",
      evaluationType: 'rank',
      description: "เวทีถ่ายทอดสดรอบตัดสินชี้ชะตา 14 คนสุดท้าย ค้นหา 7 สมาชิกที่จะได้เดบิวต์เป็นบอยกรุ๊ปวงใหม่ของวงการ K-POP",
      tables: [
        {
          id: "m7-main",
          tableName: "Final Live Debut Stage",
          rows: [
            { id: "m7-r1", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "เร็น (Ren)", individualScore: 1250000, bonusScore: 250000, totalScore: 1500000, matchResult: "DEBUT (อันดับ 1 Center)", gradeOrRank: "อันดับ 1" },
            { id: "m7-r2", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "มินโฮ (Minho)", individualScore: 1180000, bonusScore: 250000, totalScore: 1430000, matchResult: "DEBUT (อันดับ 2)", gradeOrRank: "อันดับ 2" },
            { id: "m7-r3", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "วิน (Win)", individualScore: 990000, bonusScore: 250000, totalScore: 1240000, matchResult: "DEBUT (อันดับ 4)", gradeOrRank: "อันดับ 4" },
            { id: "m7-r4", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "ชิออน (Shion)", individualScore: 890000, bonusScore: 250000, totalScore: 1140000, matchResult: "DEBUT (อันดับ 6)", gradeOrRank: "อันดับ 6" },
            { id: "m7-r5", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "ริว (Ryu)", individualScore: 1320000, bonusScore: 0, totalScore: 1320000, matchResult: "DEBUT (อันดับ 3)", gradeOrRank: "อันดับ 3" },
            { id: "m7-r6", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "เจย์เดน (Jayden)", individualScore: 1210000, bonusScore: 0, totalScore: 1210000, matchResult: "DEBUT (อันดับ 5)", gradeOrRank: "อันดับ 5" },
            { id: "m7-r7", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "ฮานึล (Haneul)", individualScore: 1120000, bonusScore: 0, totalScore: 1120000, matchResult: "DEBUT (อันดับ 7)", gradeOrRank: "อันดับ 7" },
            { id: "m7-r8", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "ลีโอ (Leo)", individualScore: 950000, bonusScore: 0, totalScore: 950000, matchResult: "จบการศึกษา (อันดับ 8)", gradeOrRank: "อันดับ 8" },
            { id: "m7-r9", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "กาย (Guy)", individualScore: 820000, bonusScore: 0, totalScore: 820000, matchResult: "จบการศึกษา (อันดับ 9)", gradeOrRank: "อันดับ 9" },
            { id: "m7-r10", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "โดฮยอน (Dohyun)", individualScore: 780000, bonusScore: 0, totalScore: 780000, matchResult: "จบการศึกษา (อันดับ 10)", gradeOrRank: "อันดับ 10" },
            { id: "m7-r11", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "อเล็กซ์ (Alex)", individualScore: 740000, bonusScore: 0, totalScore: 740000, matchResult: "จบการศึกษา (อันดับ 11)", gradeOrRank: "อันดับ 11" },
            { id: "m7-r12", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "ฮารุ (Haru)", individualScore: 710000, bonusScore: 0, totalScore: 710000, matchResult: "จบการศึกษา (อันดับ 12)", gradeOrRank: "อันดับ 12" },
            { id: "m7-r13", team: "Team Horizon (Debut A)", song: "Miracle: One Dream", originalArtist: "Final Original Song", contestantName: "จินซอง (Jinsung)", individualScore: 680000, bonusScore: 0, totalScore: 680000, matchResult: "จบการศึกษา (อันดับ 13)", gradeOrRank: "อันดับ 13" },
            { id: "m7-r14", team: "Team Aurora (Debut B)", song: "Endless Sky", originalArtist: "Final Original Song", contestantName: "ไค (Kai)", individualScore: 640000, bonusScore: 0, totalScore: 640000, matchResult: "จบการศึกษา (อันดับ 14)", gradeOrRank: "อันดับ 14" }
          ]
        }
      ]
    }
  ]
};
