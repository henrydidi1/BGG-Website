import Image from "next/image";
import yusheng from "../../public/team/yusheng-yang.webp";
import roberta from "../../public/team/roberta-griga.webp";

const team = {
  zh: {
    label: "我们的团队",
    headline: "创始人亲自参与，\nAI 提升效率",
    introduction: [
      "BrandGo.Global 由拥有企业经营与国际营销经验的专业人士组成。从市场研究、品牌策略到内容制作与广告投放，核心成员直接参与客户项目的策划与执行。",
      "我们将跨国商业经验、创意能力与人工智能技术相结合，以精简、灵活的团队，为企业提供高效的海外市场营销服务。",
    ],
    expertise: "专业领域",
    contact: "聊聊你的出海计划",
    members: [
      {
        name: "杨雨昇",
        englishName: "Yusheng",
        portrait: yusheng,
        role: "创始人",
        specialty: <><span>跨境品牌营销</span><span>与 GTM 增长专家</span></>,
        bio: [
          "杨雨昇是一位拥有 12 年品牌经营与市场营销经验的创业者及跨境营销战略专家，业务经历涵盖消费品、制造业、国际贸易与数字营销。",
          "他曾在英国学习与生活 7 年，先后获得兰卡斯特大学会计与金融学学士学位及华威大学项目管理硕士学位，足迹遍及全球 40 多个国家。",
          "他先后创办并经营多个消费品牌，其中一个高端宠物食品品牌从零起步，历经外部融资、自建工厂及全国市场拓展，在 4 年内实现年营收 1,500 万元，最终被收购。",
          "他也曾经营连接中国制造企业与欧洲连锁零售商的 B2B 出口业务，通过产品开发、供应链优化与商业策略调整，提升产品的国际竞争力。",
          "在 BrandGo.Global，他直接与企业创始人及经营管理团队合作，帮助企业识别海外市场机会、优化品牌定位并制定客户开发策略。",
          "他亲自负责客户的内容营销与品牌传播，从创意策划、文案撰写到数字内容制作与社交媒体营销，将产品特点、制造能力与技术优势转化为海外买家关心的内容。他将 AI 融入市场研究、创意制作与营销流程，让精简的团队能够同时服务多个市场和渠道。",
        ],
        skills: [
          "跨境品牌建设与国际市场营销",
          "海外市场进入策略（GTM）与业务增长",
          "品牌定位、产品开发与市场本土化",
          "内容营销、创意策划与品牌传播",
          "B2B 客户开发与海外分销渠道建设",
          "AI 市场情报与营销自动化",
        ],
        closing: <>他同时也是 <strong>GoRadar AI™</strong> 的创立者，该平台整合市场研究、竞争对手监测与买家情报，为企业的海外市场决策提供支持。</>,
      },
      {
        name: "Roberta Grīga",
        portrait: roberta,
        role: "数字营销与广告专家",
        specialty: "国际市场增长顾问",
        bio: [
          "Roberta 是一位来自拉脱维亚的数字营销与广告专家、Google 认证培训师，拥有 10 年行业经验，专注于欧洲及北美市场的业务拓展、数字营销策略与效果营销。",
          "凭借对欧美消费者行为及数字媒体使用习惯的深入理解，她帮助企业根据当地市场环境调整营销策略、品牌传播方式与客户获取渠道。",
          "她的专业经历涵盖多平台广告投放、电子商务及潜在客户开发，擅长 Google、Facebook、Instagram 和 TikTok 等平台的广告策划与管理，通过受众洞察、创意测试与效果分析持续优化营销表现。",
          "她还将数据分析、人工智能与营销自动化应用于数字营销策略，帮助企业提高营销决策的准确性与运营效率。",
          "在 BrandGo.Global，她主要负责数字营销策略、广告投放与客户获取，帮助企业触达目标受众，拓展海外市场并实现持续增长。",
        ],
        skills: [
          "国际市场进入与业务拓展策略",
          "数字营销策略与广告效果优化",
          "Google、Facebook、Instagram 及 TikTok 广告投放",
          "电子商务与潜在客户开发",
          "消费者行为研究与目标受众分析",
          "数据分析、人工智能与营销自动化",
        ],
        closing: <>Roberta 同时在<strong>拉脱维亚大学</strong>讲授数字营销课程，并担任 <strong>Grow with Google</strong> 项目培训讲师，至今已教授近 <strong>3,000 名学生</strong>。</>,
      },
    ],
  },
  en: {
    label: "Our Team",
    headline: "Founder-led.\nAI-enabled.\nHands-on.",
    introduction: [
      "BrandGo.Global brings together experienced entrepreneurs and marketing professionals who work directly with clients, from strategy to execution.",
      "We combine international business experience, creative expertise and AI to deliver market research, brand development, content production and digital marketing across borders with a lean team.",
    ],
    expertise: "Areas of expertise",
    contact: "Let’s talk about your plans",
    members: [
      {
        name: "Yusheng Yang",
        portrait: yusheng,
        role: "Founder",
        specialty: <><span>Cross-Border Branding &amp;</span>{" "}<span>Go-to-Market Strategist</span></>,
        bio: [
          "Yusheng is an entrepreneur and cross-border marketing strategist with 12 years of experience in brand development, business operations and growth across consumer goods, manufacturing, international trade and digital marketing.",
          "He spent seven years in the UK, earning a BSc in Accounting and Finance from Lancaster University and an MSc in Programme and Project Management from the University of Warwick. He has travelled to over 40 countries.",
          "Yusheng has founded and managed multiple consumer brands. He built a premium pet food business from the ground up, secured external investment, established his own manufacturing facility and grew annual revenue to RMB 15 million within four years. The business was subsequently acquired.",
          "He also developed B2B export operations connecting Chinese manufacturers with European retail chains through product development, supply chain optimisation and commercial strategy.",
          "At BrandGo.Global, Yusheng works directly with founders and business owners to identify international opportunities, refine brand positioning and develop customer acquisition strategies.",
          "He personally plans and creates content for clients, from creative direction and copywriting to digital production and social media marketing. He translates complex products, manufacturing capabilities and technical advantages into stories that resonate with international buyers. He uses AI in research, production and marketing to help a lean team work across markets and channels.",
        ],
        skills: [
          "Cross-border branding and international marketing",
          "Go-to-market (GTM) strategy and market expansion",
          "Brand positioning, product development and localisation",
          "Content marketing, creative direction and brand communications",
          "B2B customer acquisition and distribution channel development",
          "AI-powered market intelligence and marketing automation",
        ],
        closing: <>Yusheng is also the creator of <strong>GoRadar AI™</strong>, a market intelligence platform integrating market research, competitor monitoring and buyer intelligence to support international business decisions.</>,
      },
      {
        name: "Roberta Grīga",
        portrait: roberta,
        role: <><span>Digital Marketing &amp;</span>{" "}<span>Advertising Expert</span></>,
        specialty: <>International <span>Growth Consultant</span></>,
        bio: [
          "Roberta is a Latvian digital marketing and advertising expert and Google Certified Trainer with 10 years of industry experience, specialising in international market expansion, digital strategy and performance marketing across European and North American markets.",
          "With a deep understanding of Western consumer behaviour and digital media consumption, she helps businesses adapt their marketing strategies, brand communications and customer acquisition approaches to local market conditions.",
          "Her professional experience spans multi-platform advertising, e-commerce and lead generation. She develops and manages campaigns across Google, Facebook, Instagram and TikTok, combining audience insights, creative testing and performance analysis to improve marketing effectiveness.",
          "She also integrates data analytics, artificial intelligence and marketing automation into digital marketing strategies to support more informed decisions and improve operational efficiency.",
          "At BrandGo.Global, Roberta focuses on digital marketing strategy, paid advertising and customer acquisition, helping businesses reach relevant audiences and develop sustainable growth in international markets.",
        ],
        skills: [
          "International market entry and expansion strategies",
          "Digital marketing strategy and performance optimisation",
          "Google, Facebook, Instagram and TikTok advertising",
          "E-commerce and lead generation",
          "Consumer behaviour and audience analysis",
          "Data analytics, AI and marketing automation",
        ],
        closing: <>Alongside her agency work, Roberta lectures in digital marketing at the <strong>University of Latvia</strong> and delivers training through the <strong>Grow with Google</strong> programme. She has taught nearly <strong>3,000 students</strong>.</>,
      },
    ],
  },
};

