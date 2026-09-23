import { PADAS, RAAG_COUNTS } from "@/data/padas";
import { FAL_STUTI, JAYKARA, MANGAL, RAAG_SANKHYA, WORKS } from "@/data/extras";
import { INTRO_COUNT, PADA_START, SLIDES } from "@/data/slides";
import { useDeck, type Lang } from "@/lib/store";
import { Divider } from "./ornament";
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
        <p className="verse-dev text-[0.98rem] leading-relaxed text-ink md:text-[1.05rem]">{hi}</p>
      ) : null}
      {lang !== "hi" ? (
        <p
          className={`font-body text-[0.92rem] leading-relaxed text-ink-soft md:text-[0.98rem] ${lang === "both" ? "mt-3" : ""}`}
        >
          {en}
        </p>
      ) : null}
    </div>
  );
}

export function CoverSlide() {
  return (
    <article className="slide-print relative h-full overflow-hidden bg-crimson-deep">
      <img
        src="/art/cover-yugal.jpg"
        alt="श्री राधा-कृष्ण युगल, वृंदावन निकुंज"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-t from-crimson-deep via-crimson-deep/55 to-crimson-deep/20" />
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-16 text-center sm:pb-20">
        <p className="font-display text-[0.72rem] tracking-[0.42em] text-gold uppercase">
          श्री राधावल्लभ सम्प्रदाय
        </p>
        <h1 className="font-dev mt-3 text-balance text-4xl text-parchment sm:text-5xl md:text-6xl">
          श्री हित चौरासी
        </h1>
        <p className="font-display mt-2 text-xl text-gold italic sm:text-2xl">Hita-Caurāsī</p>
        <Divider />
        <p className="font-dev mt-3 max-w-xl text-parchment/90">
          श्री हित हरिवंश चन्द्र महाप्रभु विरचित · ८४ दिव्य पद · ब्रजभाषा
        </p>
        <p className="font-body mt-1 text-sm text-parchment/70">
          Eighty-four hymns of nitya-vihāra rasa · Vrindavan
        </p>
      </div>
    </article>
  );
}

export function HowToSlide() {
  const items = [
    ["← →", "अगला / पिछला पन्ना · Next / previous"],
    ["अनुक्रम", "किसी पद या अध्याय पर सीधे जाएँ"],
    ["भाषा", "हिन्दी · English · दोनों"],
    ["छूना / स्वाइप", "मोबाइल पर बाएँ-दाएँ सरकाएँ"],
  ];
  return (
    <SlideShell>
      <Kicker>पाठ-विधि</Kicker>
      <Title hi="यह प्रस्तुति कैसे पढ़ें" en="How to move through the recitation" />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {items.map(([k, v]) => (
          <li key={k} className="rounded-lg border border-gold/30 bg-cream/60 p-4">
            <p className="font-display text-lg text-crimson">{k}</p>
            <p className="font-body mt-1 text-sm text-ink-soft">{v}</p>
          </li>
        ))}
      </ul>
      <p className="font-dev mt-8 text-ink-soft">
        प्रत्येक पद मूल ब्रज, हिन्दी भावार्थ और अंग्रेज़ी अर्थ के साथ एक पूर्ण पन्ने पर है — कुल{" "}
        {SLIDES.length} पन्ने, जिनमें सभी ८४ पद सम्मिलित हैं।
      </p>
    </SlideShell>
  );
}

