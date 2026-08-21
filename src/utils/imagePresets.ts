import { compressImageFile } from './imageOptimizer';

export interface ImagePreset {
  name: string;
  url: string;
  tag: string;
}

export const IDOL_PHOTO_PRESETS: ImagePreset[] = [
  {
    name: "Center Charm (Ren)",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=600&auto=format&fit=crop",
    tag: "Visual / Center"
  },
  {
    name: "Charismatic Leader (Minho)",
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    tag: "Leader / Vocal"
  },
  {
    name: "Dynamic Dancer (Ryu)",
    url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=600&auto=format&fit=crop",
    tag: "Main Dancer"
  },
  {
    name: "Prince Aura (Win)",
    url: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=600&auto=format&fit=crop",
    tag: "Thai Idol / Vocal"
  },
  {
    name: "Swag Rapper (Jayden)",
    url: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=600&auto=format&fit=crop",
    tag: "Main Rapper"
  },
  {
    name: "Bright Energy (Shion)",
    url: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?q=80&w=600&auto=format&fit=crop",
    tag: "Lead Dancer"
  },
  {
    name: "Youthful Spark (Haneul)",
    url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=600&auto=format&fit=crop",
    tag: "Maknae"
  },
  {
    name: "Stage Master (Leo)",
    url: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=600&auto=format&fit=crop",
    tag: "All-Rounder"
  },
  {
    name: "Passionate Spirit (Guy)",
    url: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=600&auto=format&fit=crop",
    tag: "Thai Idol"
  },
  {
    name: "Cool Chic (Dohyun)",
    url: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?q=80&w=600&auto=format&fit=crop",
    tag: "Vocalist"
  },
  {
    name: "Stage Lights (Show Cover)",
    url: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1600&auto=format&fit=crop",
    tag: "Stage Cover"
  },
  {
    name: "Futuristic Arena",
    url: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=1600&auto=format&fit=crop",
    tag: "Concert Arena"
  },
  {
    name: "Neon Glow Studio",
    url: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1600&auto=format&fit=crop",
    tag: "Group Banner"
  }
];

export const fileToDataUrl = async (file: File): Promise<string> => {
  try {
    const res = await compressImageFile(file, {
      maxWidth: 800,
      maxHeight: 800,
      quality: 0.82
    });
    return res.dataUrl;
  } catch (err) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
};

