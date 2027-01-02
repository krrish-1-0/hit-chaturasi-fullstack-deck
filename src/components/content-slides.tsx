import { ArrowRight, RotateCcw } from "lucide-react";
import { PADAS, RAAG_COUNTS } from "@/data/padas";
import { FAL_STUTI, JAYKARA, MANGAL, RAAG_SANKHYA, WORKS } from "@/data/extras";
import { INTRO_COUNT, PADA_START, SLIDES } from "@/data/slides";
import { useDeck, type Lang } from "@/lib/store";
import { Divider, LotusGlyph } from "./ornament";
import { SlideShell } from "./frame";

function HiEn({
  lang,
  hi,
  en,
  className = "",
}: {
  lang: Lang;
  hi: string;
  en: string;
  className?: string;
}) {
  return (
    <div className={className}>
      {lang !== "en" ? (
        <p className="verse-dev prose-dev-scaled text-ink">{hi}</p>
      ) : null}
      {lang !== "hi" ? (
        <p
          className={`font-body prose-en-scaled whitespace-pre-line text-ink-soft ${lang === "both" ? "mt-4 border-t border-line pt-4" : ""}`}
        >
          {en}
        </p>
      ) : null}
    </div>
  );
}

export function CoverSlide() {
  const setIndex = useDeck((s) => s.setIndex);
  return (
    <article className="slide-print slide-enter folio-card relative mx-auto h-full w-full max-w-[78rem] overflow-hidden rounded-xl bg-[#1a1510]">
      <img
        src="/art/cover-yugal.jpg" fetchPriority="high" decoding="async"
        alt="श्री राधा-कृष्ण युगल, वृंदावन निकुंज"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, rgba(22, 17, 13, 0.92) 0%, rgba(22, 17, 13, 0.62) 44%, rgba(22, 17, 13, 0.22) 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#dfa04b]/30 sm:inset-4" />

      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-10 text-center sm:px-12 sm:pb-14 md:pb-16">
        <p className="font-ui text-[0.7rem] font-medium tracking-[0.3em] text-[#ebb86d] uppercase">
          श्री राधावल्लभ सम्प्रदाय
        </p>
        <h1 className="font-dev mt-3 text-balance text-4xl leading-tight text-[#f7f1e6] sm:text-5xl md:text-6xl">
          श्री हित चौरासी
        </h1>
        <p className="font-display mt-2 text-xl text-[#dfa04b] italic sm:text-2xl">
          Hita-Caurāsī
        </p>

        <div className="my-5 flex w-44 items-center gap-3 text-[#dfa04b]/75">
          <span className="h-px flex-1 bg-[#dfa04b]/45" />
          <LotusGlyph className="size-4" />
          <span className="h-px flex-1 bg-[#dfa04b]/45" />
        </div>

        <p className="font-dev max-w-xl text-base text-[#f3ece1]/90 sm:text-lg">
          श्री हित हरिवंश चन्द्र महाप्रभु विरचित · ८४ दिव्य पद · ब्रजभाषा
        </p>
        <p className="font-body mt-1 text-sm text-[#d6ccbe]/85 italic">
          Eighty-four hymns of nitya-vihāra rasa · Vrindavan
        </p>

        <div className="no-print mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => setIndex(1)}
            className="font-ui inline-flex h-10 items-center gap-2 rounded-full bg-[#dfa04b] px-6 text-xs font-medium tracking-wide text-[#1b150f] transition-colors hover:bg-[#ebb86d]"
          >
            <span>प्रारंभ करें · Begin</span>
            <ArrowRight className="size-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setIndex(PADA_START)}
            className="font-dev inline-flex h-10 items-center rounded-full border border-[#f3ece1]/30 bg-[#1a1510]/45 px-5 text-sm text-[#f3ece1] backdrop-blur-xs transition-colors hover:border-[#dfa04b]/70 hover:text-[#ebb86d]"
          >
            सीधे पद १ पर →
          </button>
        </div>
      </div>
    </article>
  );
}