export function TocSlide() {
  const setIndex = useDeck((s) => s.setIndex);
  const chapters = [
    [3, "जीवन परिचय"],
    [8, "हित चौरासी परिचय"],
    [12, "मंगलाचरण"],
    [PADA_START, "पद १–८४"],
    [PADA_START + 84, "फलस्तुति एवं राग"],
  ] as const;
  return (
    <SlideShell>
      <Kicker>अनुक्रम</Kicker>
      <Title hi="ग्रंथ के द्वार" en="Doors into the book" />
      <div className="mt-6 grid gap-2 sm:grid-cols-2">
        {chapters.map(([idx, label]) => (
          <button
            key={label}
            type="button"
            onClick={() => setIndex(idx)}
            className="flex items-center justify-between rounded-md border border-gold/25 bg-cream/50 px-4 py-3 text-left hover:border-gold/60"
          >
            <span className="font-dev text-ink">{label}</span>
            <span className="font-display text-gold">{String(idx + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
      <p className="font-body mt-6 text-sm text-ink-soft">
        Intro slides {INTRO_COUNT} · Padas 84 · Closing {SLIDES.length - INTRO_COUNT - 84} · Total{" "}
        {SLIDES.length}
      </p>
    </SlideShell>
  );
}

export function BioSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>प्रणेता</Kicker>
      <Title hi="श्री हित हरिवंश चन्द्र महाप्रभु" en="Śrī Hita Harivaṃśa Chandra Mahāprabhu" />
      <div className="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
        <HiEn
          lang={lang}
          hi={`जन्म वैशाख शुक्ल एकादशी (योगिनी एकादशी), सोमवार, ग्राम बाद (मथुरा के निकट)। पिता व्यास मिश्र — देवबंद (सहारनपुर) के गौड़ ब्राह्मण, राजज्योतिष; माता तारा रानी। पत्नी रुक्मिणी।

सम्प्रदाय की परंपरा विक्रम संवत् १५३० (लगभग १४७३ ई.) मानती है। अनेक आधुनिक संदर्भ १५०२–१५५२ ई. देते हैं। दोनों तिथियाँ प्रचलित हैं; स्थान और तिथि-पर्व निर्विवाद हैं।

१५३५ के आसपास वृंदावन में राधावल्लभ सम्प्रदाय की स्थापना। रसिकों में इन्हें श्रीकृष्ण की वंशी का अवतार माना जाता है; गुरु स्वयं श्री राधा हैं।`}
          en={`Born on Vaiśākha śukla ekādaśī (Yoginī Ekādaśī), a Monday, in the village of Baad near Mathura. Father Vyāsa Miśra — a Gauḍa Brāhmaṇa of Deoband (Saharanpur), court astrologer; mother Tārā Rāṇī. Spouse Rukmiṇī.

The sampradāya tradition holds Vikrama Saṃvat 1530 (c. 1473 CE). Many modern references give 1502–1552 CE. Both dates circulate; place and lunar tithi are undisputed.

Around 1535 he founded the Rādhāvallabha Sampradāya at Vrindavan. Rasikas regard him as the descent of Kṛṣṇa’s flute; his guru is Śrī Rādhā herself.`}
        />
        <img
          src="/art/temple.jpg"
          alt="वृंदावन मंदिर प्रांगण"
          className="h-48 w-full rounded-lg object-cover md:h-full"
        />
      </div>
    </SlideShell>
  );
}

export function AvatarSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>स्वरूप</Kicker>
      <Title hi="वंशी-अवतार और रसोपासना" en="The flute’s descent and worship of rasa" />
      <HiEn
        lang={lang}
        className="mt-6"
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
    <SlideShell>
      <Kicker>वाणी</Kicker>
      <Title hi="चार ग्रंथ, दो पत्र" en="Four works, two letters" />
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {WORKS.map((w) => (
          <div key={w.title} className="rounded-lg border border-gold/30 bg-cream/50 p-4">
            <p className="font-dev text-lg text-crimson">{w.title}</p>
            <p className="font-display text-sm text-gold italic">{w.titleEn}</p>
            <p className="font-body mt-2 text-xs tracking-wide text-ink-soft uppercase">
              {w.lang} · {w.n}
            </p>
            <p className="font-dev mt-2 text-sm text-ink">{w.about}</p>
          </div>
        ))}
      </div>
      <p className="font-body mt-4 text-sm text-ink-soft">
        Two Braj-bhāṣā letters to the disciple Viṭṭhaladāsa of Junagadh also survive.
      </p>
    </SlideShell>
  );
}

export function SampradayaSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>सम्प्रदाय</Kicker>
      <Title hi="राधावल्लभ : राधा ही परब्रह्म" en="Rādhāvallabha: Rādhā as the Supreme" />
      <HiEn
        lang={lang}
        className="mt-6"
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
    <SlideShell innerClassName="!p-0">
      <div className="grid h-full min-h-0 md:grid-cols-2">
        <img src="/art/temple.jpg" alt="राधावल्लभ मंदिर भाव" className="h-52 w-full object-cover md:h-full" />
        <div className="flex flex-col justify-center px-6 py-8 sm:px-10">
          <Kicker>धाम</Kicker>
          <Title hi="श्री राधावल्लभ लाल, वृंदावन" en="Śrī Rādhāvallabh Lāl, Vrindavan" />
          <HiEn
            lang={lang}
            className="mt-4"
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
    <SlideShell>
      <Kicker>ग्रंथ</Kicker>
      <Title hi="हित चौरासी क्या है" en="What is Hita-Caurāsī" />
      <HiEn
        lang={lang}
        className="mt-6"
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
    <SlideShell>
      <Kicker>संख्या</Kicker>
      <Title hi="चौरासी क्यों" en="Why eighty-four" />
      <HiEn
        lang={lang}
        className="mt-6"
        hi={`हिन्दू परंपरा में ८४ पूर्णता का अंक है — चौरासी लाख योनियाँ, पृथ्वी के चौरासी कोस का भ्रमण। फलस्तुति स्पष्ट कहती है: चौरासी पढ़ने-सुनने से «चौरासी भ्रमन» छूटकर युगल किशोर दिखते हैं।

यह योग-संख्या मात्र नहीं; प्रत्येक पद एक रसात्मक द्वार है। १४ रागों में बँटे ८४ पद नित्य पाठ के सप्ताह-क्रम से भी गाये जाते हैं (१२ पद × ७ दिन)।`}
        en={`In Hindu usage 84 is a number of completeness — 8.4 million wombs, the eighty-four kos of earthly wandering. The phala-stuti says plainly: those who read and hear Chaurasi are freed from “chaurasi bhraman” and behold the Twin Kishoras.

It is not a mere sum; each pada is a door of rasa. The 84, set in 14 rāgas, are also sung in a weekly recitation (12 padas × 7 days).`}
      />
    </SlideShell>
  );
}