interface TeamSectionProps {
  lang: keyof typeof team;
  onContact: () => void;
}

// Keep names and quantities together without forcing whole paragraphs onto fixed lines.
function teamCopy(text: string) {
  const phrases = /(Google Certified Trainer|Google 认证培训师|BrandGo\.Global|GoRadar AI™|GTM 增长专家|Go-to-market \(GTM\)|RMB 15 million|[\d,]+ (?:万元|年内?|多个国家|years|countries)|Lancaster University|University of Warwick|兰卡斯特大学|华威大学|拉脱维亚|市场研究|广告投放|品牌策略|品牌传播|技术优势|内容制作|业务增长|生产工厂|自建工厂|执行效率|策划与执行|数字营销|市场营销|海外市场|创意策划|品牌定位|供应链|人工智能|营销自动化)/g;
  return text.split(phrases).map((part, index) =>
    index % 2 ? <span key={index} className="whitespace-nowrap">{part}</span> : part
  );
}

export default function TeamSection({ lang, onContact }: TeamSectionProps) {
  const t = team[lang];

  return (
    <section id="team" aria-labelledby="team-heading" className="max-w-7xl mx-auto scroll-mt-24 [line-break:strict] hyphens-none">
      <header className="grid lg:grid-cols-2 gap-6 lg:gap-12 xl:gap-16 mb-10 md:mb-14">
        <div>
          <h3 id="team-heading" className="mb-5 text-sm font-black tracking-widest uppercase text-[#E5FF00]">{t.label}</h3>
          <p className="whitespace-pre-line text-[clamp(1.875rem,8.5vw,2.25rem)] sm:text-5xl xl:text-[3.25rem] font-black leading-[1.12] tracking-tight">
            {t.headline}
          </p>
        </div>
        <div className="space-y-3 text-base md:text-lg leading-relaxed text-gray-300 max-w-2xl">
          {t.introduction.map((paragraph) => <p key={paragraph} className="text-pretty">{teamCopy(paragraph)}</p>)}
        </div>
      </header>

      <div className="grid lg:grid-cols-2 gap-x-12 xl:gap-x-16 gap-y-14 lg:gap-y-6">
        {t.members.map((member) => (
          <article key={member.name} className="grid min-w-0 gap-y-6 lg:row-span-4 lg:grid-rows-subgrid border-t border-white/25 pt-6 md:pt-8">
            <div className="grid grid-cols-[33%_1fr] min-[375px]:grid-cols-[36%_1fr] sm:grid-cols-[40%_1fr] items-center gap-3 min-[375px]:gap-5 md:gap-7">
              <Image
                src={member.portrait}
                alt={member.name}
                sizes="(min-width: 1344px) 244px, (min-width: 1024px) 18vw, (min-width: 640px) 37vw, 32vw"
                className="w-full aspect-[4/5] object-cover object-top"
              />
              <div className="min-w-0 text-[clamp(0.8125rem,4vw,0.875rem)] sm:text-base xl:text-lg leading-snug [&_p_span]:inline-block">
                <h4 className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 text-[#E5FF00] font-black tracking-tight text-[clamp(1.25rem,6.3vw,1.5rem)] sm:text-3xl xl:text-4xl mb-3">
                  <span className="whitespace-nowrap">{member.name}</span>
                  {"englishName" in member && <span lang="en" className="text-[0.72em] font-bold tracking-normal">{member.englishName}</span>}
                </h4>
                <p className="font-bold text-balance">{member.role}</p>
                <p className="mt-1 text-gray-300 text-balance">{member.specialty}</p>
              </div>
            </div>
            <div className="space-y-4 leading-[1.75] text-gray-300 text-pretty">
              {member.bio.map((paragraph) => <p key={paragraph}>{teamCopy(paragraph)}</p>)}
            </div>
            <div className="border-t border-white/15 pt-5">
              <h5 className="text-lg font-bold mb-3">{t.expertise}</h5>
              <ul className="list-disc pl-5 marker:text-[#E5FF00] space-y-1.5 text-balance text-gray-300">
                {member.skills.map((item) => <li key={item}>{teamCopy(item)}</li>)}
              </ul>
            </div>
            <p className="leading-relaxed text-pretty text-gray-300 border-l-2 border-[#E5FF00] pl-4 self-start [&_strong]:text-white [&_strong]:whitespace-nowrap">{member.closing}</p>
          </article>
        ))}
      </div>

      <button
        type="button"
        onClick={onContact}
        className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#E5FF00] px-6 py-3 text-base font-bold text-black hover:bg-white"
      >
        {t.contact} <span aria-hidden="true">→</span>
      </button>
    </section>
  );
}