export function HowToSlide() {
  const items = [
    ["← → / Space", "अगला अथवा पिछला पन्ना · Move forward or back"],
    ["अनुक्रम", "किसी भी पद, राग अथवा अध्याय पर सीधे जाएँ"],
    ["दोनों / हिन्दी / EN", "अपनी पसंद की भाषा या द्विभाषी पाठ चुनें"],
    ["A− / A+ & Theme", "अक्षर आकार बढ़ाएँ व पार्चमेंट / रात्रि मोड बदलें"],
  ];
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>पाठ-विधि</Kicker>
      <Title hi="यह प्रस्तुति कैसे पढ़ें" en="How to move through the recitation" />
      <Divider className="my-6" />
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map(([k, v]) => (
          <li
            key={k}
            className="rounded-lg border border-line bg-surface-elevated/70 p-5 transition-colors"
          >
            <p className="font-ui text-xs font-semibold tracking-wider text-accent-ink uppercase">
              {k}
            </p>
            <p className="font-dev mt-2 text-[0.98rem] leading-relaxed text-ink-soft">{v}</p>
          </li>
        ))}
      </ul>
      <p className="font-dev mt-8 max-w-2xl text-sm leading-relaxed text-ink-muted">
        प्रत्येक पद मूल ब्रज, हिन्दी भावार्थ और अंग्रेज़ी अर्थ के साथ एक शांत पूर्ण पन्ने पर है — कुल{" "}
        {SLIDES.length} पन्ने, जिनमें सभी ८४ पद सम्मिलित हैं।
      </p>
    </SlideShell>
  );
}

export function TocSlide() {
  const setIndex = useDeck((s) => s.setIndex);
  const chapters = [
    [3, "जीवन परिचय", "Biography & descent"],
    [8, "हित चौरासी परिचय", "The eighty-four hymns"],
    [10, "चौदह राग", "Fourteen musical modes"],
    [12, "मंगलाचरण", "Opening invocation"],
    [PADA_START, "पद १–८४", "Complete Braj cycle"],
    [PADA_START + 84, "फलस्तुति एवं राग संख्या", "Closing praise & rāga count"],
  ] as const;
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>अनुक्रम</Kicker>
      <Title hi="ग्रंथ के द्वार" en="Doors into the manuscript" />
      <Divider className="my-6" />
      <div className="grid gap-3 sm:grid-cols-2">
        {chapters.map(([idx, label, sub]) => (
          <button
            key={label}
            type="button"
            onClick={() => setIndex(idx)}
            className="group flex items-center justify-between gap-4 rounded-lg border border-line bg-surface-elevated/70 px-5 py-4 text-left transition-colors hover:border-line-strong hover:bg-surface-tint"
          >
            <div>
              <p className="font-dev text-lg leading-snug text-ink group-hover:text-accent-ink">
                {label}
              </p>
              <p className="font-body text-sm text-ink-muted italic">{sub}</p>
            </div>
            <span className="font-ui text-xs font-medium tabular-nums text-accent-ink">
              {String(idx + 1).padStart(2, "0")}
            </span>
          </button>
        ))}
      </div>
      <p className="font-ui mt-7 text-xs tracking-wide text-ink-muted">
        Intro slides {INTRO_COUNT} · Padas 84 · Closing {SLIDES.length - INTRO_COUNT - 84} · Total{" "}
        {SLIDES.length}
      </p>
    </SlideShell>
  );
}