export function RaagsOverviewSlide() {
  return (
    <SlideShell>
      <Kicker>संगीत</Kicker>
      <Title hi="चौदह राग, चौरासी पद" en="Fourteen rāgas, eighty-four padas" />
      <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
        {RAAG_COUNTS.map((r) => (
          <div key={r.raag} className="rounded-md border border-gold/25 bg-cream/40 px-3 py-2">
            <p className="font-dev text-crimson">{r.raag}</p>
            <p className="font-display text-xs text-gold italic">{r.raagEn}</p>
            <p className="font-body mt-1 text-xs text-ink-soft">
              पद {r.from}–{r.to} · {r.count}
            </p>
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

export function ReciteSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>नित्य पाठ</Kicker>
      <Title hi="पढ़ें-सुनें निशि-भोर" en="Read and hear, night and dawn" />
      <HiEn
        lang={lang}
        className="mt-6"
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
    <SlideShell>
      <Kicker>मंगलाचरण</Kicker>
      <Title hi="निगम-अगोचर बात" en="Beyond the Vedas" />
      <p className="verse-dev mt-5 text-lg text-crimson md:text-xl">{MANGAL.original}</p>
      <Divider />
      <HiEn lang={lang} className="mt-4" hi={MANGAL.meaningHi} en={MANGAL.meaningEn} />
      <p className="font-body mt-4 text-xs text-ink-soft">
        {lang === "en" ? MANGAL.noteEn : MANGAL.noteHi}
      </p>
    </SlideShell>
  );
}

export function PadaSlide({ n, lang }: { n: number; lang: Lang }) {
  const pada = PADAS[n - 1];
  if (!pada) return null;
  return (
    <SlideShell innerClassName="gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-display text-[0.7rem] tracking-[0.32em] text-gold uppercase">
            पद {pada.n} / ८४ · {pada.raag} · {pada.raagEn}
          </p>
          <h2 className="font-dev text-xl text-crimson md:text-2xl">{pada.theme}</h2>
        </div>
        <span className="font-display rounded-full border border-gold/40 px-3 py-1 text-xs text-gold">
          {pada.raagMood}
        </span>
      </div>
      <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="rounded-lg border border-gold/25 bg-cream/70 p-4">
          <p className="font-display mb-2 text-[0.65rem] tracking-[0.28em] text-gold uppercase">
            मूल · Braj
          </p>
          <p className="verse-dev text-[1.02rem] text-ink md:text-[1.12rem]">{pada.original}</p>
        </div>
        <div className="rounded-lg border border-crimson/10 bg-parchment-deep/40 p-4">
          <p className="font-display mb-2 text-[0.65rem] tracking-[0.28em] text-gold uppercase">
            अर्थ · Meaning
          </p>
          <HiEn lang={lang} hi={pada.meaningHi} en={pada.meaningEn} />
        </div>
      </div>
    </SlideShell>
  );
}

export function FalSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>फलस्तुति</Kicker>
      <Title hi="पढ़ें-सुनै निशि-भोर" en="The fruit of recitation" />
      <div className="mt-4 space-y-5">
        {FAL_STUTI.map((f) => (
          <div key={f.n} className="rounded-lg border border-gold/25 bg-cream/50 p-4">
            <p className="verse-dev text-crimson">{f.original}</p>
            <HiEn lang={lang} className="mt-3" hi={f.meaningHi} en={f.meaningEn} />
          </div>
        ))}
      </div>
    </SlideShell>
  );
}

export function SankhyaSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>राग संख्या</Kicker>
      <Title hi="हितजू की वाणी चौदह राग में" en="Hit-jī’s speech in fourteen rāgas" />
      <p className="verse-dev mt-5 text-lg text-crimson">{RAAG_SANKHYA.original}</p>
      <Divider />
      <HiEn lang={lang} className="mt-4" hi={RAAG_SANKHYA.meaningHi} en={RAAG_SANKHYA.meaningEn} />
    </SlideShell>
  );
}

