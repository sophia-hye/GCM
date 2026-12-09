import { notFound } from "next/navigation";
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
      ko: "Global Campus Map | GCM 테니스 아카데미",
      en: "Global Campus Map | GCM Tennis Academy",
      zh: "Global Campus Map | GCM Tennis Academy",
      ja: "Global Campus Map | GCM Tennis Academy",
      it: "Global Campus Map | GCM Tennis Academy",
      fr: "Global Campus Map | GCM Tennis Academy",
      es: "Global Campus Map | GCM Tennis Academy",
    }),
    description: pick(locale, {
      ko: "전 세계 캠퍼스로 가는 길 — 미국부터 먼저 엽니다. 주를 누르면 지도가 확대되며 그곳의 분위기와 삶, 캠퍼스와 명소가 지도 위에 펼쳐집니다.",
      en: "Your path to campuses worldwide, starting with the United States. Tap a state and the map zooms in to reveal its vibe, way of life, campuses and landmarks on the map.",
      zh: "通往全球校园之路，从美国开始。点击一个州，地图放大，呈现该州的氛围、生活、校园与名胜。",
      ja: "世界のキャンパスへの道 — まずはアメリカから。州をタップすると地図が拡大し、その州の雰囲気や暮らし、キャンパスと名所が地図上に広がります。",
      it: "Il tuo percorso verso i campus del mondo, a partire dagli Stati Uniti. Tocca uno stato e la mappa si ingrandisce, rivelando atmosfera, stile di vita, campus e luoghi simbolo.",
      fr: "Votre chemin vers les campus du monde, en commençant par les États-Unis. Touchez un État et la carte zoome pour révéler son ambiance, son mode de vie, ses campus et ses lieux emblématiques.",
      es: "Tu camino hacia los campus del mundo, empezando por Estados Unidos. Toca un estado y el mapa se amplía para revelar su ambiente, estilo de vida, campus y lugares emblemáticos.",
    }),
    path: "/us-colleges",
  });
}

export default async function UsCollegesPage() {
  // TEMP: 페이지 임시 숨김 — 복구 시 이 notFound() 한 줄 제거 + site-data.ts의 nav 항목 주석 해제
  notFound();

  const locale = await getLocale();
  const schools = US_SCHOOLS.map((s) => localizeSchool(s, locale));

  return (
    <Section id="us-colleges">
      <SectionHeading
        eyebrow="Global Campus Map"
        title={pick(locale, {
          ko: "글로벌 캠퍼스 맵",
          en: "Global Campus Map",
          zh: "全球校园地图",
          ja: "グローバル・キャンパスマップ",
          it: "Mappa dei campus nel mondo",
          fr: "Carte des campus du monde",
          es: "Mapa de campus del mundo",
        })}
        lead={pick(locale, {
          ko: "GCM 선수가 세계로 나아가는 길. 미국을 가장 먼저 열었습니다. 지도에서 주를 누르면 확대되며, 그곳의 분위기와 삶, 캠퍼스와 명소를 지도 위에서 바로 살펴볼 수 있습니다.",
          en: "The path GCM players take to the world — the United States opens first. Tap a state on the map to zoom in and explore its vibe, way of life, campuses and landmarks right on the map.",
          zh: "GCM 选手走向世界的道路，美国率先开放。点击地图上的州即可放大，直接在地图上了解当地的氛围、生活、校园与名胜。",
          ja: "GCMの選手が世界へ向かう道。まずはアメリカから。地図の州をタップすると拡大し、その州の雰囲気や暮らし、キャンパスと名所を地図上で確認できます。",
          it: "Il percorso con cui i giocatori GCM raggiungono il mondo: gli Stati Uniti aprono per primi. Tocca uno stato sulla mappa per ingrandire ed esplorare atmosfera, stile di vita, campus e luoghi simbolo.",
          fr: "Le chemin des joueurs GCM vers le monde : les États-Unis ouvrent en premier. Touchez un État pour zoomer et explorer son ambiance, son mode de vie, ses campus et ses lieux emblématiques.",
          es: "El camino de los jugadores de GCM hacia el mundo: Estados Unidos abre primero. Toca un estado en el mapa para ampliar y explorar su ambiente, estilo de vida, campus y lugares emblemáticos.",
        })}
      />

      <div className="mt-12">
        <UsSchoolsMap schools={schools} />
      </div>
    </Section>
  );
}
