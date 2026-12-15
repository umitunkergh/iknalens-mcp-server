import { SECTORS } from './data/sectors.js';

const IKNALENS_WEB_EN = 'https://iknalens.umitunker.com/?lang=en';
const IKNALENS_WEB_TR = 'https://iknalens.umitunker.com/?lang=tr';
const CHROME_STORE_URL = 'https://chromewebstore.google.com/detail/cldhcoioeeiopifnikgcpnaedcgpdcim';
const MS_STORE_URL = 'https://apps.microsoft.com/detail/9NXFBJKVCBCR';

const OBJECTION_CATEGORIES = [
  {
    id: 'price_budget',
    patterns: [
      'price', 'expensive', 'cost', 'budget', 'discount', 'cheaper', 'afford', 'roi', 'quote', 'fee', 'margin', 'money',
      'fiyat', 'pahalı', 'bütçe', 'indirim', 'iskonto', 'ucuz', 'maliyet', 'teklif', 'para', 'ücret', 'yüksek'
    ],
    en: {
      label: 'Price & Budget Resistance',
      hiddenConcern: 'Unclear quantified value relative to cost, or fear of defending a premium spend internally without measurable ROI.',
      decisionLock: 'Value-to-Cost Ratio Lock — the buyer has not yet anchored the Cost of Inaction (COI) above the investment.',
      psychology: 'Loss aversion: the buyer perceives immediate cash outflow as certain while future operational gains feel abstract.',
      whatRisk: 'Budget overrun, margin compression, or personal accountability if payback lags.',
      whenTrigger: 'During budget review, procurement comparison, or late-stage commercial sign-off.',
      whereChannel: 'Commercial proposal review, procurement benchmarking, or CFO approval.',
      magnetStep: 'M (Metrics & Meaning) + A (Anchor Value): Quantify Cost of Inaction before discussing commercial terms.',
      clarifyingQuestion: 'When you compare our proposal against your target budget, is the main gap the total cash outlay or uncertainty around how quickly it pays back?',
      valueReframe: 'Rather than comparing line-item price alone, let us isolate what staying with the current bottleneck costs per quarter in {metrics}.',
      nextStep: 'Agree on a 2-week measurable pilot or ROI validation check with {decisionMakers} before any commercial adjustment.'
    },
    tr: {
      label: 'Fiyat ve Bütçe Direnci',
      hiddenConcern: 'Maliyete oranla somut değerin henüz netleşmemesi veya kurum içinde bu yatırımı savunma kaygısı.',
      decisionLock: 'Değer-Maliyet Oranı Kilidi — alıcı, eylemsizlik maliyetini (COI) henüz yatırım tutarının üzerinde konumlandırmamış.',
      psychology: 'Kayıptan kaçınma: alıcı bugünkü nakit çıkışını kesin bir risk, gelecekteki verimlilik artışını ise belirsiz görüyor.',
      whatRisk: 'Bütçe aşımı, kar marjı baskısı veya geri ödeme gecikirse kişisel sorumluluk alma endişesi.',
      whenTrigger: 'Bütçe değerlendirmesi, satın alma karşılaştırması veya son ticari onay aşamasında.',
      whereChannel: 'Teklif inceleme toplantısı, satın alma kıyaslaması veya finans onayı.',
      magnetStep: 'M (Metrik ve Anlam) + A (Değer Çıpası): Ticari koşulları konuşmadan önce eylemsizlik maliyetini rakamlaştırın.',
      clarifyingQuestion: 'Teklifimizi hedef bütçenizle kıyasladığınızda, asıl çekince toplam tutar mı yoksa geri dönüş hızının netleşmemesi mi?',
      valueReframe: 'Sadece birim fiyata bakmak yerine, mevcut darboğazın {metrics} tarafında size her çeyrekte neye mal olduğunu birlikte ölçelim.',
      nextStep: '{decisionMakers} ile ticari revizyona geçmeden önce 2 haftalık ölçülebilir bir pilot veya ROI doğrulaması üzerinde anlaşın.'
    }
  },
  {
    id: 'timing_deferral',
    patterns: [
      'later', 'next quarter', 'next month', 'next year', 'busy', 'no time', 'bandwidth', 'not ready', 'revisit', 'circle back', 'wait',
      'sonra', 'gelecek ay', 'gelecek çeyrek', 'seneye', 'vaktim yok', 'zaman', 'yoğun', 'şimdi değil', 'erteleyelim', 'döneyim', 'bekleyelim'
    ],
    en: {
      label: 'Timing & Priority Deferral',
      hiddenConcern: 'Low perceived urgency or fear that implementation bandwidth will disrupt active operations.',
      decisionLock: 'Urgency & Bandwidth Lock — the problem is acknowledged, but not yet ranked as a top-3 priority.',
      psychology: 'Status quo bias combined with cognitive overload; saying "later" avoids both conflict and effort.',
      whatRisk: 'Operational distraction, missed current-quarter targets, or team burnout during rollout.',
      whenTrigger: 'Mid-cycle competing projects, peak season, or unscheduled evaluation.',
      whereChannel: 'Follow-up email, discovery wrap-up, or post-demo momentum drop.',
      magnetStep: 'G (Gap & Urgency) + N (Next-Step Friction Removal): Separate true calendar constraints from polite brush-offs.',
      clarifyingQuestion: 'If we look ahead to next quarter, what specific milestone changes between today and then—or is the main concern implementation bandwidth right now?',
      valueReframe: 'Delaying does not pause the underlying leak in {metrics}; a lightweight phased start protects team bandwidth while stopping the bleed.',
      nextStep: 'Book a 15-minute scope check to map a low-friction kickoff with {decisionMakers} rather than leaving it open-ended.'
    },
    tr: {
      label: 'Zamanlama ve Öncelik Ertelemesi',
      hiddenConcern: 'Aciliyet algısının düşük kalması veya kurulum/geçiş sürecinin mevcut operasyonu aksatacağı korkusu.',
      decisionLock: 'Aciliyet ve Kapasite Kilidi — sorun kabul ediliyor ancak henüz ilk 3 öncelik arasına alınmamış.',
      psychology: 'Statüko yanlılığı ve zihinsel yorgunluk; "sonra bakalım" demek hem çatışmadan hem efordan kaçınmayı sağlar.',
      whatRisk: 'Operasyonel dağınıklık, dönem hedeflerinden sapma veya ekip içi adaptasyon yükü.',
      whenTrigger: 'Yoğun dönem, paralel projeler veya plansız değerlendirme süreçleri.',
      whereChannel: 'Takip e-postası, demo sonrası soğuma veya karar erteleme anı.',
      magnetStep: 'G (Boşluk ve Aciliyet) + N (Adım Sürtünmesini Azaltma): Gerçek takvim kısıtını nazik geçiştirmeden ayırın.',
      clarifyingQuestion: 'Önümüzdeki döneme baktığınızda bugünle o gün arasında değişecek somut koşul nedir, yoksa asıl çekince şu anki ekip yoğunluğu mu?',
      valueReframe: 'Ertelemek {metrics} tarafındaki kaybı durdurmuyor; aşamalı ve hafif bir başlangıç ekibi yormadan kaybı keser.',
      nextStep: 'Ucu açık bırakmak yerine {decisionMakers} ile düşük sürtünmeli bir başlangıç planı için 15 dakikalık kısa bir çerçeve görüşmesi sabitleyin.'
    }
  },
  {
    id: 'status_quo_vendor',
    patterns: [
      'current vendor', 'already have', 'happy with', 'existing', 'competitor', 'switch', 'disrupt', 'migration', 'locked in', 'contract',
      'mevcut', 'tedarikçi', 'memnunuz', 'çalışıyoruz', 'rakip', 'değiştirmek', 'düzen', 'bozmak', 'sözleşme', 'halihazırda'
    ],
    en: {
      label: 'Status Quo & Incumbent Vendor Lock',
      hiddenConcern: 'Switching feels riskier than tolerating minor flaws in the current setup.',
      decisionLock: 'Switching-Cost Lock — perceived migration pain outweighs promised upside.',
      psychology: 'Familiarity comfort: buyers know the flaws of their current vendor, whereas a new partner introduces unknown operational risk.',
      whatRisk: 'Migration downtime, data/workflow breakage, or internal blame if the switch underperforms.',
      whenTrigger: 'Annual renewal window, incumbent benchmarking, or outbound displacement.',
      whereChannel: 'Discovery call, RFP comparison, or incumbent contract review.',
      magnetStep: 'E (Evidence of Contrast) + T (Transition Safety): Never attack the incumbent; expose the blind spot they cannot solve.',
      clarifyingQuestion: 'Keeping a working setup makes total sense—out of curiosity, where does your current partner still force your team into manual workarounds?',
      valueReframe: 'You do not need to rip and replace everything on day one; running a parallel benchmark on {metrics} proves value with zero disruption.',
      nextStep: 'Propose a narrow side-by-side test on one workflow before touching the core contract with {decisionMakers}.'
    },
    tr: {
      label: 'Statüko ve Mevcut Tedarikçi Bağlılığı',
      hiddenConcern: 'Değişim riski, mevcut yapıdaki küçük aksaklıklara katlanmaktan daha tehlikeli görünüyor.',
      decisionLock: 'Geçiş Maliyeti Kilidi — algılanan geçiş zahmeti, vaat edilen iyileşmenin önüne geçmiş durumda.',
      psychology: 'Alışkanlık konforu: alıcı mevcut tedarikçinin kusurlarını biliyor, yeni bir çözüm ise bilinmeyen risk taşıyor.',
      whatRisk: 'Geçiş sırasında kesinti, iş akışı bozulması veya değişiklik beklenen sonucu vermezse kurum içi eleştiri.',
      whenTrigger: 'Sözleşme yenileme dönemi, kıyaslama süreci veya yeni çözüm araştırması.',
      whereChannel: 'Keşif görüşmesi, ihale/teklif karşılaştırması veya mevcut sistem değerlendirmesi.',
      magnetStep: 'E (Fark Kanıtı) + T (Geçiş Güvenliği): Mevcut tedarikçiyi kötülemeyin; çözemediği kör noktayı görünür kılın.',
      clarifyingQuestion: 'Çalışan düzeni korumak çok doğal; merak ettiğim nokta, mevcut yapınız ekibinizi hangi aşamada hala manuel çözümlere zorluyor?',
      valueReframe: 'İlk günden her şeyi söküp atmanız gerekmiyor; {metrics} üzerinde paralel bir kıyaslama sıfır kesintiyle gerçek farkı gösterir.',
      nextStep: 'Ana sözleşmeye dokunmadan {decisionMakers} ile tek bir iş akışında yan yana test önerin.'
    }
  },
  {
    id: 'authority_consensus',
    patterns: [
      'boss', 'team', 'leadership', 'board', 'committee', 'partner', 'spouse', 'family', 'approve', 'approval', 'ask', 'cfo', 'ceo', 'procurement',
      'yönetim', 'ekip', 'ortak', 'patron', 'müdür', 'kurul', 'onay', 'danışmam', 'eşim', 'ailem', 'satın alma', 'patronuma', 'sorayım'
    ],
    en: {
      label: 'Authority & Internal Consensus Barrier',
      hiddenConcern: 'The champion lacks unilateral sign-off power or does not feel equipped to pitch the business case internally.',
      decisionLock: 'Multi-Stakeholder Alignment Lock — the economic buyer or silent veto holder is not yet in the conversation.',
      psychology: 'Social and career protection: champions avoid sticking their neck out unless armed with undeniable internal proof.',
      whatRisk: 'Internal rejection, stalled deal in committee, or misalignment between technical and financial buyers.',
      whenTrigger: 'Post-proposal review, multi-department sign-off, or late-stage champion handoff.',
      whereChannel: 'Internal executive summary, procurement desk, or stakeholder alignment meeting.',
      magnetStep: 'N (Navigate Stakeholders) + E (Executive Business Case): Equip your champion with a 1-page decision brief.',
      clarifyingQuestion: 'When you bring this to {decisionMakers}, which specific metric or risk will they challenge first?',
      valueReframe: 'Let us build a concise 1-page business case tailored to {decisionMakers} so you do not have to translate the value alone.',
      nextStep: 'Offer a 10-minute joint alignment call with {decisionMakers} to answer technical or financial questions directly.'
    },
    tr: {
      label: 'Yetki ve Kurum İçi Onay Bariyeri',
      hiddenConcern: 'Muhatabınızın tek başına imza yetkisi yok veya çözümü üst yönetime/onaycıya nasıl savunacağını bilmiyor.',
      decisionLock: 'Çoklu Paydaş Hizalama Kilidi — ekonomik karar verici veya gizli veto sahibi henüz sürece dahil değil.',
      psychology: 'Kariyer ve itibar koruması: iç destekçi, elinde güçlü kanıt olmadan yönetim karşısında risk almak istemez.',
      whatRisk: 'Yönetimden ret gelmesi, kurulda sürecin kilitlenmesi veya teknik/finansal beklentilerin çatışması.',
      whenTrigger: 'Teklif sonrası iç değerlendirme veya çoklu birim onay aşaması.',
      whereChannel: 'Yönetim sunumu, satın alma masası veya aile/ortak istişaresi.',
      magnetStep: 'N (Paydaş Navigasyonu) + E (Yönetici Özeti): İç destekçinize savunması kolay tek sayfalık değer özeti verin.',
      clarifyingQuestion: 'Bu konuyu {decisionMakers} ile paylaştığınızda ilk olarak hangi metrik veya risk üzerinden soru gelecektir?',
      valueReframe: 'Değeri tek başınıza anlatmak zorunda kalmamanız için {decisionMakers} odağında 1 sayfalık net bir gerekçe özeti hazırlayalım.',
      nextStep: 'Teknik veya finansal soruları doğrudan yanıtlamak için {decisionMakers} katılımıyla 10 dakikalık kısa bir hizalama görüşmesi önerin.'
    }
  },
  {
    id: 'trust_proof',
    patterns: [
      'proof', 'guarantee', 'sure', 'work for us', 'case study', 'reference', 'scam', 'pyramid', 'trust', 'failed', 'skeptical', 'results',
      'emin', 'garanti', 'kanıt', 'referans', 'örnek', 'çalışır mı', 'işe yarar mı', 'güven', 'saadet', 'piramit', 'hayal kırıklığı', 'sonuç'
    ],
    en: {
      label: 'Trust, Proof & Credibility Skepticism',
      hiddenConcern: 'Past vendor disappointments or skepticism that generic promises will hold in their specific environment.',
      decisionLock: 'Credibility & Evidence Lock — claims are treated as marketing until verified by peer context.',
      psychology: 'Defensive skepticism: buyers protect themselves from overpromising by demanding context-specific proof.',
      whatRisk: 'Reputational damage from backing an unproven solution or repeating a past failed initiative.',
      whenTrigger: 'Early discovery, category skepticism, or post-demo validation.',
      whereChannel: 'Proof review, reference check, or pilot scoping.',
      magnetStep: 'E (Evidence) + T (Transparent Risk Boundaries): Validate skepticism and anchor proof in peer industry metrics.',
      clarifyingQuestion: 'Given past experiences in your space, what single measurable proof point would make you confident this works in your environment?',
      valueReframe: 'Healthy skepticism is fair—here is how peer teams in {industry} track success using {metrics} before committing long term.',
      nextStep: 'Share a relevant {industry} case benchmark or define a low-risk proof-of-value milestone.'
    },
    tr: {
      label: 'Güven, Kanıt ve Sonuç Şüpheciliği',
      hiddenConcern: 'Geçmiş kötü deneyimler veya vaat edilen sonuçların kendi özel koşullarında çalışmayacağı kuşkusu.',
      decisionLock: 'Güvenilirlik ve Kanıt Kilidi — söylemler, sektöre özgü somut kanıt görülene kadar pazarlama vaadi olarak algılanıyor.',
      psychology: 'Savunmacı şüphecilik: alıcı, abartılı vaatlere karşı kendini korumak için kendi sektöründen doğrulama ister.',
      whatRisk: 'Kanıtlanmamış bir çözüme kefil olup kurum içinde itibar kaybetme veya eski bir hatayı tekrarlama korkusu.',
      whenTrigger: 'İlk keşif görüşmesi, kategori önyargısı veya demo sonrası doğrulama.',
      whereChannel: 'Referans kontrolü, vaka incelemesi veya pilot kapsam görüşmesi.',
      magnetStep: 'E (Kanıt) + T (Şeffaf Risk Sınırları): Şüpheyi meşru görün ve kanıtı doğrudan sektör metriklerine bağlayın.',
      clarifyingQuestion: 'Geçmiş tecrübelerinize baktığınızda, bu yapının sizde de çalıştığına emin olmanız için ilk görmek isteyeceğiniz somut kanıt nedir?',
      valueReframe: 'Bu konuda temkinli olmanız çok haklı; {industry} alanındaki benzer ekipler uzun vadeli karar öncesi {metrics} üzerinden ölçüm yapıyor.',
      nextStep: '{industry} odaklı somut bir vaka örneği paylaşın veya düşük riskli bir doğrulama adımı tanımlayın.'
    }
  },
  {
    id: 'need_priority',
    patterns: [
      'need', 'not interested', 'send info', 'send email', 'brochure', 'already fine', 'no problem', 'small', 'later',
      'ihtiyacımız yok', 'ilgilenmiyoruz', 'mail atın', 'bilgi gönderin', 'broşür', 'sorunumuz yok', 'gerek yok'
    ],
    en: {
      label: 'Latent Need / "Send Info" Brush-Off',
      hiddenConcern: 'The buyer does not yet connect the solution to a felt operational pain or measurable upside.',
      decisionLock: 'Problem-Awareness Lock — without a recognized gap, any pitch feels like noise.',
      psychology: 'Attention filtering: buyers use polite deflections to end unanchored pitches quickly.',
      whatRisk: 'Wasted evaluation time on a problem they believe is already under control.',
      whenTrigger: 'Cold outreach, early qualification, or surface-level discovery.',
      whereChannel: 'Cold call, LinkedIn DM, or initial email reply.',
      magnetStep: 'M (Meaningful Gap) + A (Attention Hook): Diagnose one specific friction before sending any deck.',
      clarifyingQuestion: 'Happy to send a brief note—so I do not send generic material, how are you currently handling {riskTriggers}?',
      valueReframe: 'Most teams we speak with in {industry} felt fine until they measured the hidden drag on {metrics}.',
      nextStep: 'Ask permission for one diagnostic question before sending a tailored 3-bullet summary.'
    },
    tr: {
      label: 'Gizli İhtiyaç / "Mail Atın" Geçişi',
      hiddenConcern: 'Alıcı, çözümü henüz kendi operasyonunda hissettiği somut bir ağrı veya kazançla eşleştirmemiş.',
      decisionLock: 'Sorun Farkındalığı Kilidi — hissedilen bir boşluk yoksa her sunum gürültü olarak algılanır.',
      psychology: 'Dikkat filtresi: alıcılar, değeri henüz netleşmemiş görüşmeleri hızlıca bitirmek için nazik kaçış cümleleri kullanır.',
      whatRisk: 'Zaten kontrol altında sandıkları bir konu için gereksiz zaman harcama endişesi.',
      whenTrigger: 'İlk temas, soğuk arama/mesaj veya erken eleme aşaması.',
      whereChannel: 'Soğuk arama, LinkedIn mesajı veya ilk e-posta yanıtı.',
      magnetStep: 'M (Anlamlı Boşluk) + A (Dikkat Kancası): Doküman göndermeden önce tek bir somut sürtünme noktasını teşhis edin.',
      clarifyingQuestion: 'Memnuniyetle kısa bir özet paylaşayım; genel bir broşür yollamamak için soruyorum, şu an {riskTriggers} tarafını nasıl yönetiyorsunuz?',
      valueReframe: '{industry} sektöründe görüştüğümüz çoğu ekip, {metrics} üzerindeki gizli kaybı ölçene kadar mevcut düzenini yeterli görüyordu.',
      nextStep: 'Kişiselleştirilmiş 3 maddelik bir özet göndermeden önce tek bir teşhis sorusu için izin isteyin.'
    }
  }
];