export function BioSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-5xl" center>
      <Kicker>प्रणेता</Kicker>
      <Title hi="श्री हित हरिवंश चन्द्र महाप्रभु" en="Śrī Hita Harivaṃśa Chandra Mahāprabhu" />
      <Divider className="my-6" />
      <div className="grid items-start gap-7 md:grid-cols-[1.15fr_0.85fr]">
        <HiEn
          lang={lang}
          hi={`जन्म वैशाख शुक्ल एकादशी (योगिनी एकादशी), सोमवार, ग्राम बाद (मथुरा के निकट)। पिता व्यास मिश्र — देवबंद (सहारनपुर) के गौड़ ब्राह्मण, राजज्योतिष; माता तारा रानी। पत्नी रुक्मिणी।

सम्प्रदाय की परंपरा विक्रम संवत् १५३० (लगभग १४७३ ई.) मानती है। अनेक आधुनिक संदर्भ १५०२–१५५२ ई. देते हैं। दोनों तिथियाँ प्रचलित हैं; स्थान और तिथि-पर्व निर्विवाद हैं।

१५३५ के आसपास वृंदावन में राधावल्लभ सम्प्रदाय की स्थापना। रसिकों में इन्हें श्रीकृष्ण की वंशी का अवतार माना जाता है; गुरु स्वयं श्री राधा हैं।`}
          en={`Born on Vaiśākha śukla ekādaśī (Yoginī Ekādaśī), a Monday, in the village of Baad near Mathura. Father Vyāsa Miśra — a Gauḍa Brāhmaṇa of Deoband (Saharanpur), court astrologer; mother Tārā Rāṇī. Spouse Rukmiṇī.

The sampradāya tradition holds Vikrama Saṃvat 1530 (c. 1473 CE). Many modern references give 1502–1552 CE. Both dates circulate; place and lunar tithi are undisputed.

Around 1535 he founded the Rādhāvallabha Sampradāya at Vrindavan. Rasikas regard him as the descent of Kṛṣṇa’s flute; his guru is Śrī Rādhā herself.`}
        />
        <figure className="overflow-hidden rounded-lg border border-line bg-surface-tint">
          <img
            src="/art/temple.jpg" loading="lazy" decoding="async"
            alt="वृंदावन मंदिर प्रांगण"
            className="aspect-[4/3] w-full object-cover md:aspect-[4/5]"
          />
          <figcaption className="font-body px-3.5 py-2 text-xs text-ink-muted italic">
            Vrindavan · श्री राधावल्लभ मंदिर भाव
          </figcaption>
        </figure>
      </div>
    </SlideShell>
  );
}

export function AvatarSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>स्वरूप</Kicker>
      <Title hi="वंशी-अवतार और रसोपासना" en="The flute’s descent and worship of rasa" />
      <Divider className="my-6" />
      <HiEn
        lang={lang}
        className="border-l-2 border-accent/60 pl-5 sm:pl-7"
        hi={`राधावल्लभीय कथा: रास के मध्य श्री राधा ने अपनी वंशी ललिता को सौंप कर कहा कि यह वंशी नित्य विहार का विस्तार करे। वही वंशी ग्राम बाद में हित हरिवंश रूप में प्रकटी।

देवबन निवास के समय श्री राधा ने स्वयं «हित» छाप प्रदान की — इसी से नाम «हित हरिवंश»। दीक्षा-मन्त्र भी उन्हीं से प्राप्त माना जाता है।

वे गृहस्थ रहे; संन्यास की प्रशंसा इस मार्ग में नहीं। मुक्ति वैकुण्ठ या गोलोक की नहीं, सहचरी भाव से युगल की नित्य लीला में साक्षी-सेवा है।`}
        en={`Rādhāvallabhī narrative: in the midst of rāsa, Śrī Rādhā gave her flute to Lalitā so that this flute might spread nitya-vihāra. That flute appeared as Hita Harivaṃśa at Baad.

While he dwelt at Devban, Śrī Rādhā herself bestowed the stamp “Hita” — hence the name Hita Harivaṃśa. The initiation-mantra too is held to come from her.

He lived as a householder; sannyāsa is not praised on this path. Liberation is not Vaikuṇṭha or Goloka, but witnessing service as a sakhī in the Couple’s eternal play.`}
      />
    </SlideShell>
  );
}