export function SakhisSlide() {
  return (
    <SlideShell>
      <Kicker>जयकारा</Kicker>
      <Title hi="अष्ट सखी और सहचरी वृंद" en="The eight sakhīs and the companion-host" />
      <ul className="mt-6 grid gap-2 sm:grid-cols-2">
        {JAYKARA.map((j) => (
          <li
            key={j}
            className="font-dev rounded-md border border-gold/25 bg-cream/50 px-4 py-3 text-crimson"
          >
            {j}
          </li>
        ))}
      </ul>
    </SlideShell>
  );
}

export function ScholarSlide({ lang }: { lang: Lang }) {
  return (
    <SlideShell>
      <Kicker>विशेष</Kicker>
      <Title hi="अतिरिक्त तथ्य" en="Further notes" />
      <HiEn
        lang={lang}
        className="mt-6"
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
  return (
    <article className="slide-print relative h-full overflow-hidden bg-crimson-deep">
      <img
        src="/art/raslila.jpg"
        alt="रासलीला"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-crimson-deep/70" />
      <div className="relative flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="font-dev text-2xl text-parchment md:text-3xl">
          जय जय श्री गोस्वामी श्री हित हरिवंशचन्द्र विरचिता
        </p>
        <p className="font-dev mt-2 text-3xl text-gold md:text-4xl">श्री हित चौरासी जू की जय</p>
        <p className="font-display mt-6 text-parchment/80 italic">जय श्री राधे · जय श्री हित हरिवंश</p>
      </div>
    </article>
  );
}

function Kicker({ children }: { children: string }) {
  return (
    <p className="font-display text-[0.7rem] tracking-[0.38em] text-gold uppercase">{children}</p>
  );
}

function Title({ hi, en }: { hi: string; en: string }) {
  return (
    <>
      <h2 className="font-dev mt-1 text-balance text-2xl text-crimson md:text-3xl">{hi}</h2>
      <p className="font-display text-base text-ink-soft italic">{en}</p>
    </>
  );
}
