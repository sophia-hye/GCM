import type { I18nText } from "@/lib/i18n-pick";

/** 가입 프로그램 구분 옵션. value 는 DB(gcm_profiles.program)에 저장되는 안정 식별자. */
export type ProgramOption = I18nText & { value: string };

export const PROGRAM_OPTIONS: ProgramOption[] = [
  {
    value: "kids",
    ko: "키즈반",
    en: "Kids Class",
    zh: "少儿班",
    ja: "キッズクラス",
    it: "Classe Kids",
    fr: "Classe Enfants",
    es: "Clase Infantil",
  },
  {
    value: "elite",
    ko: "엘리트반",
    en: "Elite Class",
    zh: "精英班",
    ja: "エリートクラス",
    it: "Classe Elite",
    fr: "Classe Élite",
    es: "Clase Élite",
  },
  {
    value: "international",
    ko: "국제학교반",
    en: "International School Class",
    zh: "国际学校班",
    ja: "インターナショナルスクールクラス",
    it: "Classe Scuola Internazionale",
    fr: "Classe École Internationale",
    es: "Clase Escuela Internacional",
  },
  {
    value: "admissions",
    ko: "입시컨설팅",
    en: "Admissions Consulting",
    zh: "升学咨询",
    ja: "入試コンサルティング",
    it: "Consulenza Ammissioni",
    fr: "Conseil en admission",
    es: "Consultoría de admisiones",
  },
  {
    value: "adult_tactics",
    ko: "성인 전술반",
    en: "Adult Tactics Class",
    zh: "成人战术班",
    ja: "大人戦術クラス",
    it: "Classe Tattica Adulti",
    fr: "Classe Tactique Adultes",
    es: "Clase Táctica Adultos",
  },
  {
    value: "supporters",
    ko: "서포터즈",
    en: "Supporters",
    zh: "支持者",
    ja: "サポーターズ",
    it: "Sostenitori",
    fr: "Supporters",
    es: "Seguidores",
  },
];

export const PROGRAM_VALUES: string[] = PROGRAM_OPTIONS.map((o) => o.value);

/** value → 한국어 라벨 (관리자 화면 등에서 사용) */
export const PROGRAM_LABEL_KO: Record<string, string> = Object.fromEntries(
  PROGRAM_OPTIONS.map((o) => [o.value, o.ko ?? o.en]),
);
