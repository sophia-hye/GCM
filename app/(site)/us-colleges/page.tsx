import { pageMetadata } from "@/lib/page-metadata";
import { Section, SectionHeading } from "@/components/ui";
import { UsSchoolsMap } from "@/components/sections/UsSchoolsMap";
import { US_SCHOOLS, localizeSchool } from "@/lib/us-schools";
import { getLocale } from "@/lib/i18n";
import { pick } from "@/lib/i18n-pick";

export async function generateMetadata(): Promise<import("next").Metadata> {
  const locale = await getLocale();
  return pageMetadata({
    title: pick(locale, {
      ko: "US College Map | GCM 테니스 아카데미",
      en: "US College Map | GCM Tennis Academy",
      zh: "US College Map | GCM Tennis Academy",
      ja: "US College Map | GCM Tennis Academy",
      it: "US College Map | GCM Tennis Academy",
      fr: "US College Map | GCM Tennis Academy",
      es: "US College Map | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "미국 주별 지도에서 GCM 선수들이 나아갈 수 있는 대학들을 확인하세요. 주를 누르면 캠퍼스 사진과 학교 정보, 공식 홈페이지 링크를 볼 수 있습니다.",
      en: "Explore the U.S. universities GCM players can aim for, state by state. Tap a state to see campus photos, school info and official links.",
      zh: "通过美国各州地图，了解 GCM 选手可以进军的大学。点击州即可查看校园照片、学校信息与官方链接。",
      ja: "アメリカの州別地図で、GCMの選手が目指せる大学を確認しましょう。州をタップすると、キャンパス写真や学校情報、公式サイトへのリンクを表示します。",
      it: "Esplora le università statunitensi a cui possono puntare i giocatori GCM, stato per stato. Tocca uno stato per vedere foto dei campus, informazioni e link ufficiali.",
      fr: "Découvrez les universités américaines que les joueurs GCM peuvent viser, État par État. Touchez un État pour voir les photos de campus, les informations et les liens officiels.",
      es: "Explora las universidades de EE. UU. a las que pueden aspirar los jugadores de GCM, estado por estado. Toca un estado para ver fotos de campus, información y enlaces oficiales.",
    }),
    path: "/us-colleges",
  });
}

export default async function UsCollegesPage() {
  const locale = await getLocale();
  const schools = US_SCHOOLS.map((s) => localizeSchool(s, locale));

  return (
    <Section id="us-colleges">
      <SectionHeading
        eyebrow="US College Map"
        title={pick(locale, {
          ko: "미국 대학 지도",
          en: "U.S. College Map",
          zh: "美国大学地图",
          ja: "アメリカ大学マップ",
          it: "Mappa dei college statunitensi",
          fr: "Carte des universités américaines",
          es: "Mapa de universidades de EE. UU.",
        })}
        lead={pick(locale, {
          ko: "GCM 선수들이 진학했거나 도전할 수 있는 미국 대학들을 주별로 모았습니다. 지도에서 주를 눌러 캠퍼스와 학교 정보를 살펴보세요.",
          en: "U.S. universities GCM players have reached or can aim for, gathered state by state. Tap a state on the map to explore its campuses and schools.",
          zh: "汇集 GCM 选手已进入或可以挑战的美国大学，按州分布。点击地图上的州，探索其校园与学校信息。",
          ja: "GCMの選手が進学した、あるいは目指せるアメリカの大学を州別にまとめました。地図の州をタップしてキャンパスと学校情報をご覧ください。",
          it: "Le università statunitensi che i giocatori GCM hanno raggiunto o a cui possono ambire, raccolte stato per stato. Tocca uno stato sulla mappa per esplorarne i campus e le scuole.",
          fr: "Les universités américaines que les joueurs GCM ont atteintes ou peuvent viser, rassemblées par État. Touchez un État sur la carte pour explorer ses campus et ses écoles.",
          es: "Las universidades de EE. UU. que los jugadores de GCM han alcanzado o a las que pueden aspirar, reunidas por estado. Toca un estado en el mapa para explorar sus campus y escuelas.",
        })}
      />

      <div className="mt-12">
        <UsSchoolsMap schools={schools} />
      </div>
    </Section>
  );
}
