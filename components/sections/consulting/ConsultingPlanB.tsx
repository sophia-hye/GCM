import { Section } from "@/components/ui";
import { getLocale } from "@/lib/i18n";
import { pick, type I18nText } from "@/lib/i18n-pick";

/**
 * Consulting 다크 히어로("잘 설계해야 성장합니다") 바로 아래 플랜B 안전장치 섹션.
 * 프로가 아니어도 열리는 진로 선택지를 가독성 있는 카드 리스트로 보여준다.
 */
type PlanBItem = { label: I18nText; body: I18nText; highlight?: boolean };

export async function ConsultingPlanB() {
  const locale = await getLocale();
  const t = (b: I18nText) => pick(locale, b);

  const eyebrow: I18nText = {
    ko: "실패가 없는 안전장치 · 플랜B",
    en: "A safety net with no dead ends · Plan B",
    zh: "没有失败的安全网 · Plan B",
    ja: "失敗のない安全装置 · プランB",
    it: "Una rete di sicurezza senza vicoli ciechi · Piano B",
    fr: "Un filet de sécurité sans impasse · Plan B",
    es: "Una red de seguridad sin callejones sin salida · Plan B",
  };

  const title: I18nText = {
    ko: "프로가 아니어도, 길은 ‘너무’ 많습니다",
    en: "Even if you don’t go pro, the paths are ‘everywhere’",
    zh: "即使不打职业，路也‘多到’数不清",
    ja: "プロにならなくても、道は『いくらでも』あります",
    it: "Anche senza diventare pro, le strade sono ‘infinite’",
    fr: "Même sans devenir pro, les voies sont ‘innombrables’",
    es: "Aunque no llegues a profesional, los caminos ‘sobran’",
  };

  const items: PlanBItem[] = [
    {
      label: {
        ko: "프로 경쟁력 부족 시",
        en: "If pro competitiveness falls short",
        zh: "职业竞争力不足时",
        ja: "プロ競争力が足りないとき",
        it: "Se la competitività pro non basta",
        fr: "Si la compétitivité pro fait défaut",
        es: "Si falta competitividad profesional",
      },
      body: {
        ko: "미국 4년제 대학 진학으로 즉시 전환",
        en: "Pivot immediately to a four-year U.S. university",
        zh: "立即转向美国四年制大学升学",
        ja: "アメリカの4年制大学進学へ即時に転換",
        it: "Passaggio immediato a un'università quadriennale negli USA",
        fr: "Bascule immédiate vers une université américaine de quatre ans",
        es: "Cambio inmediato a una universidad de cuatro años en EE. UU.",
      },
    },
    {
      label: {
        ko: "실력이 애매할 때",
        en: "When the level is borderline",
        zh: "实力处于中间地带时",
        ja: "実力が微妙なとき",
        it: "Quando il livello è incerto",
        fr: "Quand le niveau est incertain",
        es: "Cuando el nivel es intermedio",
      },
      body: {
        ko: "NJCAA 입학 후 NCAA로 단계적 상승",
        en: "Enter via NJCAA, then step up to NCAA",
        zh: "先入读 NJCAA，再逐步升入 NCAA",
        ja: "NJCAA 入学後、NCAA へ段階的にステップアップ",
        it: "Ingresso tramite NJCAA, poi salto graduale alla NCAA",
        fr: "Entrée via la NJCAA, puis montée progressive vers la NCAA",
        es: "Ingreso por NJCAA y ascenso gradual a la NCAA",
      },
    },
    {
      highlight: true,
      label: {
        ko: "부상 시 플랜B 대학/취업 선택지",
        en: "Injury Plan B — university / career options",
        zh: "伤病时的 Plan B：大学 / 就业选择",
        ja: "ケガ時のプランB — 大学／就職の選択肢",
        it: "Piano B in caso di infortunio — università / lavoro",
        fr: "Plan B en cas de blessure — université / emploi",
        es: "Plan B ante lesión — universidad / empleo",
      },
      body: {
        ko: "상위 3% 대학 및 취업 유망 전공 입학",
        en: "Admission to a top-3% school or an employable major",
        zh: "进入前 3% 名校或就业前景良好的专业",
        ja: "上位3%の大学や就職に強い専攻への入学",
        it: "Ammissione a un'università del top 3% o a un corso con sbocchi lavorativi",
        fr: "Admission dans une université du top 3 % ou une filière porteuse d'emploi",
        es: "Admisión en una universidad del 3% superior o una carrera con salida laboral",
      },
    },
    {
      label: {
        ko: "고교 학위 연계",
        en: "High-school diploma support",
        zh: "高中学历衔接",
        ja: "高校学位との連携",
        it: "Supporto per il diploma di scuola superiore",
        fr: "Accompagnement vers le diplôme du secondaire",
        es: "Apoyo para el título de secundaria",
      },
      body: {
        ko: "온라인·대면 고교 졸업장 취득 과정 지원",
        en: "Support to earn a diploma online or in person",
        zh: "支持线上·线下取得高中毕业证的过程",
        ja: "オンライン・対面での高校卒業資格取得をサポート",
        it: "Supporto per ottenere il diploma online o in presenza",
        fr: "Aide à l'obtention du diplôme en ligne ou en présentiel",
        es: "Apoyo para obtener el título en línea o presencial",
      },
    },
    {
      label: {
        ko: "국내 실업팀 연계",
        en: "Domestic pro-team pathway",
        zh: "国内职业队衔接",
        ja: "国内実業団への連携",
        it: "Percorso verso le squadre pro nazionali",
        fr: "Passerelle vers les équipes pro nationales",
        es: "Vía hacia equipos profesionales nacionales",
      },
      body: {
        ko: "미국 경험 활용 한국 정착 용이*",
        en: "U.S. experience makes settling back in Korea easy*",
        zh: "善用美国经历，回韩国定居更容易*",
        ja: "アメリカでの経験を活かし、韓国での定着も容易*",
        it: "L'esperienza negli USA facilita il rientro in Corea*",
        fr: "L'expérience aux États-Unis facilite le retour en Corée*",
        es: "La experiencia en EE. UU. facilita el regreso a Corea*",
      },
    },
  ];

  const note: I18nText = {
    ko: "*한국에 국한되지 않으며, 영어·테니스로 전세계 ‘어디든’ 도전 가능",
    en: "*Not limited to Korea — with English and tennis, you can aim ‘anywhere’ in the world.",
    zh: "*不限于韩国——凭借英语与网球，可挑战全世界‘任何地方’。",
    ja: "*韓国に限らず、英語とテニスで世界の『どこへでも』挑戦できます。",
    it: "*Non solo in Corea: con inglese e tennis puoi puntare ‘ovunque’ nel mondo.",
    fr: "*Pas seulement la Corée : avec l'anglais et le tennis, visez ‘partout’ dans le monde.",
    es: "*No se limita a Corea: con inglés y tenis puedes aspirar a ‘cualquier lugar’ del mundo.",
  };

  return (
    <Section tone="muted">
      <div className="max-w-3xl">
        <p className="font-display text-xs font-bold uppercase tracking-[0.25em] text-court-bright">
          {t(eyebrow)}
        </p>
        <h2 className="mt-4 break-keep font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
          {t(title)}
        </h2>
      </div>

      <ul className="mt-10 max-w-3xl space-y-3.5">
        {items.map((it, i) => (
          <li
            key={i}
            className={
              it.highlight
                ? "rounded-xl border border-court/25 border-l-4 border-l-court bg-court/[0.06] px-5 py-4 sm:px-6 sm:py-5"
                : "rounded-xl border border-line border-l-4 border-l-court/40 bg-base px-5 py-4 sm:px-6 sm:py-5"
            }
          >
            <p className="break-keep text-[15px] leading-relaxed text-ink sm:text-[17px]">
              <span className={it.highlight ? "font-bold text-court" : "font-bold text-court-deep"}>
                {t(it.label)}:
              </span>{" "}
              {t(it.body)}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-5 max-w-3xl break-keep text-[13px] leading-relaxed text-muted sm:text-sm">
        {t(note)}
      </p>
    </Section>
  );
}