export function WorksSlide() {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>वाणी</Kicker>
      <Title hi="चार ग्रंथ, दो पत्र" en="Four works, two letters" />
      <Divider className="my-6" />
      <div className="grid gap-4 sm:grid-cols-2">
        {WORKS.map((w) => (
          <div
            key={w.title}
            className="flex flex-col rounded-lg border border-line bg-surface-elevated/70 p-5"
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-dev text-xl text-ink">{w.title}</p>
              <span className="font-ui shrink-0 text-[0.68rem] font-medium tracking-wider text-accent-ink uppercase">
                {w.n}
              </span>
            </div>
            <p className="font-display text-sm text-ink-muted italic">{w.titleEn}</p>
            <p className="font-dev mt-3 text-[0.94rem] leading-[1.8] text-ink-soft">{w.about}</p>
            <p className="font-ui mt-auto pt-3 text-[0.68rem] tracking-widest text-ink-muted uppercase">
              {w.lang}
            </p>
          </div>
        ))}
      </div>
      <p className="font-body mt-6 text-sm text-ink-muted italic">
        Two Braj-bhāṣā letters to the disciple Viṭṭhaladāsa of Junagadh also survive.
      </p>
    </SlideShell>
  );
}

export function SampradayaSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>सम्प्रदाय</Kicker>
      <Title hi="राधावल्लभ : राधा ही परब्रह्म" en="Rādhāvallabha: Rādhā as the Supreme" />
      <Divider className="my-6" />
      <HiEn
        lang={lang}
        className="border-l-2 border-accent/60 pl-5 sm:pl-7"
        hi={`यह कृष्णोपासना से जुड़ा मार्ग है, पर केन्द्र श्री राधा हैं — पूर्ण आश्रय स्वरूप। कृष्ण उनके परम सेवक और वल्लभ हैं। चार वैष्णव सम्प्रदायों से स्वतंत्र रहना, दार्शनिक टीकाएँ न लिखना, शुद्ध प्रेम-भक्ति — ये विशेषताएँ हैं।

समाज-गान: ध्रुपद-धमार शैली में ब्रज पदों का सामूहिक कीर्तन। भाषा स्वयं ब्रज — पृथ्वी और नित्य धाम दोनों की वाणी।

मंदिर में श्री राधा की मूर्ति नहीं; कृष्ण के साथ खाली गादी (गद्दी-सेवा) उनकी अचिन्त्य उपस्थिति है।`}
        en={`A Kṛṣṇaite path whose centre is Śrī Rādhā — the complete refuge. Kṛṣṇa is her foremost servant and vallabha (beloved). Independence from the four classical Vaiṣṇava sampradāyas, refusal of philosophical commentaries, and pure prema-bhakti are hallmarks.

Samāj-gāyan: collective kīrtan of Braj hymns in dhrupad-dhamār. Braj-bhāṣā itself is the sacred tongue of both earthly and eternal Vrindavan.

There is no image of Rādhā in the temple; an empty throne (gaddī-sevā) beside Kṛṣṇa marks her unthinkable presence.`}
      />
    </SlideShell>
  );
}

export function TempleSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-5xl" center>
      <div className="grid items-center gap-7 md:grid-cols-2 md:gap-10">
        <figure className="overflow-hidden rounded-lg border border-line bg-surface-tint">
          <img
            src="/art/temple.jpg" loading="lazy" decoding="async"
            alt="राधावल्लभ मंदिर भाव"
            className="aspect-[4/3] w-full object-cover md:aspect-[4/4.2]"
          />
        </figure>
        <div>
          <Kicker>धाम</Kicker>
          <Title hi="श्री राधावल्लभ लाल, वृंदावन" en="Śrī Rādhāvallabh Lāl, Vrindavan" />
          <Divider className="my-5" />
          <HiEn
            lang={lang}
            hi={`विग्रह आत्मादेव ब्राह्मण से प्राप्त कर यमुना-तट «ऊँची ठौर / मदन तीर» पर स्थापित। प्राचीन हित मंदिर लाल बलुआ पत्थर में १५८५ ई. के आसपास — सोलहवीं शताब्दी की प्रारंभिक मिश्र शैली का अन्तिम उदाहरण। अष्टयाम सेवा हित जी की देन है।`}
            en={`The vigraha, received from Ātmakadeva Brāhmaṇa, was installed at Ūnchī Thaur / Madan Tīr on the Yamunā. The old Hit Mandir in red sandstone (c. 1585 CE) is among the last examples of early sixteenth-century eclectic style. Aṣṭayāma sevā is Hita-jī’s gift.`}
          />
        </div>
      </div>
    </SlideShell>
  );
}

