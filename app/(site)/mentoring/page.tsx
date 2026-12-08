import { pageMetadata } from "@/lib/page-metadata";
import { PageJsonLd } from "@/components/PageJsonLd";
import { MentoringStory } from "@/components/sections/MentoringStory";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";
import type { Metadata } from "next";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "멘토링 스토리 — 한 선수의 미래를 함께 설계하는 일 | GCM 테니스 아카데미",
      en: "Mentoring Story — Designing a Player's Future Together | GCM Tennis Academy",
      zh: "导师故事 — 与您一同设计一位球员的未来 | GCM 网球学院",
      ja: "メンタリングストーリー — 一人の選手の未来を共に設計する | GCM テニスアカデミー",
      it: "Storia di mentoring — Progettare insieme il futuro di un giocatore | GCM Tennis Academy",
      fr: "Histoire de mentorat — Concevoir ensemble l'avenir d'un joueur | GCM Tennis Academy",
      es: "Historia de mentoring — Diseñar juntos el futuro de un jugador | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "중1 때 아카데미 소속으로 테니스를 시작해 워싱턴 D.C.에서 영주권을 받기까지 — 부모의 선택과 끝까지 함께하는 멘토십이 한 아이의 인생을 어떻게 바꾸는지, 오희진의 성장 이야기로 전합니다.",
      en: "From starting tennis as an academy member in her first year of middle school to earning permanent residency in Washington, D.C. — Oh Hee-jin's growth story shows how a parent's choice and mentorship that stays to the end can change a child's life.",
      zh: "从初中一年级作为学院成员开始打网球，到在华盛顿特区获得永久居留权——以吴熙珍的成长故事，讲述父母的选择与陪伴到底的导师之道如何改变一个孩子的人生。",
      ja: "中学1年でアカデミー所属としてテニスを始め、ワシントンD.C.で永住権を得るまで——親の選択と最後まで共にあるメンターシップが、一人の子どもの人生をどう変えるのかを、オ・ヒジンの成長物語で伝えます。",
      it: "Dall'iniziare a giocare a tennis come membro dell'accademia in prima media fino a ottenere la residenza permanente a Washington D.C.: la storia di crescita di Oh Hee-jin mostra come la scelta di un genitore e un mentoring che resta fino alla fine possano cambiare la vita di un bambino.",
      fr: "De ses débuts au tennis comme membre de l'académie en première année de collège à l'obtention de la résidence permanente à Washington D.C. : l'histoire d'Oh Hee-jin montre comment le choix d'un parent et un mentorat présent jusqu'au bout peuvent changer la vie d'un enfant.",
      es: "Desde empezar a jugar tenis como miembro de la academia en primero de secundaria hasta obtener la residencia permanente en Washington D.C.: la historia de Oh Hee-jin muestra cómo la elección de un padre y un mentoring que acompaña hasta el final pueden cambiar la vida de un niño.",
    }),
    path: "/mentoring",
  });
}

export default async function MentoringPage() {
  const locale = await getLocale();
  return (
    <div className="pt-16">
      <PageJsonLd
        name={pick(locale, {
          ko: "멘토링 스토리",
          en: "Mentoring Story",
          zh: "导师故事",
          ja: "メンタリングストーリー",
          it: "Storia di mentoring",
          fr: "Histoire de mentorat",
          es: "Historia de mentoring",
        })}
        path="/mentoring"
      />
      <MentoringStory />
    </div>
  );
}
