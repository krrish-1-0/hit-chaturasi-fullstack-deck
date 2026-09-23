export type Pada = {
  n: number;
  raag: string;
  raagEn: string;
  raagMood: string;
  theme: string;
  original: string;
  meaningHi: string;
  meaningEn: string;
  art: string;
};

export const PADAS: Pada[] = [
  {
    n: 1,
    raag: "विभास",
    raagEn: "Vibhās",
    raagMood: "प्रातः मिलन, युगल चिह्न",
    theme: "तत्सुखी प्रेम-तत्त्व",
    original: `जोई-जोई प्यारौ करै सोई मोहि भावै,
भावै मोहि जोई सोई-सोई करैं प्यारे ।
मोकों तौ भावती ठौर प्यारे के नैंनन में,
प्यारौ भयौ चाहै मेरे नैंनन के तारे ॥
मेरे तन मन प्राण हूँ ते प्रीतम प्रिय,
अपने कोटिक प्राण प्रीतम मोसों हारे ।
(जै श्री) हित हरिवंश हंस-हंसिनी साँवल-गौर,
कहौ कौन करै जल-तरंगनि न्यारे`,
    meaningHi: `श्रीराधा का परम प्रेम-सिद्धान्त: जो कुछ प्यारे को भाए, वही मुझे भाता है; जो मुझे प्रिय है, वही प्यारे करते हैं। मेरी सच्ची ठौर उनके नेत्रों में है, और वे मेरे नेत्र-तार बनना चाहते हैं। तन-मन-प्राण से भी प्रियतम अधिक प्रिय हैं; उन्होंने कोटि प्राण मेरे लिए न्योछावर कर दिए। हित हरिवंश कहते हैं—साँवले-गोरे युगल हंस-हंसिनी जैसे हैं; जल की तरंगों को कौन अलग कर सकता है?`,
    meaningEn: `Radha’s supreme love-doctrine (tat-sukhī prema): whatever my Beloved likes, that I love; whatever I love, that He does. My true abode is in His eyes; He longs to be the star of mine. He is dearer than body, mind and life; He has given crores of lives for me. Hit Harivansh: the dark and fair couple are like a hamsa pair — who can separate waves from water?`,
    art: "cover-yugal",
  },
  {
    n: 2,
    raag: "विभास",
    raagEn: "Vibhās",
    raagMood: "प्रातः मिलन, युगल चिह्न",
    theme: "मान-भंग / मिलन",
    original: `प्यारे बोली भामिनी आजु नीकी जामिनी ।
भेंट नवीन मेघ सों दामिनी ॥
मोहन रसिक-राइरी माई, तासौं जु-
मान करै, ऐसी कौन कामिनी ।
(जै श्री) हित हरिवंश श्रवण सुनत प्यारी,
राधिका रवन सों मिली गज-गामिनी`,
    meaningHi: `सखी प्यारी राधा से कहती है—आज की जामिनी बड़ी सुन्दर है, नवीन मेघ से दामिनी का मिलन जैसा। मोहन रसिक-राय से मान करना किस कामिनी का स्वभाव है? हित हरिवंश: यह सुनते ही गजगामिनी राधिका अपने रसिक से मिल गईं।`,
    meaningEn: `A sakhi tells Radha: tonight is beautiful, like lightning meeting a fresh monsoon cloud. What heroine keeps pride against Mohan, king of rasikas? Hit Harivansh: hearing this, elephant-gaited Radhika went and met her Beloved.`,
    art: "cover-yugal",
  },
  {
    n: 3,
    raag: "विभास",
    raagEn: "Vibhās",
    raagMood: "प्रातः मिलन, युगल चिह्न",
    theme: "प्रातः विहार-चिह्न",
    original: `प्रात समय दोऊ रस लंपट,
सुरत-जुद्ध जय-जुत अति फूल ।
श्रम वारिज घनविन्दु वदन पर,
भूषण अंगहि अंग विकूल ॥
कछु रह्यौ तिलक शिथिल अलकावलि,
वदन कमल मानौं अलि भूल ।
(जै श्री) हित हरिवंश मदन-रंग रँगि रहे,
नैंन बैंन कटि शिथिल दुकूल`,
    meaningHi: `प्रात:काल दोनों रस-लंपट युगल सुरत-संग्राम में विजयी और अति प्रफुल्ल हैं। श्रम-कमल-बिन्दु मुख पर हैं, आभूषण अंग-अंग से विकल। तिलक शिथिल, अलकावलि बिखरी, मुख-कमल पर भ्रमर-सा भ्रम। नेत्र, वचन और कटि का दुकूल सब शिथिल—मदन-रंग में रंगे हुए।`,
    meaningEn: `At dawn both love-immersed Beloveds glow, victorious in the night’s rasa. Sweat-drops like lotus dew rest on their faces; ornaments hang disordered. The tilak has slipped, locks stray like bees around a lotus-face. Eyes, speech and waist-cloth are languid, dyed in the colour of Madana.`,
    art: "nikunj",
  },
  {
    n: 4,
    raag: "विभास",
    raagEn: "Vibhās",
    raagMood: "प्रातः मिलन, युगल चिह्न",
    theme: "प्रातः शृंगार-चिह्न",
    original: `आजु तौ जुवति तेरौ, वदन आनन्द भरयौ,
पिय के संगम के सूचत सुख चैंन ।
आलस-वलित बोल, सुरंग रँगे कपोल,
विथकित अरुण उनींदे दोऊ नैंन ॥
रुचिर तिलक-लेश, किरत कुसुम-केश,
सिर सीमंत भूषित मानौं तैं न।
करुणाकर उदार, राखत कछु न सार,
दसन-वसन लागत जब दैंन ॥
काहे कौं दुरत भीरु, पलटे प्रीतम चीर,
बस किये श्याम सिखै सत मैंन।
गलित उरसि माल, सिथिल किंकिनी जाल,
(जै श्री) हित हरिवंश लता-गृह सैंन`,
    meaningHi: `सखी कहती है—आज तुम्हारा वदन आनन्द से भरा है, पिय-संगम का सुख सूचित करता है। आलस-भरे बोल, रंगे कपोल, अरुण उनींदे नेत्र, कुसुम-केश, सीमन्त की शोभा। दसन-वसन जब स्पर्श करते हैं तब और कुछ सार नहीं रहता। श्याम ने तुम्हें वश किया। गलित वक्ष-माल, शिथिल किंकिणी—हित हरिवंश: लता-गृह की शय्या का यह रहस्य है।`,
    meaningEn: `A sakhi reads dawn’s signs: your face is filled with bliss, speaking the joy of union. Languid speech, flushed cheeks, drowsy crimson eyes, flower-strewn hair. When tooth meets lip nothing else remains. Shyama has won you. The garland has slipped, the waist-bells hang loose — Hit Harivansh: this is the bower-bed’s secret.`,
    art: "nikunj",
  },
  {
    n: 5,
    raag: "विभास",
    raagEn: "Vibhās",
    raagMood: "प्रातः मिलन, युगल चिह्न",
    theme: "लता-मंदिर प्रात",
    original: `आजु प्रभात लता-मंदिर में,
सुख बरसत अति हरषि युगल वर ।
गौर श्याम अभिराम रंगभरे,
लटकि-लटकि पग धरत अवनि पर ॥
कुच-कुमकुम रंजित मालावलि,
सुरत नाथ श्रीश्याम धाम धर ।
प्रिया प्रेम के अंक अलंकृत,
चित्रित चतुर-शिरोमणि निजकर ॥
दम्पति अति अनुराग मुदित कल,
गान करत मन हरत परस्पर ।
(जैश्री) हित हरिवंश प्रशंस-परायण,
गायन अलि सुर देत मधुर तर`,
    meaningHi: `आज प्रभात लता-मंदिर में युगल पर सुख बरस रहा है। गौर-श्याम रंग-भरे, लटकि-लटकि पग धरते हैं। कुमकुम-रंजित माला श्रीश्याम के वक्ष पर है, प्रिया ने प्रेम के अंक अपने कर से चित्रित किए। दम्पति परस्पर गाते-मन हरते हैं; भ्रमर मधुर सुर देते हैं।`,
    meaningEn: `At dawn in the vine-pavilion joy rains on the Couple. Fair and dark, colour-drenched, they step swaying. A kumkum-stained garland rests on Shyama; Priya has painted love-marks with her own hand. They sing to one another and steal each other’s hearts; bees give the sweet drone.`,
    art: "nikunj",
  },
  {
    n: 6,
    raag: "विभास",
    raagEn: "Vibhās",
    raagMood: "प्रातः मिलन, युगल चिह्न",
    theme: "चतुर प्रिया / मिलन-चिह्न",
    original: `कौन चतुर जुवती प्रिया, 
जाहि मिलत लाल चोर ह्वै रैन । 
दुरवत क्यौंऽव दुरै सुनि प्यारे, 
रंग में गहिले चैंन में नैन ॥ 
उर नख चंद्र विराने 
पट, अटपटे से बैन । 
(जै श्री) हित हरिवंश रसिक-
राधापति, प्रमथित मैन`,
    meaningHi: `कौन वह चतुर युवती प्रिया है जिससे लाल रात्रि में चोर बनकर मिलते हैं? प्यारे, अब छिपना कैसे छिपेगा—रंग में गहे, नेत्र चैन में डूबे, वक्ष पर नख-चंद्र, पट अस्त-व्यस्त, बैन अटपटे। हित हरिवंश: रसिक राधापति मदन को मथ डालते हैं।`,
    meaningEn: `Who is that clever beloved whom Lal meets by night like a thief? Beloved, how will you hide now — colour-caught, eyes at rest, nail-moons on the chest, clothes awry, speech tangled. Hit Harivansh: rasika Radhapati has churned Madana himself.`,
    art: "manuscript",
  },
  {
    n: 7,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "निकुंज केलि / प्रणय-कोप",
    original: `आजु निकुंज मंजु में खेलत, 
नवल किशोर नवीन किशोरी । 
अति अनुपम अनुराग परस्पर,
सुनि अभूत भूतल पर जोरी ॥
विद्रुम फटिक विविध निर्मित धर,
नव कर्पूर पराग न थोरी ।
कोमल किसलय सयन सुपेसल,
तापर श्याम निवेसित गोरी ॥
मिथुन हास-परिहास परायण,
पीक कपोल कमल पर झोरी ।
गौर श्याम भुज कलह मनोहर,
नीवी-बंधन मोचत डोरी ॥
हरि-उर-मुकुर विलोकि अपनपौ,
विभ्रम विकल मान-जुत भोरी ।
चिबुक सुचारु प्रलोइ प्रबोधत,
पिय-प्रतिबिंब जनाय निहोरी ॥
नेति – नेति बचनामृत सुनि-सुनि,
ललितादिक देखत दुरि चोरी ।
(जै श्री) हित हरिवंश करत कर धूनन,
प्रणयकोप मालावलि तोरी`,
    meaningHi: `आज मंजु निकुंज में नवल किशोर-किशोरी अनुपम अनुराग से खेल रहे हैं। प्रवाल-स्फटिक का धरातल, कर्पूर-पराग, किसलय-शय्या पर श्याम ने गोरी को बिठाया। हास-परिहास, कपोल पर पान-पीक, भुज-कलह से नीवी-डोरी खुलती है। हरि के वक्ष-दर्पण में अपना मुख देख प्रिया मान करती हैं; पिय चिबुक सहलाकर समझाते हैं कि यह तो मेरा प्रतिबिम्ब है। ललितादिक दूर से देखती हैं। हित हरिवंश: प्रणय-कोप में माला टूट गई।`,
    meaningEn: `In a lovely nikunja the ever-new Kishora-Kishori play in peerless love. Coral-crystal floor, camphor dust, a leaf-bed where Shyama seats Gori. Laughter, betel-stain on cheeks, a playful arm-tussle loosens the waist-cord. Seeing herself in Hari’s chest-mirror she takes a loving huff; He strokes her chin and shows it is His reflection. Lalita and the sakhis watch from hiding. Hit Harivansh: in love-anger the garland snapped.`,
    art: "nikunj",
  },
  {
    n: 8,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "अरुण नेत्र",
    original: `अति ही अरुण तेरे नैंन नलिन री।
आलस जुत इतरात रँगमगे, 
भये निशि जागर मषिन मलिन री ॥
शिथिल पलक में उठत गोलक गति, 
विंधयौ मोहन मृग सकत चलि न री ।
(जै श्री) हित हरिवंश हंस कल गामिनि,
संभ्रम देत भ्रमरन अलिन री`,
    meaningHi: `सखी राधा से: तुम्हारे कमल-नेत्र अत्यन्त अरुण हैं, आलस और रंग से इतराते, रात्रि-जागरण से थके। शिथिल पलक में गोलक की गति, मानो मोहन-मृग बिंध गए हों और चल न सकें। हित हरिवंश: हंस-गामिनी, भ्रमरों को भी संभ्रम देते हो।`,
    meaningEn: `Sakhi to Radha: your lotus-eyes are deeply crimson, languid and colour-proud, weary from a night of waking. The pupils stir behind slack lids as if Mohan’s deer were struck and cannot walk. Hit Harivansh: swan-gaited one, you even startle the bees.`,
    art: "manuscript",
  },
  {
    n: 9,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "युगल जोड़ी",
    original: `बनी श्रीराधा मोहन (जू) की जोरी।
इन्द्रनीलमणि श्याम मनोहर,
सातकुम्भ तनु गोरी ॥
भाल विशाल तिलक हरि, कामिनि-
चिकुर चंद्र बिच रोरी ।
गज-नायक प्रभु चाल गयंदनि-
गति वृषभानु किसोरी ॥ 
नील निचोल जुवति, मोहन पट,
पीत अरुण सिर खोरी । 
(जै श्री) हित हरिवंश रसिक राधापति,
सुरत रंग में बोरी`,
    meaningHi: `श्रीराधा-मोहन की जोड़ी बनी: इन्द्रनीलमणि-से श्याम, सत-कंचन-सी गोरी। हरि के भाल पर तिलक, कामिनी के चिकुर में चन्द्र की रोरी। गज-गति प्रभु, गजेंद्र-गति वृषभानु-किशोरी। नील निचोल युवती का, पीत पट मोहन का। हित हरिवंश: रसिक राधापति सुरत-रंग में बोरे हैं।`,
    meaningEn: `The pair of Radha and Mohan is complete: He dark as sapphire, She fair as refined gold. Tilak on Hari’s brow, a moon-streak in her hair. His gait is an elephant-king’s; Vrishabhanu’s daughter walks like a cow-elephant. Blue wrap on her, yellow cloth on Him. Hit Harivansh: rasika Radhapati is steeped in love’s colour.`,
    art: "cover-yugal",
  },
  {
    n: 10,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "रास-लास मंडली",
    original: `आजु नागरी-किशोर, भाँवती विचित्र जोर,
कहा कहौं अंग-अंग परम माधुरी ।
करत केलि कंठ मेलि, बाहुदंड, गंड-गंड,
परस, सरस रास लास मंडली जुरी ॥
श्यामसुन्दरी बिहार, बाँसुरी मृदंग तार,
मधुर घोष नूपुरादि किंकिनी चुरी।
(जै श्री) देखत हरिवंश आलि, निर्त्तनी सुधंग चाल,
वारि फेर देत प्राण देह सौं दुरी`,
    meaningHi: `आज नागरी-किशोर की विचित्र जोड़ी, अंग-अंग परम माधुरी। कंठ मिला, बाहुदंड, गंड-गंड स्पर्श, सरस रास-लास मंडली जुड़ी। श्यामसुन्दरी विहार, बांसुरी-मृदंग-तार, नूपुर-किंकिणी। हित हरिवंश की आली नाच की सुधंग चाल देख प्राण-वारि फेर देती है।`,
    meaningEn: `Today the clever Kishora-pair is wondrous, every limb supreme sweetness. Necks joined, arms, cheek to cheek — a rasa-dance circle forms. Shyamasundari’s sport, flute, mridang and strings, anklets and waist-bells. Hit Harivansh’s sakhi, seeing the perfect dance-gait, offers her very life.`,
    art: "raslila",
  },
  {
    n: 11,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "शरद कुंज विहार",
    original: `मंजुल कल कुंज देश, राधा हरि विशद वेश, 
राका नभ कुमुद-बंधु शरद जामिनी । 
साँवल दुति कनक अंग, बिहरत मिलि एक संग,
नीरद मनौ नील मध्य लसत दामिनी ॥ 
अरुण पीत नव दुकूल, अनुपम अनुराग मूल, 
सौरभयुत शीत अनिल मंद गामिनी । 
किसलय दल रचित शैन, बोलत पिय चाटु बैन,
मान सहित प्रतिपद प्रतिकूल कामिनी ॥
मोहन मन मथत मार, परसत कुच-नीवि-हार,
वेपथयुत नेति नेति बदत भामिनी । 
नरवाहन प्रभु सुकेलि, बहुविध भर भरत झेलि,
सौरत रस रूप नदी जगत पावनी`,
    meaningHi: `मंजुल कुंज-देश में राधा-हरि विशद वेश में, शरद पूर्णिमा की जामिनी। साँवली कांति और कनक-अंग एक संग, नील मेघ में दामिनी जैसे। अरुण-पीत दुकूल, अनुराग का मूल, शीतल सुगंध पवन। किसलय-शय्या, चाटु-वचन, मानिनी प्रतिपद प्रतिकूल। मोहन मन मथते हैं; प्रिया वेपथ के साथ ‘नेति-नेति’ कहती हैं। नरवाहन-प्रभु की सुकेलि रस-रूप नदी जगत् को पावन करती है।`,
    meaningEn: `In a charming kunja Radha and Hari, richly dressed, on a full-moon autumn night. Dark radiance and golden limbs together — lightning in a blue cloud. Crimson and yellow silks, the root of unique love, a cool scented breeze. A leaf-bed, coaxing words, a heroine contrary at every step. Mohan churns the heart; she, trembling, says ‘not thus, not thus.’ Naravahana’s Lord’s sport is a river of rasa that sanctifies the world.`,
    art: "cover-yugal",
  },
  {
    n: 12,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "यमुना-तट रास",
    original: `चलहि राधिके सुजान, तेरे हित सुख निधान, 
रास रच्यो श्याम तट कलिंद-नन्दिनी ।
निर्त्तत युवती समूह, राग रंग अति कुतूह,
बाजत रसमूल मुरलिका अनन्दिनी ॥
वंशीवट निकट जहाँ, परम रमणि भूमि तहाँ,
सकल सुखद मलय बहै वायु मन्दिनी । 
जाती ईषद विकास, कानन अतिसय सुवास,
राका निशि शरद मास विमल चन्दिनी ॥
नरवाहन प्रभु निहारि, लोचन भरि घोष-नारि,
नख-सिख सौन्दर्य काम-दुख-निकन्दिनी ।
विलसहु भुज ग्रीव मेलि, भामिनी सुख-सिन्धु झेलि,
नव निकुंज श्याम केलि जगत-वन्दिनी`,
    meaningHi: `चलो राधिके सुजान, तुम्हारे हित का सुख-निधान श्याम ने कलिंदनंदिनी के तट पर रास रचा है। युवती-समूह नाचता है, मुरली रस का मूल बजती है। वंशीवट के निकट परम रमणीय भूमि, मलय पवन। शरद पूर्णिमा की चांदनी, कानन सुवास। नरवाहन-प्रभु को नेत्र भर देखो; नख-सिख सौंदर्य काम-दुख का नाश है। भुज-ग्रीवा मिलाकर विलास करो।`,
    meaningEn: `Come, wise Radhika — for your joy Shyama has made rasa on Yamuna’s bank. Young women dance; the flute, root of rasa, sounds. Near Vamshivata the ground is most lovely, malaya breeze blowing. Full-moon autumn night, the grove fragrant. Gaze your fill on the Lord; beauty from nail to crown destroys the ache of desire. Sport with arm about neck.`,
    art: "raslila",
  },
  {
    n: 13,
    raag: "विलावल",
    raagEn: "Vilāval",
    raagMood: "निकुंज केलि, जोड़ी, वेणु",
    theme: "वेणु-मोहन / मन-हरण",
    original: `नन्द के लाल हरयौ मन मोर ।
हौं अपने मोतिन लर पोवत,
काँकर डारि गयौ सखि भोर ॥
बंक विलोकन चाल छबीली,
रसिक शिरोमणि नन्द किसोर ।
कहि कैसे मन रहत श्रवण सुनि,
सरस मधुर मुरली की घोर ॥
इंदु गोविन्द वदन के कारण,
चितवन कौं भये नैंन चकोर ।
(जैश्री) हित हरिवंश रसिक रस जुवती,
तू लै मिलि सखि प्राण अकोर`,
    meaningHi: `नंदलाल ने मेरा मन हर लिया। मैं मोतियों की लड़ पिरो रही थी, सखी, भोर में कंकड़ डाल गए। बंक विलोकन, छबीली चाल, रसिक-शिरोमणि। मुरली की मधुर घोष सुन मन कैसे रहे? इंदु-गोविंद-वदन के कारण नेत्र चकोर हो गए। हित हरिवंश: सखी, प्राण देकर मिलो।`,
    meaningEn: `Nanda’s son stole my heart. I was stringing pearls, sakhi — at dawn He tossed a pebble. Side-glance, lovely gait, crown of rasikas. Hearing the flute’s sweet roar, how can the mind stay? For the moon-face of Govinda my eyes became chakora birds. Hit Harivansh: sakhi, meet Him with your very life.`,
    art: "flute-lotus",
  },
  {
    n: 14,
    raag: "तोड़ी",
    raagEn: "Todī",
    raagMood: "अधर, निमंत्रण, केलि",
    theme: "अधर-माधुरी",
    original: `अधर अरुण तेरे कैसे कै दुराऊँ । 
रवि शशि शंक भजन कियौ अपवस,
अद्भुत रंगन कुसुम बनाऊँ ॥
सुभ कौसेय कसिव कौस्तुभमणि,
पंकज-सुतन लै अंगनु लुपाऊँ ।
हरषित इन्दु तजत जैसे जलधर,
सो भ्रम ढूँढ़ि कहाँ हौं पाऊँ ॥
अम्बुन दम्भ कछू नहीं व्यापत,
हिमकर तपै ताहि कैसे कै बुझाऊँ ।
(जै श्री) हित हरिवंश रसिक नवरंग पिय,
भृकुटी भौंह तेरे खंजन लराऊँ`,
    meaningHi: `तुम्हारे अरुण अधर कैसे छिपाऊँ? सूर्य-चंद्र-शंख का भजन किया, अपूर्व रंग के कुसुम सजाए, कौशेय-कौस्तुभ-पंकज से अंग लपेटे — फिर भी वह भ्रम जैसे बादल चंद्र को नहीं ढकते। हित हरिवंश: रसिक नव-रंग पिय, तुम्हारी भृकुटि-भौंह से खंजन लड़ाऊँ।`,
    meaningEn: `How shall I hide your crimson lips? I worshipped sun, moon and conch, wove strange-hued flowers, wrapped you in silk, kaustubha and lotus — still the glow is like a cloud that cannot cover the moon. Hit Harivansh: O new-coloured Beloved, I would set wagtails dancing to your brow-bow.`,
    art: "manuscript",
  },
  {
    n: 15,
    raag: "तोड़ी",
    raagEn: "Todī",
    raagMood: "अधर, निमंत्रण, केलि",
    theme: "रहस्य पूछना",
    original: `अपनी बात मोसौं कहि री भामिनी,
औंगी मौंगी रहत गरव की माती । 
हौं तोसौं कहत हारी, सुनिरी राधिका प्यारी,
निशि कौ रंग क्यौं न कहत लजाती ॥
गलित कुसुम बैनी, सुनिरी सारंग-नैंनी,
छूटी लट अचरा बदत अलसाती । 
अधर निरंग रँग रच्यौरी कपोलन,
जुवति चलत गजगति अरुझाती ॥ 
रहसि रमी छबीले, रसन वसन ढीले,
शिथिल कसनि कंचुकी उर राती । 
सखी सौं सुनि श्रवन, वचन मुदित मन,
चली हरिवंश भवन मुसिकाती`,
    meaningHi: `अपनी बात मुझसे कहो भामिनी—गरव में औंगी-मौंगी क्यों हो? राधिका प्यारी, निशि का रंग क्यों नहीं कहतीं, लाज से? कुसुम-बेणी गली, आलस से आँचल की लट छूटी, अधर निरंग, कपोल रँगे, गजगति में अटकती। रहसि रमी, वसन ढीले, कंचुकी शिथिल। हित हरिवंश का वचन सुन मुसकाती हुई भवन चलीं।`,
    meaningEn: `Tell me your own tale, lady — why this proud silence? Dear Radhika, why not speak the night’s colour, from shame? Flower-braid loosened, a lock fallen from the veil, lips pale, cheeks stained, gait entangled. Secretly she sported; cloth slack, bodice loose. Hearing Hit Harivansh she walked home smiling.`,
    art: "manuscript",
  },
  {
    n: 16,
    raag: "तोड़ी",
    raagEn: "Todī",
    raagMood: "अधर, निमंत्रण, केलि",
    theme: "मृगनयनी निमंत्रण",
    original: `आजु मेरे कहे चलौ मृगनैंनी ।
गावत सरस जुवति मंडल में,
पिय सौं मिलैं भलैं पिकबैंनी ॥
परम प्रवीण कोक-विद्या में, 
अभिनय निपुन लाग-गति लैनी ।
रूपरासि सुनि नवल किशोरी,
पल-पल घटत चाँदनी रैनी ॥
(जै श्री) हित हरिवंश चली अति आतुर,
राधारवन सुरत सुख दैनी।
रहसि रभस आलिंगन चुम्बन,
मदन कोटि कुल भई कुचैनी`,
    meaningHi: `आज मेरे कहे चलो मृगनयनी। युवती-मंडल में सरस गान होगा, पिक-बयनी पिय से भली-भाँति मिलेंगी। कोक-विद्या में परम प्रवीण, अभिनय-निपुण। नवल किशोरी, चांदनी रात पल-पल घटती है। हित हरिवंश: राधारमण की सुरत-सुखदायिनी अत्यंत आतुर चलीं।`,
    meaningEn: `Come today at my word, doe-eyed one. There will be sweet song in the circle of girls; cuckoo-voiced, you will meet your Beloved well. Supreme in the arts of love, skilled in abhinaya. New Kishori — the moonlit night wanes every instant. Hit Harivansh: the giver of Radharamana’s joy went in great haste.`,
    art: "manuscript",
  },
  {
    n: 17,
    raag: "तोड़ी",
    raagEn: "Todī",
    raagMood: "अधर, निमंत्रण, केलि",
    theme: "तमाल-कनक बेलि",
    original: `आजु देखि ब्रजसुन्दरी मोहन बनी केलि । 
अंस-अंस बाहु दै, किशोर जोर रूप रासि,
मनौ तमाल अरुझि रही सरस कनक बेलि ॥ 
नव निकुंज भ्रमर गुंज, मंजु घोष प्रेम पुंज,
गान करत मोर पिकन अपने सुर सों मेलि ।
मदन मुदित अंग-अंग, बीच-बीच सुरत रंग, 
पल-पल हरिवंश पिवत नैंन चषक झेलि`,
    meaningHi: `आज देखो ब्रजसुंदरी-मोहन की केलि। अंश-अंश पर बाहु देकर किशोर-जोड़ी रूप-राशि — मानो तमाल से सरस कनक-बेल लिपटी हो। नव निकुंज में भ्रमर-गुंजन, मोर-पिक अपना सुर मिलाते हैं। अंग-अंग मदन-मुदित, बीच-बीच सुरत-रंग। हित हरिवंश पल-पल नेत्र-चषक से रस पीते हैं।`,
    meaningEn: `See today the sport of the Braj beauty and Mohan. Arm on shoulder, the Kishora-pair is a heap of beauty — as if a gold vine were tangled in a dark tamala. In the new bower bees hum; peacocks and cuckoos join the tune. Every limb glad with Madana, love-colour between. Hit Harivansh drinks rasa every instant from the cup of the eyes.`,
    art: "cover-yugal",
  },
  {
    n: 18,
    raag: "आसावरी",
    raagEn: "Āsāvarī",
    raagMood: "राधा-यश, शरद रास",
    theme: "राधा-यश",
    original: `सुनि मेरौ बचन छबीली राधा ।
तैं पायौ रससिंधु अगाधा ॥
तू वृषभानु गोप की बेटी ।
मोहनलाल रसिक हँसि भेटी ॥
जाहि बिरंचि उमापति नाये ।
तापै तैं वन-फूल बिनाये ॥
जो रस नेति नेति श्रुति भाख्यौ ।
ताकौ तैं अधर सुधारस चाख्यौ ॥
तेरौ रूप कहत नहिं आवै ।
(जै श्री) हित हरिवंश कछुक जस गावै`,
    meaningHi: `सुनो मेरा वचन छबीली राधा, तुमने अगाध रस-सिंधु पाया। तुम वृषभानु गोप की बेटी हो, मोहनलाल रसिक हंसकर मिले। जिनके ब्रह्मा और उमापति शीश नवाते हैं, उन पर तुमने वन-फूल गूँथे। जो रस श्रुति ‘नेति-नेति’ कहकर अवर्णनीय बताती है, उसका सुधा-रस तुमने अधर से चखा। हित हरिवंश कुछ यश गाते हैं।`,
    meaningEn: `Hear my word, lovely Radha — you have found the fathomless ocean of rasa. You are the cowherd Vrishabhanu’s daughter; laughing Mohanlal, the rasika, met you. On Him to whom Brahma and Shiva bow, you wove forest flowers. The rasa the Vedas call ‘not this, not this’ — its nectar you tasted on His lips. Hit Harivansh sings a little of that fame.`,
    art: "manuscript",
  },
  {
    n: 19,
    raag: "आसावरी",
    raagEn: "Āsāvarī",
    raagMood: "राधा-यश, शरद रास",
    theme: "शरद रास",
    original: `खेलत रास रसिक ब्रज-मण्डन। 
जुवतिन अंस दिये भुज दण्डन॥
सरद विमल नभ चन्द्र विराजै । 
मधुर-मधुर मुरली कल बाजै॥
अति राजत घनश्याम तमाला। 
कंचन-बेलि बनी ब्रजबाला॥
बाजत ताल मृदंग उपंगा। 
गान मथत मन कोटि अनंगा॥
भूषण बहुत विविध रंग सारी। 
अंग सुधंग दिखावत नारी॥
बरसत कुसुम मुदित सुरयोषा। 
सुनियत दिवि दुंदुभि कल घोषा॥
(जैश्री) हित हरिवंश मगन मन श्यामा।
राधारवन सकल सुख धामा`,
    meaningHi: `रसिक ब्रजमंडन रास खेलते हैं, युवतियों के अंश पर भुजदंड। शरद निर्मल नभ में चंद्र, मधुर मुरली। घनश्याम तमाल से राजते, कनक-बेलि-सी ब्रजांगना। ताल-मृदंग-उपंग, कोटि अनंग का मन मथता गान। सुर-योषा कुसुम बरसाती, दिव्य दुंदुभि। हित हरिवंश का मन श्यामा-राधारमण के सकल सुख-धाम में मग्न।`,
    meaningEn: `The rasika ornament of Braj plays rasa, arms on the girls’ shoulders. Clear autumn sky, moon, sweet flute. Ghanashyama shines like tamala, the Braj maiden like a gold vine. Tala, mridang, upang — song that churns crores of Kamadevas. Celestial women rain flowers; divine drums sound. Hit Harivansh’s mind is lost in Shyama–Radharamana, the abode of all joy.`,
    art: "raslila",
  },
  {
    n: 20,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "रसमाती वधू के चिह्न",
    original: `मोहनलाल के रसमाती ।
वधू गुपत-गोवत कत मोसौं,
प्रथम नेह सकुचाती ॥
देखि सँभार पीत पट ऊपर,
कहाँ चूनरी राती ।
टूटी लर लटकत मोतिन की,
नख बिधु अंकित छाती ॥
अधर-बिंब खंडित मषि मंडित,
गंड चलत अरुझाती ।
अरुण नैंन घूमत आलस जुत,
कुसुम गलित लटपाती ॥
आजु रहसि मोहन सब लूटी,
विविध आपुनी थाती ।
(जै श्री) हित हरिवंश वचन सुनि भामिनि,
भवन चली मुसिकाती`,
    meaningHi: `मोहनलाल की रसमाती वधू गुप्त बात मुझसे क्यों छिपाती? प्रथम नेह में सकुचाती थी। पीत पट पर लाल चुनरी कहाँ? मोतियों की लड़ टूटी, नख-बिंदु अंकित छाती, खंडित बिंबाधर, मसि-मंडित गंड। अरुण आलस-नेत्र, कुसुम-लट। आज रहसि मोहन ने सब लूट लिया। हित हरिवंश का वचन सुन भामिनी मुसकाती घर चली।`,
    meaningEn: `Mohanlal’s rasa-intoxicated bride — why hide the secret from me? At first love she was shy. Where is the red veil over the yellow cloth? Pearl-string broken, nail-marks on the breast, bitten bimba-lips, collyrium on the cheek. Crimson drowsy eyes, fallen flowers. Today in secret Mohan looted everything. Hearing Hit Harivansh she went home smiling.`,
    art: "manuscript",
  },
  {
    n: 21,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "नेत्रों की चोरी",
    original: `तेरे नैंन करत दोऊ चारी ।
अति कुलकात समात नहीं कहुँ,
मिले हैं कुंजबिहारी ॥
बिथुरी माँग, कुसुम गिरि-गिरि परैं,
लटकि रही लट न्यारी ।
उर नख-रेख प्रगट देखियत है,
कहा दुरावत प्यारी ॥
परी है पीक सुभग गंडन पर, 
अधर निरंग सुकुमारी ।
(जै श्री) हित हरिवंश रसिकनी भामिनि,
आलस अँग-अँग भारी`,
    meaningHi: `तुम्हारे नेत्र दोनों ओर चार काम करते हैं, कुलकात इतनी कि कहीं समाते नहीं, कुंजाविहारी से मिले हैं। माँग बिथुरी, कुसुम गिरते, लट न्यारी लटकती। उर पर नख-रेख प्रगट, पीक गंडों पर, अधर निरंग। हित हरिवंश: रसिक भामिनी के अंग-अंग पर आलस भारी है।`,
    meaningEn: `Your eyes work four ways at once, so restless they fit nowhere — they have met Kunjabihari. The parting is undone, flowers fall, a lock hangs aside. Nail-lines show on the chest, betel on the cheeks, lips drained of colour. Hit Harivansh: languor lies heavy on every limb of the rasika lady.`,
    art: "manuscript",
  },
  {
    n: 22,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "नेत्र-शशि",
    original: `नैंनन पर वारौं कोटिक खंजन ।
चंचल चपल अरुण अनियारे,
अग्रभाग बन्यौ अंजन ॥
रुचिर मनोहर वक्र बिलोकन,
सुरत-समर-दल-गंजन ।
(जै श्री) हित हरिवंश कहत न बनैं छबि,
सुखसमुद्र-मनरंजन`,
    meaningHi: `इन नेत्रों पर कोटि खंजन वार दूँ। चंचल, चपल, अरुण, अनियारे, अग्रभाग में अंजन। टेढ़ी मनोहर चितवन सुरत-समर के दल को गँजाती है। हित हरिवंश: यह छवि कही नहीं जाती, सुख-समुद्र का मनोरंजन।`,
    meaningEn: `I would offer crores of wagtails on these eyes. Restless, quick, crimson, sharp, collyrium on the front. The charming side-glance routs the armies of love’s battle. Hit Harivansh: this beauty cannot be told — the mind’s delight in an ocean of joy.`,
    art: "manuscript",
  },
  {
    n: 23,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "सलोल नेत्र / वश",
    original: `राधा प्यारी तेरे नैंन सलोल ।
तैं निज भजन कनक तन जोवन,
लियौ मनोहर मोल ॥
अधर निरंग अलक लट छूटी, 
रंजित पीक कपोल ।
तू रस मगन भई नहिं जानत,
ऊपर पीत निचोल ॥
कुच युग पर नख-रेख प्रगट मानौं,
संकर सिर ससि टोल ।
(जै श्री) हित हरिवंश कहत कछु भामिनि,
अति आलस सों बोल`,
    meaningHi: `राधा प्यारी, तुम्हारे नेत्र सलोल हैं। अपने भजन, कनक तन और यौवन से मनोरम को मोल ले लिया। अधर निरंग, अलक-लट छूटी, पीक-रंजित कपोल। रस में मग्न हो ऊपर पीत निचोल भी नहीं जानतीं। कुच पर नख-रेख मानो शंकर के सिर का शशि। हित हरिवंश: आलस से कुछ बोलती हो।`,
    meaningEn: `Dear Radha, your eyes are rolling with rasa. With your worship, golden body and youth you have purchased the Charming One. Lips pale, locks loose, cheeks stained with betel. Lost in rasa you do not even know the yellow wrap over you. Nail-lines on the bosom are like the moon on Shiva’s head. Hit Harivansh: you speak a little, from languor.`,
    art: "manuscript",
  },
  {
    n: 24,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "कल्पतरु-तीर रास",
    original: `आजु गोपाल रास रस खेलत, 
पुलिन कल्पतरु तीर री सजनी ।
सरद विमल नभ चन्द्र विराजत, 
रोचक त्रिविध समीर री सजनी ॥
चंपक बकुल मालती मुकुलित, 
मत्त मुदित पिक कीर री सजनी ।
देसी सुधंग राग रँग नीकौ, 
ब्रज-जुवतिन की भीर री सजनी ॥
मघवा मुदित निसान बजायौ,
व्रत छाँड्यौ मुनि धीर री सजनी ।
(जै श्री) हित हरिवंश मगन मन श्यामा,
हरत मदन घन पीर री सजनी`,
    meaningHi: `आज गोपाल पुलिन पर कल्पतरु-तीर रास-रस खेलते हैं। शरद चंद्र, त्रिविध समीर, चंपक-बकुल-मालती मुकुलित, मत्त पिक-कीर। देशी सुधंग राग, ब्रज-युवतियों की भीड़। इंद्र ने निशान बजाया, मुनियों ने व्रत छोड़ दिया। हित हरिवंश: श्यामा-मग्न मन मदन की घनी पीर हरता है।`,
    meaningEn: `Today Gopala plays the rasa on the sandbank by a wish-tree. Autumn moon, threefold breeze, champaka-bakula-malati in bud, drunken cuckoos and parrots. A perfect local raga, a crowd of Braj girls. Indra sounded the kettledrum; sages dropped their vows. Hit Harivansh: a mind lost in Shyama removes Madana’s dense pain.`,
    art: "raslila",
  },
  {
    n: 25,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "नागरी राधिका",
    original: `आजु नीकी बनी (श्री) राधिका नागरी ।
ब्रज-जुवति-जूथ में रूप अरु चतुरई, 
शील सिंगार गुन सबन तें आगरी ॥
कमल दक्षिण भुजा, वाम भुज अंस सखि,
गावति सरस मिलि मधुर स्वर राग री ।
सकल विद्या विदित रहसि हरिवंश हित, 
मिलत नव-कुंज वर श्याम बड़ भाग री`,
    meaningHi: `आज श्रीराधिका नागरी बड़ी नीकी बनी हैं—ब्रज-युवती-यूथ में रूप, चतुराई, शील, शृंगार सबमें आगरी। दाहिनी भुजा कमल, बाईं सखी के अंश पर, मधुर स्वर से राग गाती हैं। सकल विद्या विदित; हित हरिवंश की रहसि, नव-कुंज में श्याम से मिलना बड़ा भाग्य है।`,
    meaningEn: `Today Nagari Radhika is beautifully arrayed — first among Braj girls in beauty, cleverness, virtue and adornment. Lotus in the right hand, left arm on a sakhi’s shoulder, she sings a raga in a sweet voice. All arts known; Hit Harivansh’s secret — to meet Shyama in the new bower is great fortune.`,
    art: "manuscript",
  },
  {
    n: 26,
    raag: "धनाश्री",
    raagEn: "Dhanāśrī",
    raagMood: "रहस्य चिह्न, रास, मुरली",
    theme: "मुरली-माधुरी",
    original: `मोहनी मदन गोपाल की बाँसुरी ।
माधुरी श्रवन पुट, सुनत सुनि राधिके !
करत रति राज के ताप कौ नासु री ॥ 
सरद राका रजनि, विपिन वृन्दा सजनि, 
अनिल अति मंद सीतल सहित बासु री । 
परम पावन पुलिन, भृंग-सेवित नलिन, 
कल्पतरु तीर बलवीर कृत रासु री ॥ 
सकल मंडल भलीं, तुम जु हरि सों मिलीं,
बनी वर बनित उपमा कहौं कासु री। 
तुम जु कंचन तनी, लाल मर्कत मनी, 
उभय कल हंस हरिवंश बलि दासु री`,
    meaningHi: `मोहनी मदन-गोपाल की बांसुरी की माधुरी कान में पड़ते ही, राधिके, रतिराज के ताप का नाश करती है। शरद राका, वृंदा-विपिन, मंद शीतल सुगंध पवन, पावन पुलिन, भ्रमर-सेवित कमल, कल्पतरु-तीर बलवीर का रास। तुम हरि से मिलीं, कनक-तनी लाल मरकत-मणि। हित हरिवंश दोनों कलहंसों पर बलिहारी।`,
    meaningEn: `The sweetness of Madana-Gopala’s enchanting flute, falling in the ear, O Radhika, destroys the fever of the love-god. Full-moon autumn, Vrinda’s grove, slow cool scented wind, holy sandbank, bee-served lotuses, rasa by the wish-tree. You have met Hari — gold-bodied, He an emerald. Hit Harivansh is sacrifice to both royal swans.`,
    art: "flute-lotus",
  },
  {
    n: 27,
    raag: "बसंत",
    raagEn: "Basant",
    raagMood: "मधुऋतु वृंदावन",
    theme: "मधुऋतु वृंदावन",
    original: `मधुऋतु वृन्दावन आनन्द न थोर ।
राजत नागरी नव कुशल किशोर ॥ 
जूथिका जुगल रूप मंजरी रसाल ।
विथकित अलि मधु-माधवी गुलाल ॥
चंपक बकुल कुल विविध सरोज ।
केतकी मेदिनी मद मुदित मनोज ॥ 
रोचक रुचिर बहै त्रिविध समीर । 
मुकुलित नूत नदत पिक-कीर ॥
पावन पुलिन घन मंजुल निकुंज । 
किसलय सैन रचित सुख-पुंज ॥
मंजीर मुरज डफ मुरली मृदंग । 
बाजत उपंग वीणा वर मुख चंग ॥ 
मृगमद मलयज कुमकुम अबीर । 
बंदन अगरसत सुरंगित चीर ॥ 
गावत सुन्दरि हरि सरस धमार । 
पुलकित खग-मृग बहत न वारि ॥ 
(जै श्री) हित हरिवंश हंस-हंसिनी समाज । 
ऐसे ही करौ मिलि जुग-जुग राज`,
    meaningHi: `मधु-ऋतु के वृंदावन में आनंद की कोई थाह नहीं। नागरी और नव कुशल किशोर राजते हैं। जूही, मंजरी, रसाल, माधवी, गुलाल; चंपक-बकुल-सरोज-केतकी; त्रिविध समीर; पिक-कीर। पावन पुलिन, मंजुल निकुंज, किसलय-सेज। मंजीर-मुरज-डफ-मुरली-मृदंग-वीणा। मृगमद-मलयज-कुमकुम। सुंदरी-हरि धमार गाते; खग-मृग पुलकित। हित हरिवंश: हंस-हंसिनी समाज युग-युग ऐसा राज करे।`,
    meaningEn: `In spring Vrindavan bliss has no shore. Nagari and the skilled new Kishora shine. Jasmine, mango-blossom, madhavi, gulaal; champaka, bakula, lotus, ketaki; threefold breeze; cuckoo and parrot. Holy bank, charming bower, leaf-bed. Cymbals, drum, daff, flute, mridang, vina. Musk, sandal, kumkum. The beautiful one and Hari sing dhamar; birds and deer thrill. Hit Harivansh: may the hamsa-pair’s company reign like this age after age.`,
    art: "yamuna",
  },
  {
    n: 28,
    raag: "बसंत",
    raagEn: "Basant",
    raagMood: "मधुऋतु वृंदावन",
    theme: "बसंत वन-संदेश",
    original: `राधे देखि वन की बात । 
ऋतु बसन्त अनंत मुकुलित, कुसुम अरु फल पात ॥ 
वेनु धुनि नंदलाल बोली, सुनि व क्यौं अरसात । 
करत कतव विलम्ब भामिनि, वृथा औसर जात ॥ 
लाल मर्कतमनि छबीलौ, तुम जु कंचन गात । 
बनी श्रीहित हरिवंश जोरी, उभय गुन-गन-मात`,
    meaningHi: `राधे, वन की बात देखो—बसंत में अनंत मुकुल, कुसुम और फल-पात। नंदलाल की वेणु-ध्वनि बोलती है, क्यों आलस? विलंब व्यर्थ, अवसर जाता है। लाल मरकतमणि छबीला, तुम कनक-गात। श्रीहित हरिवंश की जोड़ी दोनों गुण-गण से मात।`,
    meaningEn: `Radhe, see the news of the woods — spring’s endless buds, flowers, fruit and leaves. Nandalal’s flute is calling; why delay? Delay is vain, the moment goes. Lal is a charming emerald, you a golden body. Shri Hit Harivansh’s pair outshines all qualities of both.`,
    art: "yamuna",
  },
  {
    n: 29,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "नख-शिख श्यामा",
    original: `ब्रज नव तरुणि-कदम्ब मुकुटमणि, श्यामा आजु बनी। 
नख-सिख लौं अँग-अंग माधुरी, मोहे श्याम धनी ॥ 
यौं राजत कवरी गूँथित कच, कनक-कंज-वदनी । 
चिकुर चंद्रिकन बीच अर्ध बिधु, मानौं ग्रसित फनी ॥
सौभग रस सिर स्रवत पनारी, पिय सीमन्त ठनी । 
भृकुटि काम-कोदंड नैंन-सर, कज्जल रेख अनी ॥ 
तरल तिलक, ताटंक गंड पर, नासा जलज मनी । 
दसन कुन्द, सरसाधर पल्लव, प्रीतम मन समनी ॥ 
चिबुक मध्य अति चारु सहज सखि, साँवल बिंदुकनी । 
प्रीतम प्राण रतन संपुट कुच, कंचुकि कसिब तनी ॥ 
भुज-मृनाल बल हरत बलय जुत, परस सरस स्रवनी । 
श्याम सीस तरु मनौ मिडवारी, रची रुचिर रवनी ॥ 
नाभि गंभीर मीन मोहन मन, खेलन कौं हृदनी । 
कृस कटि, पृथु नितम्ब किंकिनि व्रत, कदलि-खंभ जघनी ॥ 
पद अम्बुज जावक जुत भूषण, प्रीतम उर अवनी । 
नव-नव भाय विलोभि भाम इभ, बिहरत वर करिनी ॥ 
(जै श्री) हित हरिवंश प्रसंशित श्यामा, कीरति विशद घनी । 
गावत स्रवनन सुनत सुखाकर, विश्व दुरित दवनी`,
    meaningHi: `ब्रज की नव तरुणियों के कदंब की मुकुटमणि श्यामा आज बनी हैं। नख से शिख तक अंग-अंग माधुरी से श्याम को मोहा। गुँथी कवरी, कनक-कंज वदन, चिकुर-चंद्रिका में अर्ध-बिंदु मानो ग्रस्त फणि। सौभाग्य-रस सीमंत से स्रवत। भृकुटि काम-कोदंड, नेत्र-शर, काजल-रेखा। नख-शिख वर्णन—तिलक, ताटंक, नासिका-मणि, दसन-कुंद, अधर-पल्लव, चिबुक-बिंदु, कंचुकी, भुज-मृणाल, नाभि, कटि-किंकिणी, पद-अंबुज। हित हरिवंश श्यामा की कीर्ति गाते हैं जो विश्व के पाप-दावानल को शांत करती है।`,
    meaningEn: `Shyama, crown-jewel of Braj’s young women, is arrayed today. From toenail to hair-peak every limb’s sweetness has charmed Shyama. Braided bun, golden-lotus face, a half-moon in the hair-ornament like a seized serpent. Auspicious rasa flows from the parting. Brow is Kama’s bow, eyes his arrows, collyrium the string. A full nakh-shikh: tilak, earrings, nose-gem, jasmine-teeth, leaf-lips, chin-dot, bodice, lotus-stalk arms, navel, waist-bells, lotus feet. Hit Harivansh sings Shyama’s fame, which quells the world’s forest-fire of sin.`,
    art: "cover-yugal",
  },
  {
    n: 30,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "नव निकुंज वर्णन",
    original: `देखत नवनिकुंज सुनि सजनी, लागत है अति चारु । 
माधविका केतकी लता लै, रच्यौ मदन आगारु ॥ 
सरद मास, राका निशि सीतल, मंद-सुगन्ध-समीर ।
परिमल लुब्ध मधुब्रत विथकित, नदत कोकिला-कीर ॥ 
बहुविधि रंग मृदुल किसलय दल, निर्मित पिय सखि सेज ।
भाजन कनक विविध मधुपूरित, धरे धरनि पर हेज ॥ 
तापर कुशल किशोर-किशोरी, करत हास-परिहास ।
प्रीतम पानि उरज वर परसत, प्रिया दुरावत वास ॥ 
कामिनि कुटिल भृकुटि अवलोकत, दिन प्रतिपद प्रतिकूल ।
आतुर अति अनुराग विवस हरि, धाइ धरत भुज-मूल ॥ 
नागर नीबी बन्धन मोचत, ऐंचत नील निचोल । 
वधू कपट हठ कोप कहत कल, नेति नेति मधुबोल ॥
परिरम्भन विपरित रति वितरत, सरस सुरत निजुकेलि । 
इन्द्रनील मनिमय तरु मानौं, लसत कनक की बेलि ॥ 
रतिरण मिथुन ललाट पटल पर, श्रमजल-सीकर संग । 
ललितादिक अंचल झकझोरत, मन अनुराग अभंग ॥ 
(जै श्री) हित हरिवंश यथामति बरनत, कृष्ण रसामृत सार ।
स्रवन सुनत प्रापक रति राधा, पद-अम्बुज सुकुमार`,
    meaningHi: `नव निकुंज देखो सजनी, अत्यंत चारु। माधवी-केतकी लताओं से मदन का आगार रचा। शरद राका, शीतल सुगंध समीर, भ्रमर विथकित, कोकिल-कीर नाद। कोमल किसलय-दल की सेज, स्वर्ण भाजन मधु से पूर्ण। कुशल किशोर-किशोरी हास-परिहास। प्रीतम पाणि से स्पर्श, प्रिया वास छिपाती। भृकुटि-कपट, हरि आतुर भुज-मूल पकड़ते, नीवी खोलते, नील निचोल खींचते; वधू ‘नेति-नेति’ मधु-बोल। विपरीत रति, इंद्रनील तरु पर कनक-बेलि। ललितादिक आँचल झकझोरतीं। हित हरिवंश यथामति कृष्ण-रसामृत का सार कहते हैं।`,
    meaningEn: `See the new nikunja, sakhi — most beautiful. Madhavi and ketaki vines have made Madana’s house. Autumn full moon, cool scented breeze, bees stunned, cuckoo and parrot calling. A bed of tender leaves, gold cups filled with honey. Skilled Kishora-Kishori in laughter. He touches; she hides her wrap. Brow-feint; Hari eagerly seizes her arm-root, loosens the cord, draws the blue wrap; she says ‘not thus’ in honey-speech. Inverse love-play — a gold vine on a sapphire tree. Lalita’s group tugs the veil. Hit Harivansh tells as he can the essence of Krishna’s nectar of rasa.`,
    art: "nikunj",
  },
  {
    n: 31,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "प्रातः दम्पति",
    original: `आज अति राजत दम्पति भोर । 
सुरत रंग के रस में भीने, नागरि-नवल किशोर ॥ 
अंसन पर भुज दिये विलोकत, इन्दुबदन विवि ओर । 
करत पान रस मत्त परस्पर, लोचन तृषित चकोर ॥ 
छूटी लटन लाल मन करष्यौ, ये याके चित चोर । 
परिरम्भन-चुम्बन मिल गावत, सुर मंदर कलघोर ॥ 
पग डगमगत चलत वन बिहरत, रुचिर कुंज घनखोर । 
(जै श्री) हित हरिवंश लाल-ललना मिलि, हियौ सिरावत मोर`,
    meaningHi: `आज प्रात: दम्पति अत्यंत राजते हैं, सुरत-रंग के रस में भीने नागरी-नवल किशोर। अंशों पर भुज, इंदु-वदन दोनों ओर निहारते, लोचन तृषित चकोर। छूटी लटें लाल ने खींचीं। परिरंभन-चुंबन मिलाकर गाते, सुर मंद-कलघोष। डगमगाते पग वन बिहार। हित हरिवंश: लाल-ललना मिल हृदय शीतल करते हैं।`,
    meaningEn: `At dawn the Couple is most splendid — Nagari and the new Kishora soaked in love’s rasa. Arms on shoulders, gazing at each moon-face, eyes thirsty chakoras. Lal has drawn her fallen locks. Embracing and kissing they sing, a slow sweet drone. Swaying steps through the woods. Hit Harivansh: Lal and Lalana together cool the heart.`,
    art: "manuscript",
  },
  {
    n: 32,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "शरद वन क्रीड़ा",
    original: `आजु वन क्रीड़त श्यामा-श्याम । 
सुभग बनी निशि शरद चाँदनी, रुचिर कुंज अभिराम ॥ 
खंडन अधर करत परिरम्भन, ऐंचत जघन दुकूल। 
उर नख-पात तिरीछी चितवन, दंपति रस समतूल ॥ 
वे भुज पीन पयोधर परसत, वामदृशा पिय हार । 
बसनन पीक अलक आकर्षत, समर-स्रमित सतमार ॥ 
पल-पल प्रबल चौंप रस-लम्पट, अति सुन्दर सुकुमार । 
(जै श्री) हित हरिवंश आजु तृण टूटत, हौं बलि विशद बिहार`,
    meaningHi: `आज वन में श्यामा-श्याम क्रीड़ा करते हैं। सुभग शरद चांदनी, रुचिर कुंज। अधर-खंडन, परिरंभन, जघन-दुकूल खिंचाव, तिरछी चितवन, उर नख-पात। दोनों रस में समतुल। पीत भुज पयोधर परसत, वाम दृष्टि, हार। आलस और समर-श्रम। हित हरिवंश आज तिनका तोड़ बलिहारी जाते हैं विशद विहार पर।`,
    meaningEn: `Today in the forest Shyama-Shyama sport. Fair autumn moonlight, a charming bower. Lip-play, embrace, drawn silk, sidelong glance, nail-marks on the chest. Both equal in rasa. A yellow arm touches; left glance, the necklace. Languor and battle-fatigue. Hit Harivansh today breaks a straw in offering to this lucid play.`,
    art: "manuscript",
  },
  {
    n: 33,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "उनींदे जुगल",
    original: `आजु वन राजत जुगल किशोर । 
नंद नँदन वृषभानु नन्दिनी, उठे उनींदे भोर ॥ 
डगमगात पग परत शिथिल गति, परसत नख ससि-छोर । 
दसन-वसन खंडित मषि मंडित, गंड तिलक कछु थोर ॥ 
दुरत न कच-करजन के रोके, अरुन नैंन अलिचोर । 
(जै श्री) हित हरिवंश सँभार न तन-मन, सुरत-समुद्र झकोर`,
    meaningHi: `आज वन में जुगल किशोर राजते—नंदनंदन और वृषभानु-नंदिनी उनींदे प्रात उठे। डगमगाते पग, शिथिल गति, नख से शशि छूते। दसन-वसन खंडित, मसि-मंडित गंड, तिलक थोड़ा। केश-कंघी से नहीं दुरता, अरुण नेत्र भ्रमर-चोर। हित हरिवंश: तन-मन संभाल नहीं, सुरत-समुद्र की झकोर।`,
    meaningEn: `Today the Twin Kishoras shine in the woods — Nanda’s son and Vrishabhanu’s daughter risen drowsy at dawn. Swaying feet, slack gait, nails grazing the moon-marks. Bitten lips, collyrium-stained cheek, tilak faint. Hair will not stay by comb, crimson eyes bee-thieves. Hit Harivansh: body and mind are unheld — a surge of the ocean of union.`,
    art: "manuscript",
  },
  {
    n: 34,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "साँकरी कुंज-वीथि",
    original: `वन की कुंजन-कुंजन डोलन । 
निकसत निपट साँकरी बीथिन, 
परसत नाहिं निचोलन ॥
प्रात काल रजनी सब जागे, सूचत सुख दृग लोलन । 
आलसवन्त अरुण अति व्याकुल, कछु उपजत गति गोलन ॥ 
निर्त्तन भृकुटि वदन अम्बुज मृदु, सरस हास मधु बोलन । 
अति आसक्त लाल अलि लम्पट, बस कीने बिनु मोलन ॥ 
बिलुलित सिथिल श्याम छूटी लट, राजत रुचिर कपोलन । 
रति विपरित चुम्बन परिरम्भन, चिबुक चारु टक टोलन ॥ 
कबहुँ स्रमित किसलय सिज्या पर, मुख अंचल झक झोलन । 
दिन हरिवंश दासि हिय सींचत, वारिधि केलि कलोलन`,
    meaningHi: `वन की कुंजों-कुंजों में डोलन। साँकरी वीथियों से निकलते निचोल भी नहीं छूता। प्रात सूचित करता है सुख से लोल नेत्र। आलसवंत अरुण व्याकुल, गोलक की गति। मृदु हास, मधु बोल, भृकुटि नृत्य। लाल अति आसक्त, बिना मोल वश किए। श्याम की छूटी लट कपोल पर। कभी किसलय-सेज पर श्रम। हित हरिवंश की दासी का हृदय केलि-कलोल से सींचा जाता है।`,
    meaningEn: `They sway from bower to bower. In the narrow lanes even the wrap is not touched. Dawn announces joy in restless eyes. Languid, crimson, agitated, pupils rolling. Soft laugh, honey speech, dancing brows. Lal is utterly attached, having won without price. Shyama’s fallen lock on the cheek. Sometimes fatigue on the leaf-bed. Hit Harivansh’s dasi’s heart is watered by these sport-waves.`,
    art: "manuscript",
  },
  {
    n: 35,
    raag: "देवगंधार",
    raagEn: "Devagandhār",
    raagMood: "नख-शिख, निकुंज, हिंडोल",
    theme: "हिंडोल",
    original: `झूलत दोऊ नवल किशोर ।
रजनी-जनित रंग सुख सूचत, अंग-अंग उठि भोर ॥
अति अनुराग भरे मिलि गावत, सुर मंदर कल घोर । 
बीच-बीच प्रीतम चित चोरत, प्रिया नैंन की कोर ॥ 
अबला अति सुकुमार डरत मन, वर हिंडोर झकोर । 
पुलकि-पुलकि प्रीतम उर लागत, दै नव उरज अँकोर ॥
अरुझी विमल माल कंकन सौं, कुंडल सौं कच डोर । 
वेपथ जुत क्यौं बनैं विवेचित, आनँद बढ्यौ न थोर ॥ 
निरखि निरखि फूलत ललितादिक, विवि मुख चन्द्र चकोर ।
दै असीस हरिवंश प्रसंसत, करि अंचल की छोर`,
    meaningHi: `दोनों नवल किशोर झूलते हैं। रजनी का रंग प्रात अंग-अंग से उठता है। अनुराग भर मिल गाते, सुर मंद। बीच-बीच प्रीतम प्रिया के नेत्र-कोर से चित्त चुराते। अबला सुकुमार हिंडोल की झकोर से डरती, पुलकित प्रीतम उर लगती। माल-कंकन-कुंडल उलझे। आनंद की थाह नहीं। ललितादिक दोनों मुख-चंद्र पर चकोर-सी फूलती हैं। हित हरिवंश आँचल की छोर से आशीष देते हैं।`,
    meaningEn: `Both new Kishoras swing. Night’s colour rises in every limb at dawn. Full of love they sing together, a slow drone. Now and then the Beloved steals her mind from the corner of her eye. The tender girl fears the swing’s jolt and, thrilled, clings to His chest. Garland, bangles, earrings tangle. Bliss has no bound. Lalita’s group blooms like chakoras on both moon-faces. Hit Harivansh blesses with the veil’s edge.`,
    art: "hindola",
  },
  {
    n: 36,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "यमुना रास",
    original: `आज वन नीकौ रास बनायौ । 
पुलिन पवित्र सुभग यमुना तट, मोहन बेनु बजायौ ॥ 
कल कंकन किंकिनि नूपुर धुनि, सुनि खग-मृग सचु पायौ । 
जुवतिनु मण्डल मध्य श्याम घन, सारंग राग जमायौ ॥ 
ताल मृदंग उपंग मुरज डफ, मिलि रस सिन्धु बढ़ायौ । 
विविध विशद वृषभानु नन्दिनी, अंग सुधंग दिखायौ ॥ 
अभिनय-निपुन लटकि लट लोचन, भृकुटि अनंग नचायौ। 
तत्ताथेई (ताथेई) धरत नूतन गति, पति ब्रजराज रिझायौ ॥ 
सकल उदार नृपति चूड़ामणि, सुख-वारिद बरसायौ। 
परिरम्भन चुम्बन आलिंगन, उचित जुवति जन पायौ ॥ 
बरसत कुसुम मुदित नभनायक, इन्द्र निसान बजायौ । 
(जै श्री) हित हरिवंश रसिक राधापति, जस-वितान जग छायो`,
    meaningHi: `आज वन में नीका रास बना। पवित्र यमुना-पुलिन, मोहन ने वेणु बजाई। कंकन-किंकिणी-नूपुर ध्वनि सुन खग-मृग सुखी। युवती-मंडल मध्य श्यामघन ने सारंग राग जमाया। ताल-मृदंग-उपंग-मुरज-डफ से रस-सिंधु बढ़ा। वृषभानु-नंदिनी ने अंग-सुधंग दिखाया, अभिनय-निपुण लट-लोचन, भृकुटि से अनंग नचाया। ता-थेई की नूतन गति से ब्रजराज रीझे। इंद्र ने निशान बजाया। हित हरिवंश: रसिक राधापति का यश-वितान जग छाया।`,
    meaningEn: `Today a fine rasa was made in the woods. On Yamuna’s holy bank Mohan played the flute. Birds and deer rejoiced at bangles, bells and anklets. In the girls’ circle Ghanashyama raised raga Sarang. Tala, mridang, upang, muraj, daff swelled the ocean of rasa. Vrishabhanu’s daughter showed perfect limbs; skilled in abhinaya, her lock-eyes and brow made Kama dance. With new ta-thei steps she pleased Braj’s king. Indra sounded drums. Hit Harivansh: the canopy of rasika Radhapati’s fame covers the world.`,
    art: "raslila",
  },
  {
    n: 37,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "मानिनी निमंत्रण",
    original: `चलहि किन मानिनि कुंज कुटीर । 
तो बिनु कुँवर कोटि बनिता जुत, मथत मदन की पीर ॥ 
गद-गद सुर, विरहाकुल, पुलकित, स्रवत बिलोचन नीर ।
क्वासि-क्वासि वृषभानु नन्दिनी, बिलपत विपिन अधीर ॥
वंशी विसिख, व्याल मालावलि, पंचानन पिक कीर । 
मलयज गरल, हुतासन मारुत, साखामृग रिपु चीर ॥ 
(जै श्री) हित हरिवंश परम कोमल चित, चपल चली पिय तीर । 
सुनि भयभीत बज्र को पंजर, सुरत-सूर रणधीर`,
    meaningHi: `मानिनी, कुंज-कुटीर क्यों नहीं चलतीं? तुम्हारे बिना कुँवर कोटि बनिताओं के संग भी मदन-पीर मथते हैं। गदगद स्वर, विरहाकुल, पुलकित, नेत्र-नीर। ‘क्वासी-क्वासी वृषभानु-नंदिनी’ कह वन में अधीर विलाप। वंशी बाण, माला व्याल, पिक-कीर सिंह, मलयज गरल, पवन अग्नि। हित हरिवंश: कोमल चित्त चपल पिय-तीर चली; बज्र-पिंजर से भी न डरने वाली सुरत-सूर रणधीर।`,
    meaningEn: `Proud one, why not go to the bower-hut? Without you the Prince, even among crores of women, churns the pain of Madana. Voice choking, love-sick, thrilled, tears. He cries ‘where is Vrishabhanu’s daughter?’ wandering the grove. The flute is an arrow, the garland a snake, cuckoo a lion, sandal poison, breeze fire. Hit Harivansh: the tender heart went quickly to His bank — a love-heroine whom even a thunderbolt-cage cannot frighten.`,
    art: "manuscript",
  },
  {
    n: 38,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "आतुर आह्वान",
    original: `बेगि चलहि उठि गहर करत कत, निकुंज बुलावत लाल । 
हा राधा-राधिका पुकारत, निरखि मदन गज ढाल ।। 
करत सहाय शरद शशि मारुत, फूटि मिली उर माल । 
दुर्गम तकत समर अति कातर, करहि न पिय प्रतिपाल ॥ 
(जै श्री) हित हरिवंश चली अति आतुर, स्रवन सुनत तेहि काल। 
लै राखे गिरि-कुच बिच सुन्दर, सुरत-सूर ब्रजबाल`,
    meaningHi: `बेगि उठो, गहर क्यों? निकुंज में लाल बुलाते हैं, ‘हा राधा-राधिका’ पुकारते, मदन-गज की ढाल निरख। शरद-शशि और मारुत सहायक, फूटी उर-माल। दुर्गम समर में कातर, पिय प्रतिपाल नहीं करते। हित हरिवंश: श्रवण होते ही आतुर चलीं; गिरि-कुच बीच सुरत-सूर ब्रजांगना ने लाल को रखा।`,
    meaningEn: `Rise quickly, why this delay? Lal calls in the nikunja, crying ‘Ha Radha-Radhika,’ seeing Madana’s elephant-shield. Autumn moon and wind help; the chest-garland has burst. In a hard battle He is helpless if you do not protect Him. Hit Harivansh: the instant she heard, she went in haste; the Braj heroine, love’s warrior, held Him between the hills of her bosom.`,
    art: "manuscript",
  },
  {
    n: 39,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "निकुंज भवन बुलावा",
    original: `खेल्यौ लाल चाहत रवन ।
रचि-रचि अपने हाथ सँवारयौ, निकुंज भवन ॥ 
रजनी शरद मंद सौरभ सौं, शीतल पवन । 
तो बिनु कुँवरि काम की वेदन, मेटव कवन ॥ 
चलहि न चपल बाल-मृगनैंनी, तजिव मवन । 
(जै श्री) हित हरिवंश मिलव प्यारे की, आरति-दवन`,
    meaningHi: `लाल रमण खेलना चाहते हैं। अपने हाथों रच-रच निकुंज-भवन सँवारा है। शरद रात्रि, मंद सौरभ, शीतल पवन। कुँवरी, तुम्हारे बिना काम-वेदना कौन मिटाए? चपल बाल-मृगनयनी, मवन त्यागो। हित हरिवंश: प्यारे की आरति-दाह मिटाने चलो।`,
    meaningEn: `Lal wishes to sport in union. With His own hands He has adorned the nikunja-house. Autumn night, mild fragrance, cool wind. Princess, without you who will quench desire’s pain? Quick child-doe-eyed one, drop your pride. Hit Harivansh: go, extinguish the Beloved’s burning.`,
    art: "manuscript",
  },
  {
    n: 40,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "बैठे लाल",
    original: `बैठे लाल निकुंज भवन ।
रजनी रुचिर, मल्लिका मुकुलित, त्रिविध पवन ॥ 
तू सखि काम केलि, मनमोहन, मदन दवन । 
वृथा गहर कत करत कृसोदरि, कारन कवन ॥ 
चपल चली तन की सुध बिसरी, सुनत श्रवन । 
(जै श्री) हित हरिवंश मिले रस-लंपट, राधिका रवन`,
    meaningHi: `लाल निकुंज-भवन में बैठे हैं। रुचिर रजनी, मल्लिका मुकुलित, त्रिविध पवन। सखी, तुम काम-केलि की, मनमोहन मदन-दहन। कृशोदरी व्यर्थ गहर क्यों? कारण क्या? श्रवण होते ही तन की सुध भूली चपल चली। हित हरिवंश: रस-लंपट राधिका-रमण से मिल गईं।`,
    meaningEn: `Lal sits in the nikunja-house. A lovely night, mallika in bud, threefold breeze. Sakhi, you are made for love-play; Manmohan is Madana’s fire. Slender one, why delay in vain? What cause? Hearing, she forgot her body and went quickly. Hit Harivansh: she met the rasa-thirsty Radhika-ramana.`,
    art: "manuscript",
  },
  {
    n: 41,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "प्रीति की रीति",
    original: `प्रीति की रीति रँगीलौई जानै । 
जद्यपि सकल लोक चूड़ामणि, दीन अपनपौ मानै ॥ 
यमुना पुलिन निकुंज भवन में, मान मानिनी ठानै । 
निकट नवीन कोटि कामिनि कुल, धीरज मनहिं न आनै ॥ 
नस्वर नेह चपल मधुकर ज्यौं, आन-आन सौं बानै । 
(जै श्री) हित हरिवंश चतुर सोई लालहिं, छाँड़ि मैंड़ पहिचानै`,
    meaningHi: `प्रीति की रीति रंगीला ही जानता है। यद्यपि सकल लोक के चूड़ामणि हैं, फिर भी अपनापन दीन मानते हैं। यमुना-पुलिन निकुंज में मानिनी मान ठानती है; निकट नवीन कोटि कामिनी-कुल से भी धीरज नहीं आता। नश्वर स्नेह चपल मधुकर-सा और-और पर बाँधता है। हित हरिवंश: चतुर वही जो लाल को पहचान, मैना छोड़।`,
    meaningEn: `Only the coloured-in-love knows love’s way. Though He is crest-jewel of all worlds, He counts Himself lowly as her own. On Yamuna’s bank in the bower the proud heroine takes a huff; even crores of nearby new beauties cannot steady His mind. Perishable affection, like a fickle bee, binds to another and another. Hit Harivansh: clever is she who knows Lal and leaves the myna’s chatter.`,
    art: "manuscript",
  },
  {
    n: 42,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "प्रीति की बे-कानि",
    original: `प्रीति न काहू की कानि विचारै । 
मारग अपमारग विथकित मन, को अनुसरत निवारै ॥
ज्यौं सरिता सावन जल उमगत, सनमुख सिन्धु सिधारै ।
ज्यौं नादहि मन दिये कुरंगन, प्रगट पारधी मारै ॥ 
(जै श्री) हित हरिवंश हिलग सारंग ज्यौं, सलभ सरीरहि जारै ।
नाइक निपुन नवल मोहन बिनु, कौन अपनपौ हारै`,
    meaningHi: `प्रीति किसी की कानि नहीं विचारती। मार्ग-अपमार्ग पर विथकित मन को कौन रोकता है? जैसे सावन की सरिता उमड़ कर साक्षात् सिंधु को जाती है; जैसे नादा हुआ मृग मन देकर व्याध के सामने मरता है; जैसे सारंग और शलभ अपने देह जलाते हैं। हित हरिवंश: निपुण नवल मोहन बिना अपना हारना कौन जाने?`,
    meaningEn: `Love considers no one’s honour. Who can stop a mind stunned on right path or wrong? As a Sawan river swells and goes straight to the sea; as a calling deer gives its mind and dies before the hunter; as the saranga bird and the moth burn their own bodies. Hit Harivansh: without skilled new Mohan, who knows how to lose the self?`,
    art: "manuscript",
  },
  {
    n: 43,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "दूती-वर्णन",
    original: `अति नागरि वृषभानु किशोरी ।
सुनि दूतिका चपल मृगनैंनी, 
आकर्षत चितवत चित गोरी ॥
श्रीफल उरज कंचन-सी देही, 
कटि केहरि गुण-सिंधु-झकोरी । 
बैंनी भुजंग, चन्द्रसत बदनी, 
कदलि जंघ, जलचर गति चोरी ॥ 
सुनि हरिवंश आज रजनी-मुख,
बन मिलाइ मेरी निज जोरी।
यद्यपि मान समेत भामिनी, 
सुनि कत रहत भली जिय भोरी`,
    meaningHi: `अति नागरी वृषभानु-किशोरी। दूतिका कहती है: चपल मृगनयनी चितवन से चित खींचती है। श्रीफल-उर, कंचन-देह, केहरी-कटि, गुण-सिंधु। बेणी भुजंग, चंद्र-वदन, कदली-जंघा, जलचर-गति। हित हरिवंश: आज रजनी-मुख वन में मेरी निज जोड़ी मिले। यद्यपि मान सहित है, फिर भी भली-भोली जिय में क्यों रहती?`,
    meaningEn: `Most clever Vrishabhanu-kishori. The messenger: the quick doe-eyed one draws the heart by a glance. Fruit-bosom, golden body, lion-waist, an ocean of qualities. Braid a snake, moon-face, banana-thighs, fish-gait. Hit Harivansh: at nightfall in the woods my own pair will meet. Though she has pride, why stay simple in the heart?`,
    art: "manuscript",
  },
  {
    n: 44,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "वृंदावन बुलावा",
    original: `चलि सुन्दरि, बोली वृन्दावन ।
कामिनि, कण्ठ लागि किन राजहि,
तू दामिनि, मोहन नूतन घन ॥ 
कंचुकि सुरंग, विविध रंग सारी, 
नख-जुग-ऊन बने तेरे तन । 
ये सब उचित नवल मोहन कौं, 
श्रीफल कुच, जोवन आगम-धन ॥ 
अतिसय प्रीति हुती अन्तर गति, 
(जै श्री) हित हरिवंश चली मुकुलित मन । 
निविड़ निकुंज मिले रस-सागर, 
जीते सत रतिराज सुरत रन`,
    meaningHi: `चलो सुंदरी, वृंदावन बोलता है। कामिनी, कण्ठ लगो, राजो—तुम दामिनी, मोहन नूतन घन। सुरंग कंचुकी, रंग-साड़ी, नख-य ug शोभा। ये सब नवल मोहन के योग्य; श्रीफल-कुच यौवन का आगम-धन। अंतर में अति प्रीति थी। हित हरिवंश: मुकुलित मन चली, निविड़ निकुंज में रस-सागर से मिली, रतिराज का समर जीता।`,
    meaningEn: `Come, beauty — Vrindavan calls. Lady, take His neck, reign — you are lightning, Mohan a new cloud. Bright bodice, coloured sari, nail-moon splendour. All this befits new Mohan; the fruit-bosom is youth’s incoming treasure. Love was deep within. Hit Harivansh: blooming-hearted she went, met the ocean of rasa in the dense bower, and won the love-god’s war.`,
    art: "manuscript",
  },
  {
    n: 45,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "शृंगार कर आना",
    original: `आवत श्रीवृषभानु दुलारी । 
रूप-रासि अति चतुर-शिरोमणि, अंग-अंग सुकुमारी ॥ 
प्रथम उबटि, मज्जन करि सज्जित, नील-बरन तन सारी । 
गूँथित अलक, तिलक कृत सुन्दर, सैंदुर माँग सँवारी ॥ 
मृगज समान नैंन अंजन जुत, रुचिर रेख अनुसारी । 
जटित लवंग ललित नासा पर, दसनावलि कृत कारी ॥ 
श्रीफल उरज, कसूँभी कंचुकि कसि, ऊपर हार छबि न्यारी । 
कृस कटि उदर गंभीर नाभिपुट, जघन नितम्बन भारी ॥ 
मनौं मृणाल भूषण भूषित भुज, श्याम अंस पर डारी । 
(जै श्री) हित हरिवंश जुगल करिनी-गज, बिहरत वन पिय-प्यारी`,
    meaningHi: `आती हैं श्रीवृषभानु-दुलारी—रूप-राशि, चतुर-शिरोमणि, अंग-अंग सुकुमार। उबटन-मज्जन, नील साड़ी, गुँथी अलक, सुंदर तिलक, सेंदूर-माँग। मृग-सम अंजन-नेत्र, लौंग नासिका, दंत-पंक्ति श्याम की। कसूंभी कंचुकी, हार। कृश कटि, गंभीर नाभि, भारी नितंब। मृणाल-भुज श्याम के अंश पर। हित हरिवंश: करिनी-गज युगल वन में पिय-प्यारी बिहरते।`,
    meaningEn: `Vrishabhanu’s darling comes — a heap of beauty, crest of cleverness, every limb tender. Paste and bath, blue sari, braided locks, fair tilak, sindur in the parting. Deer-eyes with collyrium, clove in the nose, teeth dark-edged. Saffron bodice, necklace. Slim waist, deep navel, heavy hips. Lotus-stalk arms on Shyama’s shoulder. Hit Harivansh: the cow-elephant and elephant pair sport in the woods as Beloved and Dear.`,
    art: "cover-yugal",
  },
  {
    n: 46,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "शरद भुज-मेलि",
    original: `विपिन घन कुंज रति केलि भुज मेलि रुचि, 
श्याम-श्यामा मिले शरद की जामिनी । 
हृदै अति फूल सम तूल पिय नागरी, 
करिनि-करि मत्त मनौं विविध गुन रामिनी ॥ 
सरस गति हास-परिहास आवेस बस, 
दलित दल मदन-बल कोक रस कामिनी । 
(जै श्री) हित हरिवंश सुनि लाल लावन्य भिदे, 
प्रिया अति सूर सुख सुरत संग्रामिनी`,
    meaningHi: `विपिन के घन कुंज में रति-केलि, भुज मिला, रुचि से श्याम-श्यामा शरद जामिनी में मिले। हृदय फूल-से हलके, करिनी-करी मत्त जैसे। सरस गति, हास-परिहास, आवेश; मदन-बल दलित, कोक-रस कामिनी। हित हरिवंश: लाल का लावण्य भिद गया; प्रिया अति सूर, सुख की सुरत-संग्रामिनी।`,
    meaningEn: `In a dense forest bower, love-play, arms joined — Shyama-Shyama met on an autumn night with delight. Hearts light as flowers, like a rutting elephant-pair. Sweet gait, laughter, passion; Madana’s force crushed, a heroine of the rasa of chakva-chakvi. Hit Harivansh: Lal’s loveliness pierced; Priya is a great heroine, a warrior of joy’s union.`,
    art: "manuscript",
  },
  {
    n: 47,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "प्रतिबिंब लीला",
    original: `बन की लीला लालहि भावै । 
पत्र-प्रसून बीच प्रतिबिंबहिं, नख-सिख प्रिया जनावै ॥ 
सकुच न सकत प्रगट परिरम्भन, अलि लम्पट दुरि धावै । 
संभ्रम देत कुलक कल कामिनि, रति-रण-कलह मचावै ॥ 
उलटी सबै समुझि नैंननि में, अंजन रेख बनावै । 
(जै श्री) हित हरिवंश प्रीति रीति बस, सजनी श्याम कहावै`,
    meaningHi: `बन की लीला लाल को भाती है। पत्र-प्रसून में प्रिया का नख-शिख प्रतिबिंब दिखाते हैं। सकुच से प्रगट परिरंभन नहीं कर सकते, अलि-लंपट दूर भागते। कुल-कामिनी संभ्रम देती, रति-रण-कलह मचाती। उलटी समझ नेत्रों में अंजन-रेख बनाती। हित हरिवंश: प्रीति-रीति बस सजनी श्याम कहलाती है।`,
    meaningEn: `The sports of the woods please Lal. In leaves and blossoms He shows Priya her nail-to-crown reflection. From shyness He cannot openly embrace; the thirsty bee flees far. The noble heroine startles Him and raises a love-battle. She paints collyrium-lines reversed in the eyes. Hit Harivansh: ruled by love’s way, sakhi, she is called Shyama.`,
    art: "manuscript",
  },
  {
    n: 48,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "साज-सिंगार जोड़ी",
    original: `बनी वृषभानु नन्दिनी आजु । 
भूषन-वसन विविध पहिरे तन, पिय मोहन हित साजु ॥ 
हाव-भाव लावन्य भृकुटि लट, हरत जुवति-जन पाजु । 
ताल भेद औघर सुर सूचत, नूपुर किंकिणि बाजु ॥ 
नव निकुंज अभिराम श्याम सँग, नीकौ बन्यौ समाजु । 
(जै श्री) हित हरिवंश विलास-रास जुत, जोरी अविचल राजु`,
    meaningHi: `आज वृषभानु-नंदिनी बनी—विविध भूषण-वसन, पिय मोहन के हित साज। हाव-भाव, लावण्य, भृकुटि-लट युवती-जन का पासा हरते। ताल-भेद, औघर सुर, नूपुर-किंकिणी बाज। नव निकुंज में श्याम संग नीका समाज। हित हरिवंश: विलास-रास युक्त जोड़ी अविचल राज।`,
    meaningEn: `Today Vrishabhanu’s daughter is arrayed — many ornaments and clothes, dressed for Beloved Mohan. Gestures, loveliness, brow-lock steal the stake of other girls. Tala-divisions, rare notes, anklets and bells sound. In the new bower a fine assembly with Shyama. Hit Harivansh: the pair, joined in rasa-sport, reigns unshaken.`,
    art: "manuscript",
  },
  {
    n: 49,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "गिरि-गहवर केलि",
    original: `देखि सखी राधा पिय केलि । 
ये दोऊ खोरि, खिरक गिरि गहवर, 
बिहरत कुँवर कण्ठ भुज मेलि ॥ 
ये दोऊ नवलकिशोर रूप निधि, 
विटप तमाल कनक मनौं बेलि । 
अधर अदन चुम्बन-परिरम्भन, 
तन पुलकित आनँद रस झेलि ॥ 
पट-बंधन कंचुकि कुच परसत, 
कोप कपट निरखत कर पेलि । 
(जै श्री) हित हरिवंश लाल रस लंपट, 
धाइ धरत उर बीच सकेलि`,
    meaningHi: `सखी, राधा-पिय की केलि देखो। दोनों खोर, खिड़की, गिरि-गहवर में कुँवर कंठ-भुज मिला बिहरते। नवल किशोर रूप-निधि—तमाल वृक्ष और कनक-बेलि जैसे। अधर-आस्वाद, चुंबन-परिरंभन, तन पुलकित। पट-बंधन कंचुकी कुच परसत, कोप-कपट से कर पेलती। हित हरिवंश: लाल रस-लंपट धाय उर बीच सकेल लेते हैं।`,
    meaningEn: `Sakhi, see Radha and the Beloved’s play. In lanes, windows and mountain-caves the Prince sports with neck and arms joined. The new Kishoras are a treasure of beauty — tamala tree and gold vine. Lip-taste, kiss and embrace, the body thrilled. He touches the bodice-knot; she, with feigned anger, pushes the hand. Hit Harivansh: rasa-thirsty Lal runs and gathers her to His chest.`,
    art: "manuscript",
  },
  {
    n: 50,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "कमल-दल सेज",
    original: `नवलनागरि नवल नागर किशोर मिलि, 
कुंज कोमल कमल दलन सिज्या रची । 
गौर साँवल अंग रुचिर तापर मिले, 
सरस मनि नील मनों मृदुल कंचन खची ॥ 
सुरत नीवी निबन्ध हेतु प्रिय मानिनी, 
प्रिया की भुजनि में कलह मोहन मची। 
सुभग श्रीफल उरज पानि परसत रोष, 
हुँकार गर्व दृग-भंगि भामिनी लची ॥ 
कोक कोटिक रभस रहसि हरिवंश हित, 
विविध कल माधुरी किमपि नाहिन बची। 
प्रणयमय रसिक ललितादि लोचन चषक, 
पिवत मकरंद सुख-रासि अंतर सची`,
    meaningHi: `नवल नागरी और नवल नागर किशोर मिल, कुंज में कोमल कमल-दलों की शय्या रची। गौर-साँवल अंग रुचिर मिले, मानो नील मणि में मृदुल कंचन खचा हो। सुरत में नीवी-बंध हेतु प्रिय मानिनी; प्रिया की भुजाओं में मोहन कलह मचाते। श्रीफल-उर पर पाणि, रोष, हुंकार, दृष्टि-भंगि। कोक-कोटि रहसि। हित हरिवंश: ललितादिक लोचन-चषक से मकरंद पीती हैं।`,
    meaningEn: `New Nagari and new Nagara Kishora meet; in the bower a bed of soft lotus-petals is laid. Fair and dark limbs join, as if soft gold were inlaid in blue gem. For the waist-knot the dear proud one; Mohan makes a tussle in her arms. Hand on the fruit-bosom, anger, a hum, a glance-curve. Crores of chakva-sports in secret. Hit Harivansh: Lalita’s group drinks honey from the cup of the eyes.`,
    art: "manuscript",
  },
  {
    n: 51,
    raag: "सारंग",
    raagEn: "Sārang",
    raagMood: "रास, मान, दान, शृंगार",
    theme: "दान-लीला",
    original: `दान दै री नवल किशोरी । 
माँगत लाल लाड़िलौ नागर, 
प्रगट भई दिन-दिन की चोरी ॥ 
नव नारंग कनक हीरावलि, 
विद्रुम सरस जलज मनि गोरी । 
पूरित रस पीयूष जुगल घट, 
कमल कदलि खंजन की जोरी ॥ 
तोपै सकल सौंज दामन की, 
कत सतरात कुटिल दृग भोरी। 
नूपुर रव किंकिनी पिसुन घर, 
(जै श्री) हित हरिवंश कहत नहिं थोरी`,
    meaningHi: `दान दे री नवल किशोरी। लाड़िला नागर लाल माँगते हैं, दिन-दिन की चोरी प्रगट हुई। नव नारंगी, कनक हीरावली, प्रवाल, सरस जलज-मणि गोरी। रस-पीयूष से पूर्ण जुगल घट, कमल-कदली-खंजन की जोड़ी। दामन की सारी साज तुझ पर; कटिल दृष्टि से क्यों सतराती हो भोली? नूपुर-रव, किंकिणी चुगल। हित हरिवंश थोड़ा नहीं कहते।`,
    meaningEn: `Give the toll, new Kishori. Darling clever Lal asks; day-by-day theft has come to light. Fresh oranges, gold and diamond-strings, coral, a fair lotus-gem. Twin pitchers full of nectar-rasa, a pair of lotus, plantain and wagtail. All the tax-gear is on you; why shrink with a crooked glance, simple one? Anklets and bells tell tales. Hit Harivansh does not say a little.`,
    art: "manuscript",
  },
  {
    n: 52,
    raag: "मलार",
    raagEn: "Malār",
    raagMood: "सौंदर्य, वर्षा, नव नेह",
    theme: "सौंदर्य की सीमा",
    original: `देखौ माई, सुन्दरता की सींवाँ । 
ब्रज नवतरुणि कदंब नागरी, 
निरखि करत अधग्रीवाँ ॥ 
जो कोऊ कोटि कलप लगि जीवै, 
रसना कोटिक पावै । 
तऊ रुचिर वदनारविंद की, 
शोभा कहत न आवै ॥ 
देव-लोक, भू-लोक, रसातल, 
सुनि कवि-कुल मति डरिये । 
सहज माधुरी अंग-अंग की, 
कहि कासौं पटतरिये ॥ 
(जै श्री) हित हरिवंश प्रताप, रूप, गुण, 
वय, बल, श्याम उजागर । 
जाकी भ्रू-विलास बस पशुरिव, 
दिन विथकित रस सागर`,
    meaningHi: `देखो माई, सुंदरता की सीमा। ब्रज की नव तरुणी-कदंब की नागरी को निहार गर्दन झुक जाती है। कोटि कल्प जीवें, कोटि रसना पाएँ, तब भी रुचिर वदनारविंद की शोभा कही नहीं जाती। देव-भू-रसातल के कवि-कुल की मति दब जाए। अंग-अंग की सहज माधुरी किससे उपमा? हित हरिवंश: श्याम का प्रताप-रूप-गुण-वय-बल उजागर; जिनकी भ्रू-विलास से पशु-से विथकित रस-सागर।`,
    meaningEn: `See, mother, beauty’s very limit. Beholding the Nagari, crown of Braj’s young women, the neck bows. Live crores of kalpas, gain crores of tongues — still the lotus-face’s splendour cannot be told. Poets of heaven, earth and netherworld lose their wits. With what to compare the innate sweetness of every limb? Hit Harivansh: Shyama’s glory, form, quality, youth and strength are manifest; by her brow-play the ocean of rasa is stunned like a beast.`,
    art: "manuscript",
  },
  {
    n: 53,
    raag: "मलार",
    raagEn: "Malār",
    raagMood: "सौंदर्य, वर्षा, नव नेह",
    theme: "अबला का बल",
    original: `देखौ माई अबला कै बल-रासि । 
अति गज मत्त निरंकुश मोहन, निरखि बँधे लट-पासि ॥ 
अब ही पंगु भई मन की गति, बिनु उद्दिम अनियास । 
तब की कहा कहौं जब पिय प्रति, चाहत भृकुटि विलास ॥ 
कच संजमन व्याज भुज दरसत, मुसिकन वदन विकास । 
हा-हरिवंश अनीति रीति हित, कत डारत तन त्रास`,
    meaningHi: `देखो माई, अबला की बल-राशि। मत्त निरंकुश गज-से मोहन लता-पाश में बँधे। अभी मन की गति पंगु हो गई बिना उद्योग। जब पिय भृकुटि-विलास चाहते थे तब की क्या कहूँ। केश सँवारने के व्याज भुज दिखा, मुसकान से वदन विकास। हा-हित हरिवंश, यह अन्याय-रीति क्यों तन पर त्रास डालती है?`,
    meaningEn: `See, mother, the heap of a ‘weak’ woman’s strength. Mohan, a rutting unchecked elephant, is bound in a vine-snare. Already the mind’s gait is lame without effort. What to say of when the Beloved desired a brow-play. On the pretext of arranging hair she showed an arm; a smile opened the face. Ha Hit Harivansh — why does this unjust way put the body to pain?`,
    art: "manuscript",
  },
  {
    n: 54,
    raag: "मलार",
    raagEn: "Malār",
    raagMood: "सौंदर्य, वर्षा, नव नेह",
    theme: "नया नेह / मलार",
    original: `नयौ नेह, नव रंग, नयौ रस, नवल श्याम वृषभानु किशोरी । 
नव पीताम्बर, नवल चूनरी नई-नई बूँदन भीजत गोरी ॥ 
नव वृन्दावन हरित मनोहर, नव चातक बोलत मोर-मोरी । 
नव मुरली जु मलार नई गति, स्रवन सुनत आये घनघोरी ॥ 
नव भूषण नव मुकुट बिराजत, नई-नई उरप लेत थोरी-थोरी । 
(जै श्री) हित हरिवंश असीस देत मुख, चिरजीवौ भूतल यह जोरी`,
    meaningHi: `नया नेह, नव रंग, नया रस—नवल श्याम और वृषभानु-किशोरी। नव पीतांबर, नवल चुनरी, नई-नई बूंदों से गोरी भीगती। नव हरित मनोरम वृंदावन, नव चातक, मोर-मोरी। नव मुरली मलार की नई गति, श्रवण होते घनघोर आए। नव भूषण, नव मुकुट, नई-नई उरप थोड़ी-थोड़ी। हित हरिवंश मुख आशीष: यह जोड़ी भूतल पर चिरंजीवी हो।`,
    meaningEn: `New love, new colour, new rasa — new Shyama and Vrishabhanu-kishori. New yellow silk, new veil, the fair one wet with fresh raindrops. New green charming Vrindavan, new chataka, peacock and peahen. A new flute in a new gait of Malhar; hearing, the dense clouds came. New ornaments, new crown, little new twists of the body. Hit Harivansh blesses: may this pair live long upon the earth.`,
    art: "yamuna",
  },
  {
    n: 55,
    raag: "मलार",
    raagEn: "Malār",
    raagMood: "सौंदर्य, वर्षा, नव नेह",
    theme: "दो दामिनी",
    original: `आजु दोऊ दामिनि मिलि बहसी । 
बिच लै श्याम घटा अति नूतन, ताके रंग रसी ॥ 
एक चमकि चहुँ ओर सखी री, अपने सुभाय लसी । 
आई एक सरस गहनी में, दुहुँ भुज बीच बसी ॥ 
अम्बुज नील उभय विधु राजत, तिनकी चलन खसी । 
(जै श्री) हित हरिवंश लोभ भेंटन मन, पूरन शरद शशी`,
    meaningHi: `आज दो दामिनियाँ मिल बहसीं, बीच में अति नूतन श्याम-घटा, उसके रंग में रसी। एक चहुँ ओर चमकी अपने स्वभाव से; एक सरस गहनों में आई और दोनों भुजाओं के बीच बसी। अंबुज और नील दोनों बिधु राजते, उनकी चलन-खसक। हित हरिवंश: भेंट के लोभ में मन पूर्ण शरद-शशि हो गया।`,
    meaningEn: `Today two lightnings met and laughed, taking between them a very new dark cloud, soaked in its colour. One flashed on all sides in her own nature; one came in sweet jewels and settled between both arms. Lotus and blue — both moons shine, their slight shift. Hit Harivansh: in the greed of meeting, the mind became the full autumn moon.`,
    art: "manuscript",
  },
  {
    n: 56,
    raag: "गौड़",
    raagEn: "Gaud",
    raagMood: "नित्य रंग आशीष",
    theme: "आशीष / नित्य रंग",
    original: `हौं बलिजाँऊ नागरी श्याम । 
ऐसे ही रंग करौ निशि-वासर, 
वृन्दाविपिन कुटी अभिराम ॥ 
हास विलास सुरत रस सींचन, 
पशुपति-दग्ध जिवावत काम। 
(जै श्री) हित हरिवंश लोल लोचन अलि, 
करहु न सफल सकल सुखधाम`,
    meaningHi: `हौं बलि जाऊँ नागरी-श्याम। ऐसे ही रंग करो निशि-वासर, वृंदावन की कुटी अभिराम। हास-विलास-सुरत रस से सींचो, पशुपति-दग्ध काम को जिलाओ। हित हरिवंश: लोल लोचन-अलि, सकल सुखधाम को सफल करो।`,
    meaningEn: `I become an offering, Nagari-Shyama. Sport in this colour night and day, in Vrindavan’s lovely hut. Water with laughter, play and love-rasa; revive Kama whom Pashupati burned. Hit Harivansh: restless bee-eyes, make the whole abode of joy bear fruit.`,
    art: "manuscript",
  },
  {
    n: 57,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "वृंदावन महिमा / होरी-हिंडोल",
    original: `प्रथम यथामति प्रणऊँ, श्रीवृन्दावन अति रम्य । 
श्रीराधिका कृपा बिनु, सबके मनन अगम्य ॥ 
वर यमुनाजल सींचन, दिनहीं शरद-बसंत । 
विविध भाँति सुमनस के, सौरभ अलि-कुल मंत॥ 
अरुण नूत पल्लव पर, कूजत कोकिल कीर । 
निर्तन करत सिखीकुल, अति आनन्द अधीर ॥ 
बहत पवन रुचिदायक, शीतल-मंद-सुगंधु । 
अरुण, नील, सित मुकुलित, जहाँ तहाँ पूषण-बंधु ॥ 
अति कमनीय विराजत, मन्दिर नवल निकुंज । 
सेवत सगन प्रीतिजुत, दिन मीनध्वज-पुंज ॥ 
रसिक-रासि जहाँ खेलत, श्यामा-श्याम किशोर । 
उभय-बाहु-परिरंजित, उठे उनींदे भोर ॥ 
कनक कपिस पट शोभित, सुभग साँवरे अंग । 
नील वसन कामिनि उर, कंचुकी कसूँभी सुरंग ॥ 
ताल रबाब मुरज डफ, बाजत मधुर मृदंग । 
सरस उकति-गति सूचत, वर बाँसुरी मुख चंग ॥ 
दोऊ मिलि चाँचर गावत, गौरी राग अलाप । 
मानस मृग बल बेधत, भृकुटि धनुष दृग चाँप ॥ 
दोऊ कर तारिनु पटकत, लटकत इत उत जात। 
हो-हो-होरी बोलत, अति आनँद कुलकात ॥ 
रसिक लाल पर मेलत, कामिनि बंदनधूरि । 
पिय पिचकारिनु छिरकत, तकि-तकि कुमकुम पूरि ॥ 
कबहुँ-कबहुँ चन्दन तरु, निर्मित तरल हिंडोल । 
चढ़ि दोऊ जन झूलत, फूलत करत कलोल ॥ 
वर हिंडोल झकोरन, कामिनि अधिक डरात । 
पुलकि-पुलकि वेपथ अँग, प्रीतम उर लपटात ॥ 
हित चिंतक निज-चेरिनु, उर आनन्द न समात। 
निरखि निपट नैंनन सुख, तृण तोरत बलि जात ॥ 
अति उदार विवि सुन्दर, सुरत सूर सुकुमार । 
(जै श्री) हित हरिवंश करौ दिन, दोऊ अचल बिहार`,
    meaningHi: `प्रथम यथामति श्रीवृंदावन को प्रणाम—श्रीराधिका कृपा बिना सबके मन को अगम्य। यमुना-जल से सिंचित, दिन-ही शरद-बसंत, सुमन-सौरभ, अलि-कुल। अरुण नूतन पल्लव पर कोकिल-कीर, मयूर-नृत्य, शीतल मंद सुगंध पवन, अरुण-नील-सित मुकुल। नवल निकुंज-मंदिर, काम-सेवक गण। श्यामा-श्याम किशोर रस-राशि खेलते, प्रात उनींदे भुज-परिरंभ में। कनक-कपिश पट साँवरे अंग पर, नील वसन, कसूंभी कंचुकी। ताल-रबाब-मुरज-डफ-मृदंग, बांसुरी। दोनों गौरी राग में चाँचर गाते, हो-हो होरी, पिचकारी कुमकुम, चंदन-हिंडोल, झकोर से डरी पुलकित प्रिया प्रीतम उर लगती। हित-चिंतक सेवक तृण तोड़ बलि जाते। हित हरिवंश: दोनों का अचल विहार दिन-दिन हो।`,
    meaningEn: `First, as I can, I bow to Vrindavan — unapproachable to any mind without Shri Radhika’s grace. Watered by Yamuna, autumn-spring in a single day, flower-scent, bee-clans. On new red shoots cuckoo and parrot; peacocks dance; cool slow scented wind; red, blue, white buds. New bower-temples, Kama’s serving hosts. Shyama-Shyama Kishora play the heap of rasa, drowsy at dawn in arm-embrace. Tawny-gold cloth on the dark limb, blue wrap, saffron bodice. Tala, rabab, muraj, daff, mridang, flute. Both sing chachar in raga Gauri, Holi cries, kumkum syringes, a sandal swing; at the jolt the thrilled girl clings to the Beloved. Serving well-wishers break a straw in offering. Hit Harivansh: may both have unshaken play every day.`,
    art: "hindola",
  },
  {
    n: 58,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "मान तोड़ो",
    original: `तेरे हित लैन आई, वन तें श्याम पठाई, 
हरत कामिनि घन कदन काम कौ । 
काहे कौं करत बाधा, सुनि री चतुर राधा, 
भेटि कैं मेटि री माई प्रगट जगत भौ ॥ 
देखि री रजनी नीकी, रचना रुचिर पी की, 
पुलिन नलिन नभ उदित रोहिनी-धौं । 
तू तौऽव सखी सयानी, तैं मेरी एकौ न मानी, 
हौं तोसौं कहत हारी जुवति जुगति सौं ॥ 
मोहन लाल छबीलौ, अपने रंग रँगीलौ, 
मोहत बिहंग पशु मधुर मुरली रौ । 
ते तौऽव गनत तन जीवन जोवन तव, 
(जै श्री) हित हरिवंश हरि भजहि भामिनि जौ`,
    meaningHi: `तुम्हारे हित वन से श्याम ने मुझे भेजा, कामिनी, घन का काम-कदन हरने। चतुर राधा, बाधा क्यों? भेंट कर प्रकट जगत्-भाव मिटाओ। देखो नीकी रजनी, पिय की रुचिर रचना—पुलिन, नलिन, नभ में रोहिणी। तुम सयानी सखी, मेरी एक न मानी। मोहन लाल छबीला रंगीला, मधुर मुरली से विहंग-पशु मोहता। वे तुम्हारे तन-जीवन-यौवन गणते हैं। हित हरिवंश: भामिनी, हरि का भजन करो।`,
    meaningEn: `For your good Shyama sent me from the woods, lady, to remove the cloud’s love-torment. Clever Radha, why this obstacle? Meet and wipe the world’s mood. See the fine night, the Beloved’s fair making — sandbank, lotuses, Rohini in the sky. You are a wise sakhi, yet you heeded not one of my words. Charming coloured Mohanlal enchants bird and beast with the sweet flute. He counts your body, life and youth as His. Hit Harivansh: lady, worship Hari.`,
    art: "manuscript",
  },
  {
    n: 59,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "एक मन / प्रपंच-त्याग",
    original: `यह जु एक मन बहुत ठौर करि, कहि कौनें सचु पायौ । 
जहाँ-तहाँ विपति जार-जुवती लौं, प्रगट पिंगला गायौ ॥ 
द्वै तुरंग पर जोर चढ़त हठ, परत कौन पै धायौ । 
कहि धौं कौन अंक पर राखै, जो गनिका सुत जायौ ॥ 
(जैश्री) हित हरिवंश प्रपंच बंच सब, काल व्याल कौ खायौ । 
यह जिय जानि श्याम-श्यामा पद, कमल-संगी सिर नायौ`,
    meaningHi: `यह एक मन बहुत ठौर करके किसने सुख पाया? जहाँ-तहाँ विपत्ति, जार-युवती तक; प्रगट पिंगला गाया। दो घोड़ों पर जोर से चढ़ हठ, कौन पार धै? गणिका-सुत को किस अंक पर रखें? हित हरिवंश: सब प्रपंच-वंच काल-व्याल का ग्रास है। यह जिय जान श्याम-श्यामा के पद-कमल-संगी सिर नवाओ।`,
    meaningEn: `Who, making this one mind many places, found true joy? Disaster everywhere, even to paramour and young woman; Pingala sang it openly. Who, mounting two horses by force, ever reached? On whose lap to place a courtesan’s son? Hit Harivansh: all the world’s fraud is the food of the snake of Time. Knowing this in the heart, bow the head as companion of Shyama-Shyama’s lotus feet.`,
    art: "manuscript",
  },
  {
    n: 60,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "नेत्रों की बात",
    original: `कहा कहौं इन नैंनन की बात । 
ये अलि प्रिया-वदन-अम्बुज रस, अटके अनत न जात ॥ 
जब-जब रुकत पलक सम्पुट लट, अति आतुर अकुलात । 
लंपट लव निमेष अन्तर तें, अलप कलप सत सात ॥ 
श्रुति पर कंज, दृगंजन कुच बिच, मृगमद ह्वै न समात। 
(जै श्री) हित हरिवंश नाभि-सर-जलचर, जाँचत साँवल गात`,
    meaningHi: `इन नेत्रों की बात क्या कहूँ? ये अलि प्रिया के वदन-अंबुज-रस में अटके, अन्यत्र नहीं जाते। जब पलक-संपुट रुकता है तो अति आतुर अकुलाते। लंपट एक निमेष में अल्प को कल्प-शत सात बना देते। श्रुति पर कंज, दृगांजन कुच-बीच, मृगमद हो समा नहीं पाता। हित हरिवंश: नाभि-सर के जलचर साँवले गात को जाँचते हैं।`,
    meaningEn: `What shall I say of these eyes? These bees are stuck in the lotus-rasa of Priya’s face and go nowhere else. When the lid-casket stops they grow most restless. Thirsty, in one blink they make a little into seven hundred kalpas. Lotus on the ear, collyrium between the bosoms, musk cannot fit. Hit Harivansh: the water-creatures of the navel-lake examine the dark body.`,
    art: "manuscript",
  },
  {
    n: 61,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "ब्रजमंडन नृत्य",
    original: `आजु सखी वन में जु बने प्रभु, नाचत हैं ब्रजमंडन। 
वैस किशोर जुवति अंसन पर, दिये विमल भुज दंडन॥ 
कोमल कुटिल अलक सुठि शोभित,अवलम्बित युग गंडन। 
मानहुँ मधुप थकित रस-लम्पट, नील कमल के खंडन॥ 
हास-विलास हरत सबकौ मन, काम समूह विहंडन। 
(जै श्री) हित हरिवंश करत अपनौं जस, प्रगट अखिल ब्रह्मण्डन`,
    meaningHi: `आज सखी, वन में प्रभु ब्रजमंडन बन नाचते हैं। वैस किशोर युवती के अंश पर विमल भुजदंड दिए। कोमल कुटिल अलक, युग्म गंडों पर अवलंबित। मानो रस-लंपट मधुप थक नील कमल के खंड पर। हास-विलास सबका मन हरता, काम-समूह का विहंडन। हित हरिवंश अपना यश अखिल ब्रह्मांड में प्रगट करते हैं।`,
    meaningEn: `Today sakhi, in the woods the Lord dances as Braj’s ornament. That Kishora has placed pure arm-staves on the girls’ shoulders. Soft crooked locks rest on both cheeks. As if a rasa-thirsty bee were exhausted on a shard of blue lotus. Laughter and play steal every mind, destroying hosts of Kama. Hit Harivansh manifests his own glory in the whole cosmos.`,
    art: "raslila",
  },
  {
    n: 62,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "दुलहिन-दूलह रास",
    original: `खेलत रास दुलहिनी दूलहु । 
सुनहु न सखी सहित ललितादिक, 
निरखि-निरखि नैंनन किन फूलहु ॥ 
अति कल मधुर महा मोहन धुनि, 
उपजत हंस सुता के कूलहु । 
थेई-थेई बचन मिथुन मुख निसरत, 
सुनि-सुनि देह दशा किन भूलहु ॥ 
मृदु पदन्यास उठत कुंकुम रज, 
अद्भुत बहत समीर दुकूलहु । 
कबहुँ श्याम श्यामा दसनांचल, 
कच-कुच हार छुवत भुजमूलहु ॥ 
अति लावन्य रूप अभिनय गुन, 
नाहिन कोटि काम समतूलहु । 
भृकुटि विलास हास रस बरसत, 
(जै श्री) हित हरिवंश प्रेम रस झूलहु`,
    meaningHi: `दुलहिनी-दूलह रास खेलते हैं। सखी, ललितादिक सहित सुनो, नेत्रों से फूलो। महा मोहन की अति कल मधुर ध्वनि हंससुत (यमुना) के कूल पर उठती है। थेई-थेई वचन दोनों मुख से, सुन देह-दशा भूलो। मृदु पद-न्यास से कुंकुम-रज उठती, अद्भुत समीर दुकूलों को। कभी श्याम-श्यामा दंतांचल, कच-कुच-हार भुजमूल छूते। लावण्य-रूप-अभिनय कोटि काम के सम नहीं। भृकुटि-विलास हास-रस बरसाता। हित हरिवंश प्रेम-रस में झूलो।`,
    meaningEn: `Bride and groom play rasa. Sakhi, with Lalita’s group listen, bloom with the eyes. Maha Mohan’s most sweet sound rises on Yamuna’s bank. Ta-thei words from both mouths — hearing, forget the body’s state. Soft steps raise kumkum-dust; a strange breeze in the silks. Sometimes Shyama-Shyama’s tooth-edge, hair, bosom, necklace graze the arm-root. Loveliness, form, abhinaya match not crores of Kamas. Brow-play rains the rasa of laughter. Hit Harivansh: swing in the rasa of love.`,
    art: "raslila",
  },
  {
    n: 63,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "त्रिभंगी मुरली-रास",
    original: `मोहन मदन त्रिभंगी । मोहन मुनि-मन-रंगी ॥ 
मोहन मुनि सघन प्रगट परमानन्द, गुन गंभीर गुपाला । 
सीस किरीट श्रवण मणि-कुण्डल, उर मंडित बनमाला ॥ 
पीताम्बर तन-धातु विचित्रित, कल किंकिनि कटि चंगी । 
नख-मनि तरनि चरन सरसीरुह, मोहन मदन त्रिभंगी ॥ 
मोहन बेनु बजावै । इहि रव नारि बुलावै ॥ 
आईं ब्रज नारि सुनत वंशी-रव, गृह पति बंधु बिसारे । 
दरसन मदन गुपाल मनोहर, मनसिज ताप निवारे ॥ 
हरषित वदन, बंक अवलोकन, सरस मधुर धुनि गावै । 
मधुमय श्याम समान अधर धरि, मोहन बेनु बजावै ॥
रास रच्यौ वन माहीं । विमल कलपतरु छाहीं ॥ 
विमल कलपतरु तीर सुपेसल, शरद रैन वर चन्दा । 
शीतल मंद सुगंध पवन बहै, तहाँ खेलत नंदनन्दा ॥ 
अद्भुत ताल मृदंग मनोहर, किंकिणि शब्द कराहीं । 
यमुना पुलिन रसिक रस-सागर, रास रच्यौ वन माहीं ॥
देखत मधुकर केली । मोहे खग, मृग, बेली ॥ 
मोहे मृग-धेनु सहित सुर-सुन्दरि, प्रेम मगन पट छूटे । 
उडुगन चकित, थकित शशि मंडल, कोटि मदन मन लूटे ॥ 
अधर पान परिरंभन अतिरस, आनँद मगन सहेली । 
(जै श्री) हित हरिवंश रसिक सचु पावत, देखत मधुकर केली`,
    meaningHi: `मोहन मदन त्रिभंगी, मुनि-मन-रंगी, सघन परमानंद, गुण-गंभीर गोपाल। किरीट, मणिकुंडल, वनमाला, पीतांबर, कटि किंकिणी, नख-मणि, चरण-सरसिज। मोहन बेनु बजाते, इसी रव से नारी बुलाते। ब्रज-नारी गृह-पति-बंधु बिसार आईं, मनसिज-ताप निवारा। बंक अवलोकन, मधुर ध्वनि। वन में रास, कल्पतरु-छाँह, शरद चंद, शीतल मंद सुगंध पवन, नंदनंद खेलते। यमुना-पुलिन रस-सागर। मधुकर-केलि देख खग-मृग-बेलि, सुर-सुंदरी प्रेम-मग्न, उडुगन चकित, शशि थकित, कोटि मदन लूटे। हित हरिवंश रसिक सचु पाते हैं।`,
    meaningEn: `Mohan, Madana, tribhangi — colouring sages’ minds, dense supreme bliss, deep-qualified Gopala. Crown, gem-earrings, forest-garland, yellow silk, waist-bells, nail-gems, lotus feet. Mohan plays the flute; that sound calls the women. Braj women came, forgetting house, husband, kin; the fever of Kama was cooled. Side-glance, sweet tone. Rasa in the woods, wish-tree shade, autumn moon, cool slow scented wind, Nandananda playing. Yamuna’s bank an ocean of rasa. Seeing the bee-sport, birds, deer, vines; celestial beauties lost in love; stars startled, moon exhausted, crores of Madanas looted. Hit Harivansh the rasika finds true joy.`,
    art: "raslila",
  },
  {
    n: 64,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "वंशीवट बेनु",
    original: `बेनु माई बाजै वंशीवट । 
सदा बसंत रहत वृन्दावन, 
पुलिन पवित्र सुभग यमुना तट ॥ 
जटित क्रीट, मकराकृत कुण्डल, 
मुख अरविन्द भँवर मानौं लट। 
दसनन कुंद कली छबि लज्जित, 
सज्जित कनक समान पीतपट ॥ 
मुनि मन ध्यान धरत नहिं पावत, 
करत विनोद संग बालक भट। 
दास अनन्य भजन रस कारण, 
(जै श्री) हित हरिवंश प्रगट लीला नट`,
    meaningHi: `माई, वंशीवट पर बेनु बाजती है। वृंदावन में सदा बसंत, पवित्र सुभग यमुना-पुलिन। जटित क्रीट, मकराकृत कुंडल, मुख-अरविंद पर भ्रमर मानो लट। दशन-कुंद कली चंद्र को लजाए, कनक-सम पीतपट। मुनि मन-ध्यान धर नहीं पाते, बालक-भट संग विनोद। अनन्य दास भजन-रस के कारण हित हरिवंश प्रगट लीला-नट।`,
    meaningEn: `Mother, the flute sounds at Vamshivata. In Vrindavan it is always spring, Yamuna’s bank holy and fair. Jewelled crown, makara-earrings, as if a bee-lock on the lotus-face. Jasmine-bud teeth shame the moon, yellow cloth like gold. Sages cannot hold meditation; He sports with boy-warriors. For the rasa of exclusive dasya-bhajan, Hit Harivansh is the manifested play-actor.`,
    art: "flute-lotus",
  },
  {
    n: 65,
    raag: "गौरी",
    raagEn: "Gaurī",
    raagMood: "वृंदावन महिमा, रास, वेणु",
    theme: "निकुंज रास आह्वान",
    original: `मदन-मथन घन निकुंज खेलत हरि, 
राका रुचिर शरद रजनी । 
यमुना पुलिन तट, सुर तरु के निकट, 
रचित रास चलि मिलि सजनी ॥ 
बाजत मृदु मृदंग नाचत सबै सुधंग, 
तैं न श्रवन सुन्यौ बेनु-बजनी । 
(जै श्री) हित हरिवंश प्रभु राधिका रवन मोकौं, 
भावै माई जगत भगत-भजनी`,
    meaningHi: `मदन-मथन घन निकुंज में हरि खेलते, रुचिर राका शरद रजनी। यमुना-पुलिन, सुर-तरु निकट रास रच, सजनियाँ चल मिल। मृदु मृदंग बाज, सब सुधंग नाच; तुमने वेणु-बजनी सुनी नहीं? हित हरिवंश: प्रभु राधिका-रमण मुझे जगत् की भगत-भजनी से अधिक भाते हैं।`,
    meaningEn: `Hari, crusher of Madana, plays in a dense nikunja, a fair full-moon autumn night. On Yamuna’s bank, near a wish-tree, rasa is made — come, friends, join. Soft mridang, all dance in perfect form; have you not heard the flute-playing? Hit Harivansh: Lord Radhika-ramana pleases me more than the world’s ordinary worship.`,
    art: "raslila",
  },
  {
    n: 66,
    raag: "कल्याण",
    raagEn: "Kalyāṇ",
    raagMood: "कुंज विहार, रास नृत्य",
    theme: "कुंज विहार / स्वप्न-मिलन",
    original: `बिहरत दोऊ प्रीतम कुंज । 
अनुपम गौर श्याम तन शोभा, बन बरसत सुख पुंज ॥ 
अद्भुत खेत महा मनमथ कौ, दुंदुभि भूषण-राव । 
जूझत सुभट परस्पर अँग-अँग, उपजत कोटिक भाव ॥ 
भर संग्राम स्रमित अति अबला, निद्रायत कल नैन । 
पिय के अंक निसंक तंक तन, आलस जुत कृत सैन ॥ 
लालन मिस आतुर पिय परसत, उरू नाभि उरजात । 
अद्भुत छटा विलोकि अवनि पर, विथकित वेपथ गात ॥ 
नागरि निरखि मदन-विष व्यापत, दियौ सुधाधर धीर। 
सत्वर उठे महा मधु पीवत, मिलत मीन मिव नीर ॥ 
अबही मैं मुख मध्य बिलोके, बिंबाधर सु रसाल । 
जाग्रत ज्यौं भ्रम भयौ परयौ मन, सत मनसिज कुल जाल ॥ 
सकृदपि मयि अधरामृत मुपनय, सुन्दरि सहज सनेह । 
तव पद-पंकज कौ निज मंदिर, पालय सखि ! मम देह ॥ 
प्रिया कहत कहु कहाँ हुते पिय, नव-निकुंज-वर-राज । 
सुन्दर वचन रचन कत बितरत, रति-लंपट बिनु काज ॥ 
इतनौं श्रवन सुनत मानिनि मुख, अन्तर रह्यौ न धीर । 
मति कातर विरहज दुख व्यापत, बहुतर स्वाँस समीर ॥ 
(जै श्री) हित हरिवंश भुजन आकर्षे, लै राखे उर माँझ । 
मिथुन मिलत जु कछुक सुख उपज्यौ, त्रुटि-लव मिव भई साँझ`,
    meaningHi: `दोनों प्रीतम कुंज में बिहरते, गौर-श्याम तन की अनुपम शोभा सुख-पुंज बरसाती। मनमथ का अद्भुत क्षे त्र, भूषण-ध्वनि दुंदुभि, अंग-अंग परस्पर जूझते कोटि भाव। श्रम से अबला के कल नेत्र निद्रायित, पिय की अंक में निशंक तन। आतुर पिय स्पर्श, विथकित वेपथ गात। नागरी मदन-विष से व्याप्त, सुधाधर से धीर दिया; मीन-से नीर में मिल तुरंत उठे मधु पीते। मुख-मध्य बिंबाधर देख जागते हुए भी भ्रम। ‘सकृदपि मयि अधरामृत मुपनय’—हे सुंदरी, तव पद-पंकज मेरा मंदिर पाले। प्रिया पूछतीं पिय कहाँ थे। इतना सुन मानिनी का धीर नहीं रहा। हित हरिवंश भुजाओं से खींच उर माँझ रखते; मिलन का सुख त्रुटि-लव में साँझ हो गया।`,
    meaningEn: `Both Beloveds sport in the kunja; the peerless beauty of fair and dark bodies rains a heap of joy. A strange field of Madana, ornament-sound as drums, limb against limb in crores of moods. From fatigue the girl’s fair eyes sleep, her body fearless in the Beloved’s lap. Eager He touches; the body startles and thrills. Nagari is filled with Madana’s poison; the nectar-lip gave calm; like a fish in water they rose at once drinking honey. Seeing the bimba-lip in the mouth she wakes yet is deluded. ‘Place on me even once the nectar of your lip’ — lady, let your lotus feet guard my temple. Priya asks where He was. Hearing so much the proud one’s calm is gone. Hit Harivansh draws with His arms and keeps her in the chest; the joy of meeting became evening in a broken instant.`,
    art: "manuscript",
  },
  {
    n: 67,
    raag: "कल्याण",
    raagEn: "Kalyāṇ",
    raagMood: "कुंज विहार, रास नृत्य",
    theme: "कानन किशोरी शृंगार",
    original: `रुचिर राजत वधू कानन किशोरी । 
सरस षोडस किये तिलक मृगमद दिये, 
मृगज लोचन उबटि अंग शिर खोरी ॥ 
गंड पंडीर मंडित चिकुर चंद्रिका, 
मेदिनी कवरि गूँथित सुरँग डोरी । 
श्रवन ताटंक कै चिबुक पर बिंदु दै, 
कसूँभी कंचुकि दुरे उरज फल कोरी ॥ 
बलय कंकन दोत, नखन जावक जोत, 
उदर गुन रेख, पट नील, कटि थोरी । 
सुभग जघन स्थली, कुनित किंकिनि भली, 
कोक संगीत रस-सिंधु झकझोरी ॥ 
विविध लीला रचित, रहसि हरिवंश हित, 
रसिक सिरमौर राधा-रवन जोरी। 
भृकुटि निर्जित मदन, मंद सस्मित वदन, 
किये रस विवश घनश्याम पिय गोरी`,
    meaningHi: `वधू कानन-किशोरी रुचिर राजती है। सरस षोडश शृंगार, मृगमद तिलक, मृग-लोचन, उबटन, सिर खोरी। गंड पंडुर, चिकुर-चंद्रिका, मेदिनी कवरी सुरंग डोर। ताटंक, चिबुक बिंदु, कसूंभी कंचुकी। कंकण, जावक नख, उदर गुण-रेख, नील पट, कृश कटि। सुभग जघन, कुंचित किंकिणी, कोक-संगीत रस-सिंधु। विविध लीला रहसि। हित हरिवंश: रसिक सिरमौर राधा-रमण की जोड़ी; भृकुटि ने मदन जीता, मंद स्मित वदन, घनश्याम पिय को गोरी ने रस-विवश किया।`,
    meaningEn: `The bride, forest-kishori, shines fair. Full sixteen adornments, musk tilak, deer-eyes, paste, a wrap on the head. Pale cheeks, hair-moon, earth-braid with coloured cord. Earrings, chin-dot, saffron bodice. Bangles, lac nails, belly-lines, blue cloth, slim waist. Fair hips, curled bells, an ocean of chakva-music. Many secret sports. Hit Harivansh: the pair of the rasika-crest Radha-ramana; the brow defeated Madana, a slight smile, the fair one made Ghanashyama helpless with rasa.`,
    art: "manuscript",
  },
  {
    n: 68,
    raag: "कल्याण",
    raagEn: "Kalyāṇ",
    raagMood: "कुंज विहार, रास नृत्य",
    theme: "रास में भामिनी",
    original: `रास में रसिक मोहन बने भामिनी । 
सुभग पावन पुलिन, सरस सौरभ नलिन, 
मत्त मधुकर निकर शरद की जामिनी ॥ 
त्रिविध रोचक पवन, ताप दिनमनि दवन, 
तहाँ ठाड़े रवन संग सत कामिनी । 
ताल बीना मृदंग, सरस नाचत सुधंग, 
एक तें एक संगीत की स्वामिनी ॥ 
राग-रागिनि जमी, विपिन बरसत अमी, 
अधर बिंबन रमी मुरलि अभिरामिनी । 
लाग कट्टर उरप, सप्त सुर सौं सुलप, 
लेत सुन्दर सुघर राधिका नामिनी ॥ 
तत्त थेई-थेई करत, गतिव नूतन धरत, 
पलटि डगमग ढरत मत्त-गज-गामिनी । 
धाइ नवरँग धरी, उरसि राजत खरी, 
(जै श्री) उभय कल हंस हरिवंश घन-दामिनी`,
    meaningHi: `रास में रसिक मोहन भामिनी बने। सुभग पावन पुलिन, सरस सौरभ नलिन, मत्त मधुकर निकर, शरद जामिनी। त्रिविध रोचक पवन, दिनमणि-ताप दमन, वहाँ रमण खड़े सौ कामिनियों संग। ताल-वीणा-मृदंग, सरस सुधंग नृत्य, एक से एक संगीत-स्वामिनी। राग-रागिनी जमी, विपिन अमृत बरसाता, अधर-बिंब पर मुरली अभिराम। लाग-कट्टार उरप, सप्त सुर। राधिका नामिनी तत्त थेई-थेई, नूतन गति, मत्त-गज-गामिनी डगमग। हित हरिवंश दोनों कलहंस घन-दामिनी।`,
    meaningEn: `In the rasa, rasika Mohan became the heroine. Fair holy sandbank, sweet lotus-scent, drunken bee-swarm, autumn night. Threefold pleasing wind, sun’s heat quelled; the Lover stands with a hundred ladies. Tala, vina, mridang, sweet perfect dance, each a mistress of music. Raga-ragini assembled, the grove rains nectar, the flute charming on bimba-lips. Tala-strokes, twists, seven notes. Radhika by name does tat thei-thei, new gait, drunken elephant-walk swaying. Hit Harivansh: both royal swans are cloud and lightning.`,
    art: "raslila",
  },
  {
    n: 69,
    raag: "कल्याण",
    raagEn: "Kalyāṇ",
    raagMood: "कुंज विहार, रास नृत्य",
    theme: "कल्याण रागिनी नृत्य",
    original: `मोहिनी मोहन रंगे प्रेम सुरंगे, 
मत्त मुदित कल नाचत सुधंगे। 
सकल-कला प्रवीन, कल्यान रागिनी लीन, 
कहत न बनै माधुरी अंग-अंगे ॥ 
तरनि-तनया तीर, त्रिविध सखी समीर, 
मानौं मुनि-व्रत धरयौ कपोती कोकिला कीर । 
नागरि-नवकिशोर, मिथुन मनसि चोर, 
सरस गावत दोऊ मंजुल मन्दर घोर ॥ 
कंकन-किंकिनि धुनि, मुखर नूपुरन सुनि । 
(जै श्री) हित हरिवंश रस बरसै नव तरुनि`,
    meaningHi: `मोहिनी-मोहन प्रेम-सुरंग में रंगे, मत्त मुदित कल सुधंग नाचते। सकल कला-प्रवीण, कल्याण रागिनी में लीन, अंग-अंग माधुरी कही नहीं जाती। तरणि-तनया तीर, त्रिविध सखी-समीर, कपोत-कोकिल-कीर मानो मुनि-व्रत धरे। नागरी-नवकिशोर मिथुन मन के चोर, दोनों मंजुल मंदर घोष गाते। कंकण-किंकिणी-नूपुर मुखर। हित हरिवंश: नव तरुणी पर रस बरसता है।`,
    meaningEn: `Mohini and Mohan dyed in love’s own colour, drunken, glad, dance in fair perfect form. Skilled in all arts, absorbed in raga Kalyan; the sweetness of every limb cannot be told. On Yamuna’s bank, threefold sakhi-breeze; pigeon, cuckoo, parrot as if holding a sage’s vow. Nagari and new Kishora, thieves of the mind, both sing a charming mandra drone. Bangles, bells, anklets speak. Hit Harivansh: rasa rains on the young girl.`,
    art: "manuscript",
  },
  {
    n: 70,
    raag: "कल्याण",
    raagEn: "Kalyāṇ",
    raagMood: "कुंज विहार, रास नृत्य",
    theme: "सम्हार न सकना",
    original: `आजु सम्हारत नाहिंन गोरी । 
फूली फिरत मत्त करिनी ज्यौं, सुरत-समुद्र झकोरी ॥ 
आलस बलित अरुन धूसर मषि, प्रगट करत दृग चोरी। 
पिय पर करुण अमी रस बरसत, अधर अरुणता थोरी ॥ 
बाँधत भृंग उरज अम्बुज पर, अलक निबन्ध किशोरी । 
संगम किरच-किरच कंचुकि बंद, शिथिल भई कटि डोरी ॥ 
देत असीस निरखि जुवतीजन, जिनकै प्रीति न थोरी । 
(जै श्री) हित हरिवंश विपिन भूतल पर, संतत अविचल जोरी`,
    meaningHi: `आज गोरी सम्हारती नहीं। मत्त करिनी-सी फूली फिरती, सुरत-समुद्र की झकोर। आलस-बलित अरुण धूसर मसि, दृष्टि चोरी प्रगट करती। पिय पर करुण अमी-रस बरसाते, अधर की अरुणता थोड़ी। भ्रमर उरज-अंबुज पर बाँधते, अलक-निबंध किशोरी। संगम से कंचुकी-बंध किरच, कटि-डोरी शिथिल। युवती-जन आशीष देतीं जिनकी प्रीति थोड़ी नहीं। हित हरिवंश: विपिन भूतल पर यह जोड़ी संतत अविचल।`,
    meaningEn: `Today the fair one cannot compose herself. She wanders blooming like a rutting cow-elephant, a surge of the ocean of union. Languor-forced crimson dusty collyrium; the glance openly steals. The Beloved rains compassionate nectar; the lip’s redness is little. Bees bind on the bosom-lotuses, Kishori’s lock-bond. From union the bodice-knot is scraped, the waist-cord slack. Young women bless, whose love is not little. Hit Harivansh: on the forest earth this pair is forever unshaken.`,
    art: "manuscript",
  },
  {
    n: 71,
    raag: "कल्याण",
    raagEn: "Kalyāṇ",
    raagMood: "कुंज विहार, रास नृत्य",
    theme: "रासमंडल",
    original: `श्याम सँग राधिका रासमण्डल बनी। 
बीच नँदलाल ब्रज बाल चंपक बरन, 
ज्यौंव घन-तड़ित बिच कनक-मर्कत मनी ।। 
लेत गति मान तत्त थेई हस्तक भेद, 
स रे ग म प ध नि ये सप्त सुर नादनी । 
निर्त्य रस पहिर पट नील प्रगटित छबी, 
बदन जनु जलद में मकर की चाँदनी ॥ 
राग-रागिनि तान मान संगीत मत, 
थकित राकेश नभ शरद की जामिनी । 
(जै श्री) हित हरिवंश प्रभु हंस कटि केहरी, 
दूरि कृत मदन मद मत्त गजगामिनी`,
    meaningHi: `श्याम संग राधिका का रासमंडल बना। बीच नंदलाल, ब्रज-बाल चंपक-वर्ण, मानो घन-तड़ित बीच कनक-मरकत मणि। गति-मान तत्त थेई, हस्तक-भेद, सा रे ग म प ध नि सप्त सुर नादिनी। नील पट पहिर नृत्य-रस, बदन मानो जलद में मकर की चांदनी। राग-रागिनी तान मान संगीत-मत, राकेश नभ शरद जामिनी थकित। हित हरिवंश: प्रभु हंस-कटि केहरी, मत्त गजगामिनी का मदन-मद दूर किया।`,
    meaningEn: `With Shyama, Radhika’s rasa-circle is formed. In the midst Nandalal, the Braj girl champaka-hued — as lightning in a cloud, gold and emerald. Gait and measure, tat thei, hand-divisions, the seven notes sounding. Dancing in blue cloth, the rasa of dance; the face like moonlight of a makara in a cloud. Raga-ragini, tana, mana, drunk on sangita; the moon in the autumn-night sky is exhausted. Hit Harivansh: the Lord, swan-waisted lion, drove off the love-intoxication of the drunken elephant-gaited one.`,
    art: "raslila",
  },
  {
    n: 72,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "पुलिन सुख / लता-भवन",
    original: `सुन्दर पुलिन सुभग सुखदायक। 
नव नव घन अनुराग परस्पर, 
खेलत कुँवर नागरी नायक ॥ 
शीतल हंससुता रस बीचिन, 
परसि पवन सीकर मृदु बरषत । 
वर मन्दार कमल चंपक कुल, 
सौरभ सरस मिथुन मन हरषत ॥ 
सकल सुधंग विलास परावधि, 
नाचत नवल मिले सुर गावत । 
मृगज मयूर मराल भ्रमर पिक, 
अद्भुत कोटि मदन सिर नावत ॥ 
निर्मित कुसुम सयन मधु पूरित, 
भाजन कनक निकुंज विराजत । 
रजनी-मुख सुख-राशि परस्पर, 
सुरत समर दोऊ दल साजत ॥ 
विट-कुल-नृपति किशोरी कर धृत, 
बुधि बल नीवी बंधन मोचत । 
नेति नेति-वचनामृत बोलत, 
प्रणय कोप प्रीतम नहिं सोचत॥ 
(जै श्री) हित हरिवंश रसिक ललितादिक, 
लता-भवन रंध्रन अवलोकत । 
अनुपम सुख भर भरित विवस असु, 
आनन्द-वारि कण्ठ दृग रोकत`,
    meaningHi: `सुंदर पुलिन सुभग सुखदायक। नव-नव घन अनुराग से कुँवर-नागरी-नायक खेलते। शीतल हंससुता की रस-बीचियों पर पवन सीकर बरसाता। मंदार-कमल-चंपक सौरभ मिथुन का मन हर्षाता। सकल सुधंग विलास की पराकाष्ठा, नवल मिल सुर गा नाचते। मृग-मयूर-मराल-भ्रमर-पिक, कोटि मदन शीश नवाते। कुसुम-शय्या मधु-पूरित स्वर्ण भाजन निकुंज में। रजनी-मुख सुख-राशि, सुरत-समर दो दल साजते। वित्त-कुल-नृपति किशोरी कर धर बुद्धि-बल से नीवी खोलती, नेति-नेति वचनामृत, प्रणय-कोप से प्रीतम नहीं सोचते। हित हरिवंश: रसिक ललितादिक लता-भवन के रंध्रों से निहारतीं, आनंद-वारि कंठ-दृग रोकता है।`,
    meaningEn: `A fair sandbank, lovely, joy-giving. With ever-new dense love the Prince, Nagari and Nayaka play. On Yamuna’s rasa-streams a cool wind rains spray. Fragrance of mandara, lotus, champaka gladdens the pair. The utmost of all perfect sport; the new ones dance and sing together. Deer, peacock, goose, bee, cuckoo — crores of Madanas bow. A flower-bed, honey-filled gold vessels in the nikunja. At nightfall a heap of joy, two sides arrayed for love’s battle. The princess of the wealth-clan, holding His hand, with wit and strength looses the cord; ‘not thus’ nectar-speech; in love-anger the Beloved does not brood. Hit Harivansh: rasika Lalita’s group peeps through the vine-house chinks, bliss-water stopping throat and eyes.`,
    art: "manuscript",
  },
  {
    n: 73,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "नयन वशीकरण",
    original: `खंजन मीन मृगज मद मेटत, 
कहा कहौं नैनन की बातें। 
सुनि सुन्दरी कहाँ लौं सिखई, 
मोहन वसीकरन की घातैं ॥ 
बंक निसंक चपल अनियारे, 
अरुण श्याम सित रचे कहाँ तैं। 
डरत न हरत परायौ सर्बसु, 
मृदु मधु मिव मादिक दृग पातैं ॥ 
नैकु प्रसन्न दृष्टि पूरण करि, 
नहिं मोतन चितयौ प्रमदा तैं । 
(जै श्री) हित हरिवंश हंस कल-गामिनि, 
भावै सो करहु प्रेम के नातें`,
    meaningHi: `खंजन-मीन-मृग का मद ये नेत्र मेट देते हैं—नयनों की बातें क्या कहूँ। सुंदरी, कहाँ तक सीखी मोहन-वशीकरण की घाटें? बंक, निशंक, चपल, अनियारे, अरुण-श्याम-सित कहाँ रचे? पराये सर्वस्व हरते, डरते नहीं, मृदु मधु-से मादक दृग-पात। एक पूर्ण प्रसन्न दृष्टि की, प्रमदा, मुक्ता-सा चितवन नहीं। हित हरिवंश: हंस कल-गामिनी, प्रेम के नाते जो भाए सो करो।`,
    meaningEn: `These eyes wipe the pride of wagtail, fish and deer — what to say of the eyes’ tales. Beauty, how far did you learn Mohan’s arts of enchantment? Sideways, fearless, quick, sharp — where were crimson, dark and white compounded? They steal another’s all and fear not; a lid-fall soft as honey, intoxicating. One full pleased glance, lady, is not a pearl-like look. Hit Harivansh: swan of fair gait, in the bond of love do whatever pleases.`,
    art: "manuscript",
  },
  {
    n: 74,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "मान मत बढ़ा",
    original: `काहे कौं मान बढ़ावत है, 
बालक-मृग-लोचन । 
हौं व डरन कछु कहि न सकत, 
इक बात सकोचन ॥ 
मत्त मुरलि अन्तर तव गावत, 
जागृत-सैन तवाकृति सोचन । 
(जै श्री) हित हरिवंश महा मोहन पिय, 
आतुर विट विरहज दुख मोचन`,
    meaningHi: `बालक-मृग-लोचन, मान क्यों बढ़ाती हो? मैं डर के कुछ कह नहीं सकती, एक बात संकोच की। मत्त मुरली तुम्हारे अंतर गाती है; जागृत शय्या तुम्हारी आकृति सोचती है। हित हरिवंश: महा मोहन पिय आतुर हैं, वित्त-विरहज दुख के मोचन।`,
    meaningEn: `Child-deer-eyed one, why increase your pride? I, afraid, cannot say much — one word of hesitation. A drunken flute sings in your heart; the waking bed thinks of your form. Hit Harivansh: great Mohan the Beloved is eager, the opener of the pain of love-in-separation.`,
    art: "manuscript",
  },
  {
    n: 75,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "सखी समझाती",
    original: `हौं जु कहत इक बात, 
सखी! सुनि काहे कौं डारत । 
प्रान रवन सौं क्यौं व करत, 
आगस बिनु आरत ॥ 
पिय चितवत तव चन्द्रवदन तन, 
तू अध मुख निज चरण निहारत । 
वे मृदु चिबुक प्रलोय प्रबोधत, 
तू भामिनि कर सौं कर टारत ॥ 
विवश अधीर विरह अति कातर, 
सर-औसर कछुवै न बिचारत । 
(जै श्री) हित हरिवंश रहसि प्रीतम मिलि, 
तृषित नैंन काहे न प्रतिपारत`,
    meaningHi: `सखी, मैं एक बात कहती हूँ, सुन, क्यों डालती हो? प्राण-रमण से आकाश बिना आरत क्यों? पिय तुम्हारे चंद्रवदन-तन को चितवते, तुम अधोमुख अपने चरण निहारती। वे मृदु चिबुक सहलाकर समझाते, तुम भामिनी कर से कर तारती। विवश अधीर विरह-कातर, सर-असर नहीं विचारते। हित हरिवंश: रहसि प्रीतम से मिल, तृषित नेत्र क्यों नहीं प्रतिपालती?`,
    meaningEn: `Sakhi, I say one thing — hear, why do you throw it off? Why be distressed without the sky towards the life-Beloved? He gazes at your moon-face and body; you look down at your own feet. He coaxes, stroking the soft chin; you, lady, pull hand from hand. Helpless, impatient, tormented by viraha, He considers no time or untime. Hit Harivansh: meet the Beloved in secret; why not nourish those thirsty eyes?`,
    art: "manuscript",
  },
  {
    n: 76,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "किसलय-सैन नागरी",
    original: `नागरी निकुंज ऐन किसलय दल रचित सैन, 
कोक-कला-कुशल कुँवरि अति उदार री । 
सुरत रंग अंग-अंग हाव-भाव भृकुटि भंग, 
माधुरी तरंग मथत कोटि मार री ॥ 
मुखर नूपुरन सुभाव किंकिणी विचित्र राव, 
विरमि-विरमि नाथ बदत वर बिहार री । 
लाड़िली किशोर राज हंस हंसिनी समाज, 
सींचत हरिवंश नयन सुरस सार री`,
    meaningHi: `नागरी निकुंज-ऐन, किसलय-दल रचित सैन, कोक-कला-कुशल कुँवरी अति उदार। सुरत-रंग अंग-अंग, हाव-भाव भृकुटि-भंग, माधुरी-तरंग कोटि मार मथाती। मुखर नूपुर, विचित्र किंकिणी राव, विरम-विरम नाथ वर विहार कहते। लाडिली किशोर-राज हंस-हंसिनी समाज। हित हरिवंश नयन सुरस-सार से सींचते।`,
    meaningEn: `Nagari, nest of the nikunja, a bed of leaf-petals, a princess skilled in chakva-arts, most generous. Love-colour in every limb, gesture and brow-break, waves of sweetness churning crores of Madanas. Speaking anklets, strange bell-sound; pausing, the Lord tells of fair play. Darling Kishora-king, a hamsa-pair’s company. Hit Harivansh waters with the essence of the eyes’ own rasa.`,
    art: "manuscript",
  },
  {
    n: 77,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "लताभवन हिंडोर",
    original: `लटकत फिरत जुवति रस फूली । 
लताभवन में सरस सकल निशि, 
पिय सँग सुरत-हिंडोरे झूली ॥ 
जद्यपि अति अनुराग रसासव, 
पान-विवश नाहिंन गति भूली। 
आलस-वलित नैंन बिगलित लट, 
उर पर कछुक कंचुकी खूली ॥ 
मरगजी माल शिथिल कटि बंधन, 
चित्रित कज्जल पीक दुकूली। 
(जै श्री) हित हरिवंश मदन-सर जर जर, 
विथकित श्याम सजीवन मूली`,
    meaningHi: `जुवति रस से फूली लटकती फिरती। लता-भवन में सरस सकल निशि पिय संग सुरत-हिंडोर पर झूली। यद्यपि अनुराग-रसासव से पान-विवश, गति नहीं भूली। आलस-वलित नेत्र, बिगलित लट, उर पर कंचुकी कुछ खुली। मरकती माल, शिथिल कटि-बंधन, चित्रित काजल, पीक दुकूल पर। हित हरिवंश: मदन-शर से जर्जर श्याम सजीवन-मूल विथकित।`,
    meaningEn: `The girl wanders hanging, bloomed with rasa. In the vine-house the whole sweet night she swung with the Beloved on love’s swing. Though helpless from drinking the wine of attachment, she has not forgotten gait. Languid eyes, fallen lock, bodice a little open on the chest. Emerald garland, slack waist-bond, painted collyrium, betel on the silk. Hit Harivansh: shredded by Madana’s arrows, Shyama is stunned — the root of life.`,
    art: "manuscript",
  },
  {
    n: 78,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "थेई-थेई नृत्य",
    original: `सुधंग नाँचत नवल किशोरी । 
थेई-थेई कहत चहत प्रीतम दिसि, 
वदनचन्द्र मनौं तृषित चकोरी ॥ 
तान बन्धान मान में नागरि, 
देखत श्याम कहत हो-हो री । 
(जै श्री) हित हरिवंश माधुरी अँग-अँग, 
बरबस लियौ मोहन चित चोरी`,
    meaningHi: `सुधंग नाचती नवल किशोरी। थेई-थेई कहती प्रीतम दिशा चाहती, वदन-चंद्र मानो तृषित चकोरी। तान-बंधान-मान में नागरी; श्याम देखते हो-हो री कहते। हित हरिवंश: अंग-अंग माधुरी ने बरअ बस मोहन का चित्त चुरा लिया।`,
    meaningEn: `The new Kishori dances in perfect form. Saying thei-thei she wants the Beloved’s direction, her moon-face a thirsty chakori. Nagari in tana, bandhan, mana; seeing, Shyama says ho-ho-ri. Hit Harivansh: the sweetness of every limb forcibly stole Mohan’s mind.`,
    art: "manuscript",
  },
  {
    n: 79,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "रहसि लड़ाई",
    original: `रहसि रहसि मोहन पिय के सँग री, 
लड़ैती अति रस लटकत। 
सरस सुधंग अंग में नागरि, 
थेई-थेई कहत अवनि पद पटकत ॥ 
कोक कला कुल जानि शिरोमणि, 
अभिनय कुटिल भृकुटियन मटकत । 
विवश भये प्रीतम अलि लंपट, 
निरखि करज नासापुट चटकत॥ 
गुन गन रसिक राइ चूड़ामणि, 
रिझवत पदिक हार पट झटकत । 
(जै श्री) हित हरिवंश निकट दासी जन, 
लोचन-चषक रसासव गटकत`,
    meaningHi: `रहसि-रहसि मोहन पिय के संग री, लड़ैती अति रस लटकती। सरस सुधंग अंग, थेई-थेई कह अवनि पर पद पटकती। कोक-कला कुल की शिरोमणि, अभिनय से कुटिल भृकुटियाँ मटकती। विवश प्रीतम अलि-लंपट, निरख करज से नासापुट चटकते। गुण-गण रसिक-राय चूड़ामणि, पदिक हार पट झटकते रीझते। हित हरिवंश निकट दासी-जन लोचन-चषक से रसासव गटकते।`,
    meaningEn: `In secret, secret, with Beloved Mohan she quarrels, hanging with too much rasa. Sweet perfect limbs, saying thei-thei she stamps the earth. Crest of the chakva-art clan, she twitches crooked brows in abhinaya. Helpless Beloved, a thirsty bee, seeing, snaps the nose-pearl with a fingernail. The crest-jewel of rasika kings is pleased, shaking the foot-jewel, necklace, cloth. Hit Harivansh’s nearby dasis gulp rasa-wine from the cup of the eyes.`,
    art: "manuscript",
  },
  {
    n: 80,
    raag: "कान्हड़ा",
    raagEn: "Kānhaḍā",
    raagMood: "नयन, नृत्य, निकुंज",
    theme: "कनक बल्लरी-तमाल",
    original: `बल्लवी सु कनक-बल्लरी तमाल श्याम संग, 
लागि रही अंग-अंग मनोभिरामिनी । 
वदन जोत मनौं मयंक, अलक तिलक छबि कलंक, 
छपत श्याम अंक मनौं जलद दामिनी ॥ 
बिगत-बास हेम खम्भ, मनौं भुवंग बेनी-दंड, 
पिय के कण्ठ प्रेम-पुंज कुंज कामिनी । 
(जै श्री) शोभित हरिवंश नाथ, साथ सुरत आलसवंत, 
उरज कनक कलस राधिका सुनामिनी`,
    meaningHi: `बल्लवी कनक-बल्लरी तमाल-श्याम संग अंग-अंग मनोरमा लाग रही। वदन-ज्योति मानो मयंक, अलक-तिलक छवि कलंक, श्याम अंक पर छपत मानो जलद-दामिनी। बिगत-वास हेम-खंभ, बेणी-दंड भुजंग, पिय कंठ पर प्रेम-पुंज कुंज-कामिनी। हित हरिवंश: नाथ संग सुरत-आलसवंत, उरज कनक कलश राधिका सुनामिनी शोभित।`,
    meaningEn: `The cowherd girl, a gold vine, clings limb to limb, mind-charming, with tamala-dark Shyama. Face-light like the moon, lock and tilak a beauty-mark, printed on Shyama’s lap like lightning on a cloud. The gold-pillar of the wrap gone, braid-staff a snake, on the Beloved’s neck a heap of love — the kunja-heroine. Hit Harivansh: beside the Lord, languid from union, well-named Radhika shines, bosom a gold jar.`,
    art: "cover-yugal",
  },
  {
    n: 81,
    raag: "केदार",
    raagEn: "Kedār",
    raagMood: "गान, नागरता, मान-त्याग, प्रात",
    theme: "मधुर कल गान",
    original: `वृषभानु नन्दिनी मधुर कल गावै । 
विकट औघर तान, चर्चरी ताल सौं, 
नन्दनन्दन मनसि मोद उपजावै ॥ 
प्रथम मज्जन चारु, चीर कज्जल तिलक, 
स्रवन कुण्डल वदन चन्द्रन लजावै । 
सुभग नक बेसरी, रतन हाटक जरी, 
अधर बंधूक दसन कुंद चमकावै ॥ 
वलय कंकन चारु, उरसि राजत हारु, 
कटिव किंकिनि चरन नूपुर बजावै । 
हंस कल गामिनी, मथत मद कामिनी, 
नखन मदयंतिका रंग रुचि द्यावै ॥ 
निर्त सागर रभस, रहसि नागरि नवल, 
चन्द्र-चाली विविध भेदन जनावै । 
कोक विद्या विदित, भाइ अभिनय निपुन, 
भ्रू-विलासन मकरकेतन नचावै ॥ 
निविड़ कानन भवन, बाहु रंजित रवन, 
सरस आलाप सुख पुंज बरसावै । 
उभय संगम सिन्धु, सुरत पूषन-बन्धु, 
द्रवत मकरन्द हरिवंश अलि पावै`,
    meaningHi: `वृषभानु-नंदिनी मधुर कल गाती है। विकट औघर तान, चर्चरी ताल से नंदनंदन के मन में मोद उपजाती। प्रथम मज्जन, चारु चीर, काजल-तिलक, कुंडल, वदन चंद्र को लजाए। नख बेसरी रतन हाटक जड़ी, अधर बंदूक, दसन कुंद चमकाए। वलय-कंकण, उर हार, कटि किंकिणी, चरण नूपुर। हंस कल-गामिनी मत्त कामिनी, नख मदयंतिका रंग। रहसि नृत्य-सागर, चंद्रचाली के विविध भेद। कोक-विद्या विदित अभिनय-निपुण, भ्रू-विलास से मकरकेतन नचाती। निविड़ कानन-भवन, बाहु-रंजित रमण, सरस आलाप सुख-पुंज। उभय संगम-सिंधु, सुरत पूषन-बंधु; हित हरिवंश अलि द्रवत मकरंद पाते हैं।`,
    meaningEn: `Vrishabhanu’s daughter sings sweet and fair. Hard rare tanas, charchari tala, she raises joy in Nandananda’s mind. First a bath, fair cloth, collyrium-tilak, earrings, a face that shames the moon. Nail, gem-gold nose-ring, bandhuka lips, jasmine-teeth flashing. Bracelets, chest-necklace, waist-bells, foot-anklets. Swan of fair gait, a drunken heroine, nails in madayantika dye. In secret an ocean of dance, many kinds of chandra-chali. Known in chakva-arts, skilled in abhinaya, she makes Makaraketu dance by brow-play. Dense forest-house, the Lover painted by her arms, sweet alap raining a heap of joy. Their meeting is an ocean, union a sun; Hit Harivansh the bee obtains the dripping honey.`,
    art: "raslila",
  },
  {
    n: 82,
    raag: "केदार",
    raagEn: "Kedār",
    raagMood: "गान, नागरता, मान-त्याग, प्रात",
    theme: "नागरता की राशि",
    original: `नागरता की राशि किशोरी । 
नव नागर कुल मौलि साँवरौ, 
बरबस कियौ चितै मुख मोरी ॥ 
रूप रुचिर अँग-अंग माधुरी, 
बिनु भूषन भूषित ब्रज गोरी । 
छिन छिन कुशल सुधंग अंग में, 
कोक रभस रस-सिंधु झकोरी ॥ 
चंचल रसिक मधुप मोहन मन, 
राखे कनक कमल कुच कोरी । 
प्रीतम नैंन जुगल खंजन खग, 
बाँधे विविध निबन्धन डोरी ॥ 
अवनी उदर नाभि सरसी में, 
मनौं कछुक मादिक मधु घोरी । 
(जै श्री) हित हरिवंश पिवत सुन्दर वर, 
सींव सुदृढ़ निगमन की तोरी`,
    meaningHi: `नागरता की राशि किशोरी। नव नागर-कुल-मौलि साँवरा बरअ-बस मुख मोरी चितई। रूप रुचिर अंग-अंग माधुरी, बिना भूषण ब्रज-गोरी भूषित। छिन-छिन कुशल सुधंग, कोक-रभस रस-सिंधु झकोरे। चंचल रसिक मधुप मोहन-मन कनक-कमल कुच कोर में रखे। प्रीतम के जुगल खंजन-नेत्र विविध निबंधन-डोरी से बँधे। अवनी उदर नाभि-सरसी में मानो कुछ मादक मधु घोला। हित हरिवंश सुंदर वर पीते, निगम की दृढ़ सीमा तोड़।`,
    meaningEn: `Kishori is a heap of cleverness. The dark crest of the new nagara-clan forcibly glanced at the turned face. Fair form, sweetness in every limb; the Braj fair one is adorned without ornaments. Instant by instant skilled perfect form, chakva-ardour surging the rasa-ocean. Restless rasika bee Mohan’s mind is kept in the gold-lotus bosom’s edge. The Beloved’s twin wagtail-eyes are bound with many tying-cords. In the earth of the belly, the navel-lake, as if some intoxicating honey were mixed. Hit Harivansh drinks the fair excellent, breaking the Vedas’ firm boundary.`,
    art: "manuscript",
  },
  {
    n: 83,
    raag: "केदार",
    raagEn: "Kedār",
    raagMood: "गान, नागरता, मान-त्याग, प्रात",
    theme: "मान त्याग",
    original: `छाँड़ि दै मानिनी मान मन धरिबौ । 
प्रणत सुन्दर सुघर प्राणवल्लभ नवल, 
वचन आधीन सौं इतौ कत करिबौ ॥ 
जपत हरि विवश तव नाम प्रतिपद विमल, 
मनसि तव ध्यान तें निमिष नहिं टरिबौ । 
घटत पल-पल सुभग शरद की जामिनी, 
भामिनी सरस अनुराग दिस ढरिबौ ॥ 
हौं जु कछु कहत निजु बात सुनि मान सखि, 
सुमुखि बिनु काज घन विरह दुख भरिबौ । 
मिलत हरिवंश हित कुंज किसलय सयन, 
करत कल केलि सुख-सिंधु में तरिबौ`,
    meaningHi: `मानिनी, मान छोड़ मन धरो। प्रणत सुंदर सुघर प्राणवल्लभ नवल वचन-आधीन से इतना क्यों करती हो? हरि विवश तुम्हारा निर्मल नाम प्रतिपद जपते, तुम्हारे ध्यान से निमिष नहीं टलते। सुभग शरद जामिनी पल-पल घटती, भामिनी सरस अनुराग की दिशा धरो। मैं निज बात कहती, सुमुखि सुन मान; बिना काम घन विरह-दुख भरना। हित हरिवंश: कुंज किसलय-सयन पर मिल कल केलि कर सुख-सिंधु में तरना।`,
    meaningEn: `Proud one, drop pride and set the mind. Why do this much to the bowed, beautiful, accomplished, new life-Beloved who is subject to your word? Hari helplessly repeats your pure name at every step; He does not move a blink from your meditation. The fair autumn night wanes instant by instant; lady, turn toward the direction of sweet attachment. I tell my own word — fair-faced, hear and heed; to fill dense viraha-pain without cause. Hit Harivansh: meeting on the bower’s leaf-bed, sport fairly and swim in the ocean of joy.`,
    art: "manuscript",
  },
  {
    n: 84,
    raag: "केदार",
    raagEn: "Kedār",
    raagMood: "गान, नागरता, मान-त्याग, प्रात",
    theme: "प्रातः रंग भरी",
    original: `आजुऽव देखियत है, हो प्यारी रंग भरी । 
मोपै न दुरत चोरी, वृषभानु की किशोरी, 
शिथिल कटि की डोरी, नंद के लालन सौं सुरत लरी ॥ 
मोतियन लर टूटी, चिकुर चन्द्रिका छूटी, 
रहसि रसिक लूटी, गंडन पीक परी । 
नैंनन आलस बस, अधर बिंब निरस, 
पुलक प्रेम परस, हित हरिवंश री राजत खरी`,
    meaningHi: `आज भी देखी जाती हो, प्यारी, रंग भरी। मुझसे चोरी नहीं दुरती, वृषभानु-किशोरी—शिथिल कटि-डोरी, नंदलालन से सुरत लरी। मोतियों की लड़ टूटी, चिकुर-चंद्रिका छूटी, रहसि रसिक ने लूटा, गंडों पर पीक पड़ी। नेत्र आलस-वश, बिंबाधर निरस, पुलक प्रेम-परस। हित हरिवंश: री, खरी राजती हो।`,
    meaningEn: `Even today you are seen, dear one, filled with colour. The theft cannot be hidden from me, Vrishabhanu-kishori — slack waist-cord, you fought the battle of union with Nanda’s darling. The pearl-string broke, the hair-moon slipped, in secret the rasika looted, betel fell on the cheeks. Eyes under languor, bimba-lips drained, horripilation from love’s touch. Hit Harivansh: truly, you shine.`,
    art: "cover-yugal",
  },
];