export function WhatSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>ग्रंथ</Kicker>
      <Title hi="हित चौरासी क्या है" en="What is Hita-Caurāsī" />
      <Divider className="my-6" />
      <HiEn
        lang={lang}
        className="border-l-2 border-accent/60 pl-5 sm:pl-7"
        hi={`ब्रजभाषा के ८४ पदों का संग्रह — राधावल्लभ सम्प्रदाय का मेरुदंड। वर्ण्य: राधा-कृष्ण का अनन्य प्रेम, नित्य विहार, रासलीला, मान, विरह, वृंदावन और सहचरी भाव।

पद १ में ही तत्सुखी प्रेम: «जोई जोई प्यारौ करै सोई मोहि भावै» — प्रिया-प्रियतम एक-दूसरे में लीन। Rupert Snell की आलोचनात्मक संस्करण The Eighty-four Hymns of Hita Harivaṃśa (1991) विद्वत् जगत् का मानक पाठ है।`}
        en={`A cycle of 84 Braj-bhāṣā padas — the backbone of the Rādhāvallabha Sampradāya. Its subjects: exclusive love of Rādhā-Kṛṣṇa, eternal play, rāsa, pride, separation, Vrindavan, and sakhī-bhāva.

Pada 1 already states tat-sukhī love: “whatever the Beloved does, that I love” — the pair dissolved in each other. Rupert Snell’s critical edition The Eighty-four Hymns of Hita Harivaṃśa (1991) is the scholarly standard.`}
      />
    </SlideShell>
  );
}

export function EightyFourSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>संख्या</Kicker>
      <Title hi="चौरासी क्यों" en="Why eighty-four" />
      <Divider className="my-6" />
      <div className="grid items-start gap-7 md:grid-cols-[auto_1fr]">
        <div className="flex items-baseline gap-2 md:flex-col md:items-center md:pr-4">
          <span className="font-display text-6xl font-medium tracking-tight text-accent md:text-7xl">
            84
          </span>
          <span className="font-ui text-[0.68rem] tracking-[0.22em] text-ink-muted uppercase">
            14 राग · 7 दिन
          </span>
        </div>
        <HiEn
          lang={lang}
          hi={`हिन्दू परंपरा में ८४ पूर्णता का अंक है — चौरासी लाख योनियाँ, पृथ्वी के चौरासी कोस का भ्रमण। फलस्तुति स्पष्ट कहती है: चौरासी पढ़ने-सुनने से «चौरासी भ्रमन» छूटकर युगल किशोर दिखते हैं।

यह योग-संख्या मात्र नहीं; प्रत्येक पद एक रसात्मक द्वार है। १४ रागों में बँटे ८४ पद नित्य पाठ के सप्ताह-क्रम से भी गाये जाते हैं (१२ पद × ७ दिन)।`}
          en={`In Hindu usage 84 is a number of completeness — 8.4 million wombs, the eighty-four kos of earthly wandering. The phala-stuti says plainly: those who read and hear Chaurasi are freed from “chaurasi bhraman” and behold the Twin Kishoras.

It is not a mere sum; each pada is a door of rasa. The 84, set in 14 rāgas, are also sung in a weekly recitation (12 padas × 7 days).`}
        />
      </div>
    </SlideShell>
  );
}