export function resolveSector(industryInput) {
  if (!industryInput || typeof industryInput !== 'string') {
    return SECTORS[0];
  }
  const q = industryInput.trim().toLowerCase();
  return (
    SECTORS.find((s) => s.id.toLowerCase() === q) ||
    SECTORS.find(
      (s) =>
        s.nameEn.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.shortNameEn.toLowerCase().includes(q) ||
        s.shortName.toLowerCase().includes(q)
    ) ||
    SECTORS[0]
  );
}

function detectCategory(objectionText) {
  const lower = objectionText.toLowerCase();
  let best = OBJECTION_CATEGORIES[0];
  let bestScore = -1;

  for (const cat of OBJECTION_CATEGORIES) {
    let score = 0;
    for (const kw of cat.patterns) {
      if (lower.includes(kw)) {
        score += kw.includes(' ') ? 2 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      best = cat;
    }
  }

  return bestScore > 0 ? best : OBJECTION_CATEGORIES[0];
}

function fillTemplate(template, vars) {
  return template
    .replaceAll('{industry}', vars.industry)
    .replaceAll('{decisionMakers}', vars.decisionMakers)
    .replaceAll('{metrics}', vars.metrics)
    .replaceAll('{riskTriggers}', vars.riskTriggers);
}

export function listIndustries(language = 'en') {
  const isTr = language === 'tr';
  return {
    count: SECTORS.length,
    industries: SECTORS.map((s) => ({
      id: s.id,
      name: isTr ? s.name : s.nameEn,
      group: isTr ? s.group : s.groupEn,
      decisionMakers: isTr ? s.decisionMakers : s.decisionMakersEn,
      sampleObjection: isTr ? s.sampleObjections[0] : s.sampleObjectionsEn[0]
    })),
    liveTool: isTr ? IKNALENS_WEB_TR : IKNALENS_WEB_EN
  };
}

export function getIndustryPlaybook({ industry, language = 'en' }) {
  const sector = resolveSector(industry);
  const isTr = language === 'tr';

  return {
    id: sector.id,
    name: isTr ? sector.name : sector.nameEn,
    group: isTr ? sector.group : sector.groupEn,
    decisionMakers: isTr ? sector.decisionMakers : sector.decisionMakersEn,
    buyerMetrics: isTr ? sector.buyerMetrics : sector.buyerMetricsEn,
    riskTriggers: isTr ? sector.riskTriggers : sector.riskTriggersEn,
    jargon: isTr ? sector.jargon : sector.jargonEn,
    sampleObjections: isTr ? sector.sampleObjections : sector.sampleObjectionsEn,
    methodology: 'Değer Odaklı Satış® & MAGNET Modeli®',
    liveTool: isTr ? IKNALENS_WEB_TR : IKNALENS_WEB_EN
  };
}

export function decodeObjection({ objection, industry = 'general', language = 'en' }) {
  const sector = resolveSector(industry);
  const category = detectCategory(objection);
  const isTr = language === 'tr';
  const loc = isTr ? category.tr : category.en;

  const vars = {
    industry: isTr ? sector.name : sector.nameEn,
    decisionMakers: isTr ? sector.decisionMakers : sector.decisionMakersEn,
    metrics: isTr ? sector.buyerMetrics : sector.buyerMetricsEn,
    riskTriggers: isTr ? sector.riskTriggers : sector.riskTriggersEn
  };

  return {
    methodology: 'Değer Odaklı Satış® & MAGNET Modeli® (IknaLens Engine)',
    industry: {
      id: sector.id,
      name: vars.industry,
      jargon: isTr ? sector.jargon : sector.jargonEn
    },
    objectionCategory: {
      id: category.id,
      label: loc.label
    },
    icebergAnalysis: {
      surfacePhrase: objection.trim(),
      hiddenConcern: loc.hiddenConcern,
      realDecisionLock: loc.decisionLock,
      underlyingBuyerPsychology: loc.psychology
    },
    fiveW1HMap: {
      who: vars.decisionMakers,
      what: loc.whatRisk,
      why: vars.metrics,
      when: loc.whenTrigger,
      where: loc.whereChannel,
      how: loc.magnetStep
    },
    responseFramework: {
      clarifyingQuestion: fillTemplate(loc.clarifyingQuestion, vars),
      valueReframe: fillTemplate(loc.valueReframe, vars),
      nextStepCommitment: fillTemplate(loc.nextStep, vars)
    },
    links: {
      webApp: isTr ? IKNALENS_WEB_TR : IKNALENS_WEB_EN,
      chromeExtension: CHROME_STORE_URL,
      windowsApp: MS_STORE_URL
    }
  };
}

export function getMagnetFramework(language = 'en') {
  const isTr = language === 'tr';
  if (isTr) {
    return {
      creator: 'Ümit ÜNKER',
      title: 'Değer Odaklı Satış® ve MAGNET Modeli®',
      summary:
        'B2B satışta yüzeydeki itiraza savunma veya indirimle tepki vermek yerine, alıcının gerçek karar kilidini ve eylemsizlik maliyetini ortaya çıkaran yapısal satış yaklaşımı.',
      pillars: {
        M: 'Metrics & Meaning — Karar vericinin gerçekten ölçtüğü metriklere ve iş anlamına bağlan.',
        A: 'Anchor Value — Fiyat konuşmadan önce eylemsizlik maliyetini (COI) çıpala.',
        G: 'Gap & Urgency — Mevcut durum ile hedef sonuç arasındaki boşluğu görünür kıl.',
        N: 'Navigate Stakeholders — Gizli onaycıları ve karar kilidini haritala.',
        E: 'Evidence of Contrast — Sektöre özel somut kanıt ve vaka sun.',
        T: 'Transition Safety — Düşük riskli, ölçülebilir sonraki adımı tasarla.'
      },
      iknaLens: {
        webApp: IKNALENS_WEB_TR,
        chromeExtension: CHROME_STORE_URL,
        windowsApp: MS_STORE_URL
      }
    };
  }

  return {
    creator: 'Ümit ÜNKER',
    title: 'Değer Odaklı Satış® (Value-Driven Sales) & MAGNET Modeli®',
    summary:
      'A structured B2B sales methodology designed to diagnose the hidden decision lock and Cost of Inaction behind surface buyer objections instead of reacting with discounts.',
    pillars: {
      M: 'Metrics & Meaning — Anchor to the KPIs the buyer actually owns.',
      A: 'Anchor Value — Establish Cost of Inaction (COI) before commercial negotiation.',
      G: 'Gap & Urgency — Quantify the operational gap between status quo and target state.',
      N: 'Navigate Stakeholders — Map economic buyers, champions, and silent veto holders.',
      E: 'Evidence of Contrast — Deliver industry-native proof and risk mitigation.',
      T: 'Transition Safety — Propose a low-friction, measurable next commitment.'
    },
    iknaLens: {
      webApp: IKNALENS_WEB_EN,
      chromeExtension: CHROME_STORE_URL,
      windowsApp: MS_STORE_URL
    }
  };
}