export const RAAG_COUNTS = [
  { raag: "विभास", raagEn: "Vibhās", from: 1, to: 6, count: 6 },
  { raag: "विलावल", raagEn: "Vilāval", from: 7, to: 13, count: 7 },
  { raag: "तोड़ी", raagEn: "Todī", from: 14, to: 17, count: 4 },
  { raag: "आसावरी", raagEn: "Āsāvarī", from: 18, to: 19, count: 2 },
  { raag: "धनाश्री", raagEn: "Dhanāśrī", from: 20, to: 26, count: 7 },
  { raag: "बसंत", raagEn: "Basant", from: 27, to: 28, count: 2 },
  { raag: "देवगंधार", raagEn: "Devagandhār", from: 29, to: 35, count: 7 },
  { raag: "सारंग", raagEn: "Sārang", from: 36, to: 51, count: 16 },
  { raag: "मलार", raagEn: "Malār", from: 52, to: 55, count: 4 },
  { raag: "गौड़", raagEn: "Gaud", from: 56, to: 56, count: 1 },
  { raag: "गौरी", raagEn: "Gaurī", from: 57, to: 65, count: 9 },
  { raag: "कल्याण", raagEn: "Kalyāṇ", from: 66, to: 71, count: 6 },
  { raag: "कान्हड़ा", raagEn: "Kānhaḍā", from: 72, to: 80, count: 9 },
  { raag: "केदार", raagEn: "Kedār", from: 81, to: 84, count: 4 },
];