export function RaagsOverviewSlide() {
  const setIndex = useDeck((s) => s.setIndex);
  return (
    <SlideShell maxWidth="max-w-5xl" center>
      <Kicker>संगीत</Kicker>
      <Title hi="चौदह राग, चौरासी पद" en="Fourteen rāgas, eighty-four padas" />
      <p className="font-ui mt-1 text-xs text-ink-muted">
        Select any rāga to open its first pada
      </p>
      <Divider className="my-5" />
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
        {RAAG_COUNTS.map((r) => (
          <button
            key={r.raag}
            type="button"
            onClick={() => setIndex(PADA_START + r.from - 1)}
            className="group rounded-lg border border-line bg-surface-elevated/70 px-3.5 py-3 text-left transition-colors hover:border-line-strong hover:bg-surface-tint"
          >
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-dev text-base text-ink group-hover:text-accent-ink">{r.raag}</p>
              <span className="font-ui text-[0.68rem] font-medium tabular-nums text-accent-ink">
                {r.count}
              </span>
            </div>
            <p className="font-display text-xs text-ink-muted italic">{r.raagEn}</p>
            <p className="font-dev mt-1 text-[0.72rem] text-ink-muted">
              पद {r.from}–{r.to}
            </p>
          </button>
        ))}
      </div>
    </SlideShell>
  );
}

export function ReciteSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>नित्य पाठ</Kicker>
      <Title hi="पढ़ें-सुनें निशि-भोर" en="Read and hear, night and dawn" />
      <Divider className="my-6" />
      <HiEn
        lang={lang}
        className="border-l-2 border-accent/60 pl-5 sm:pl-7"
        hi={`पूरा पाठ लगभग एक घंटे का है। आरम्भ में साप्ताहिक क्रम: प्रतिदिन १२ पद, सात दिन में एक चौरासी। समाज-गान में ध्रुपद-धमार ताल और पारंपरिक राग से गाया जाता है।

पाठ के अन्त में फलस्तुति, राग-संख्या और अष्टसखी जयकारा। भाव: सहचरी बन युगल की कुंज-सेवा — नाम-जप और तर्क से ऊपर, प्रेम का अनुभव।`}
        en={`A full recitation is about an hour. A weekly path: twelve padas a day, one Chaurasi in seven days. In samāj-gāyan it is sung in dhrupad-dhamār tālas and the traditional rāgas.

After the padas come phala-stuti, rāga-count, and the eight-sakhī jaykārā. The bhāva: become a companion and serve the Couple in the kunja — above nāma-japa and argument, the taste of love.`}
      />
    </SlideShell>
  );
}

export function MangalSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>मंगलाचरण</Kicker>
      <Title hi="निगम-अगोचर बात" en="Beyond the Vedas" />
      <Divider className="my-5" />
      <p className="verse-dev verse-scaled border-l-2 border-accent/60 pl-5 text-ink sm:pl-7">
        {MANGAL.original}
      </p>
      <div className="mt-6 rounded-lg border border-line bg-surface-tint/65 p-5 sm:p-6">
        <HiEn lang={lang} hi={MANGAL.meaningHi} en={MANGAL.meaningEn} />
      </div>
      <p className="font-body mt-4 text-xs leading-relaxed text-ink-muted italic">
        {lang === "en" ? MANGAL.noteEn : MANGAL.noteHi}
      </p>
    </SlideShell>
  );
}

export function PadaSlide({ n, lang }: { n: number; lang: Lang }) {
  const pada = PADAS[n - 1];
  if (!pada) return null;
  const hasSceneArt = pada.art && pada.art !== "manuscript";

  return (
    <SlideShell maxWidth="max-w-5xl" innerClassName="gap-5">
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="font-ui text-[0.7rem] font-medium tracking-[0.22em] text-accent-ink uppercase">
            पद {pada.n} / ८४ · {pada.raag} · {pada.raagEn}
          </p>
          <h2 className="font-dev mt-1 text-balance text-2xl leading-snug text-ink sm:text-[1.75rem]">
            {pada.theme}
          </h2>
        </div>
        <span className="font-dev rounded-full border border-line-strong/60 bg-accent-soft/70 px-3.5 py-1 text-xs text-accent-ink">
          {pada.raagMood}
        </span>
      </header>

      <Divider />

      <div className="grid min-h-0 flex-1 items-start gap-7 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* Left folio column: Original Braj verse */}
        <section className="flex flex-col">
          <p className="font-ui mb-3 text-[0.65rem] font-medium tracking-[0.24em] text-ink-muted uppercase">
            मूल · Braj
          </p>
          <div className="border-l-2 border-accent/65 pl-5 sm:pl-6">
            <p className="verse-dev verse-scaled text-ink">{pada.original}</p>
          </div>
          {hasSceneArt ? (
            <figure className="mt-6 hidden overflow-hidden rounded-lg border border-line bg-surface-tint sm:block">
              <img
                src={`/art/${pada.art}.jpg`}
                alt={pada.theme}
                className="h-28 w-full object-cover object-center opacity-95 md:h-32"
              />
            </figure>
          ) : null}
        </section>

        {/* Right folio column: Meaning */}
        <section className="rounded-lg border border-line bg-surface-tint/65 p-5 sm:p-6">
          <p className="font-ui mb-3 text-[0.65rem] font-medium tracking-[0.24em] text-ink-muted uppercase">
            अर्थ · Meaning
          </p>
          <HiEn lang={lang} hi={pada.meaningHi} en={pada.meaningEn} />
        </section>
      </div>
    </SlideShell>
  );
}

export function FalSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-5xl" innerClassName="gap-5">
      <div>
        <Kicker>फलस्तुति</Kicker>
        <Title hi="पढ़ें-सुनै निशि-भोर" en="The fruit of recitation" />
      </div>
      <Divider />
      <div className="space-y-5">
        {FAL_STUTI.map((f) => (
          <div
            key={f.n}
            className="grid gap-5 rounded-lg border border-line bg-surface-elevated/60 p-5 sm:p-6 lg:grid-cols-2 lg:gap-8"
          >
            <p className="verse-dev prose-dev-scaled border-l-2 border-accent/60 pl-4 text-ink">
              {f.original}
            </p>
            <HiEn lang={lang} hi={f.meaningHi} en={f.meaningEn} />
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

export function SankhyaSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>राग संख्या</Kicker>
      <Title hi="हितजू की वाणी चौदह राग में" en="Hit-jī’s speech in fourteen rāgas" />
      <Divider className="my-5" />
      <p className="verse-dev verse-scaled border-l-2 border-accent/60 pl-5 text-ink sm:pl-7">
        {RAAG_SANKHYA.original}
      </p>
      <div className="mt-6 rounded-lg border border-line bg-surface-tint/65 p-5 sm:p-6">
        <HiEn lang={lang} hi={RAAG_SANKHYA.meaningHi} en={RAAG_SANKHYA.meaningEn} />
      </div>
    </SlideShell>
  );
}

export function SakhisSlide() {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>जयकारा</Kicker>
      <Title hi="अष्ट सखी और सहचरी वृंद" en="The eight sakhīs and the companion-host" />
      <Divider className="my-6" />
      <ul className="grid gap-2.5 sm:grid-cols-2">
        {JAYKARA.map((j, i) => (
          <li
            key={j}
            className={`flex items-center gap-3 rounded-lg border border-line bg-surface-elevated/70 px-4 py-3.5 ${
              i === JAYKARA.length - 1 ? "sm:col-span-2 sm:justify-center border-line-strong/60 bg-accent-soft/60" : ""
            }`}
          >
            <LotusGlyph className="size-3.5 shrink-0 text-accent" />
            <span className="font-dev text-base text-ink">{j}</span>
          </li>
        ))}
      </ul>
    </SlideShell>
  );
}

export function ScholarSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell maxWidth="max-w-4xl" center>
      <Kicker>विशेष</Kicker>
      <Title hi="अतिरिक्त तथ्य" en="Further notes" />
      <Divider className="my-6" />
      <HiEn
        lang={lang}
        className="border-l-2 border-accent/60 pl-5 sm:pl-7"
        hi={`· भाषा: साहित्यिक ब्रज, १६वीं शताब्दी का माधुर्य-काव्य। जयदेव के गीतगोविन्द की परंपरा से निकट, पर राधा को परा शक्ति मानने में मौलिक।

· शिष्य-परंपरा में मीराबाई के भाई जैमल राठौड़ का नाम आता है।

· पदों का क्रम पारंपरिक नित्यपाठ का है। राग-आवंटन राग-संख्या के श्लोक के अनुसार क्रमशः लगाया गया है।

· शृंगार वर्णन निकुंज के नित्य विहार का है — लौकिक काम नहीं, रसिकों का माधुर्य रस। अर्थ पारंपरिक भाष्य की गरिमा से दिए गए हैं।`}
        en={`· Language: literary Braj, sixteenth-century mādhurya poetry. Near Jayadeva’s Gīta-govinda, original in taking Rādhā as the supreme.

· Among disciples, Jaimal Rathore — brother of Mīrābāī — is named.

· Pada order follows traditional nityapāṭha. Rāga assignment follows the rāga-sankhyā verse in sequence.

· Śṛṅgāra here is nitya-vihāra in the nikunja — not worldly desire, but the rasikas’ mādhurya. Meanings keep the dignity of traditional commentary.`}
      />
    </SlideShell>
  );
}

export function CloseSlide() {
  const setIndex = useDeck((s) => s.setIndex);
  return (
    <article className="slide-print slide-enter folio-card relative mx-auto h-full w-full max-w-[78rem] overflow-hidden rounded-xl bg-[#1a1510]">
      <img
        src="/art/raslila.jpg" loading="lazy" decoding="async"
        alt="रासलीला"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div
        className="absolute inset-0"
        style={{ background: "rgba(22, 17, 13, 0.72)" }}
      />
      <div className="pointer-events-none absolute inset-3 rounded-lg border border-[#dfa04b]/30 sm:inset-4" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <LotusGlyph className="mb-5 size-7 text-[#dfa04b]/85" />
        <p className="font-dev text-xl text-[#f3ece1] sm:text-2xl md:text-3xl">
          जय जय श्री गोस्वामी श्री हित हरिवंशचन्द्र विरचिता
        </p>
        <p className="font-dev mt-3 text-3xl text-[#dfa04b] sm:text-4xl">
          श्री हित चौरासी जू की जय
        </p>
        <div className="my-6 flex w-36 items-center gap-3 text-[#dfa04b]/70">
          <span className="h-px flex-1 bg-[#dfa04b]/45" />
          <span className="size-1.5 rotate-45 border border-[#dfa04b]" />
          <span className="h-px flex-1 bg-[#dfa04b]/45" />
        </div>
        <p className="font-display text-lg text-[#f3ece1]/85 italic">
          जय श्री राधे · जय श्री हित हरिवंश
        </p>
        <button
          type="button"
          onClick={() => setIndex(0)}
          className="no-print font-ui mt-8 inline-flex h-10 items-center gap-2 rounded-full border border-[#f3ece1]/30 bg-[#1a1510]/45 px-5 text-xs font-medium tracking-wide text-[#f3ece1] transition-colors hover:border-[#dfa04b]/80 hover:text-[#ebb86d]"
        >
          <RotateCcw className="size-3.5" />
          <span>आवरण पर लौटें · Back to Cover</span>
        </button>
      </div>
    </article>
  );
}

function Kicker({ children }: { children: string }) {
  return (
    <p className="font-ui text-[0.7rem] font-medium tracking-[0.26em] text-accent-ink uppercase">
      {children}
    </p>
  );
}

function Title({ hi, en }: { hi: string; en: string }) {
  return (
    <>
      <h2 className="font-dev mt-1.5 text-balance text-2xl leading-snug text-ink sm:text-3xl">
        {hi}
      </h2>
      <p className="font-display mt-0.5 text-base text-ink-muted italic sm:text-lg">{en}</p>
    </>
  );
}
