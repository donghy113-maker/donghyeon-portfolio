"use client";

import { useEffect, useState, useRef } from "react";

import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";

import {
  ArrowRight,
  TrendingUp,
  BarChart3,
  MousePointerClick,
  Search,
  Plane,
  Car,
  GraduationCap,
  Lightbulb,
  Pill,
  Dumbbell,
  UtensilsCrossed,
  Music2,
} from "lucide-react";
type PortfolioKey = "furniture" | "travel" | "medical";

const portfolioDetails: Record<
  PortfolioKey,
  {
    label: string;
    title: string;
    channel: string;
    goal: string;
    result: string;
    summary: string;
    strategies: string[];
  }
> = {
  furniture: {
    label: "Furniture",
    title: "가구 업종 퍼포먼스 전략",
    channel: "Naver · META",
    goal: "ROAS 개선",
    result: "ROAS +182%",
    summary:
      "스마트스토어 및 브랜드 검색 중심으로 유입 품질을 개선하고, 구매 가능성이 높은 키워드와 소재를 중심으로 효율을 최적화했습니다.",
    strategies: [
      "구매 의도 높은 키워드 중심으로 캠페인 구조 재정리",
      "브랜드/비브랜드 키워드 분리 운영",
      "ROAS 낮은 키워드 예산 축소 및 고효율 키워드 집중",
    ],
  },
  travel: {
    label: "Travel",
    title: "여행 업종 문의 전환 전략",
    channel: "Naver · Google · META",
    goal: "문의 증가",
    result: "전환율 개선",
    summary:
      "여행 상품 특성에 맞춰 시즌성 키워드와 문의 전환형 소재를 조합해 상담 유입을 확대하는 방향으로 운영했습니다.",
    strategies: [
      "시즌별 여행 수요에 맞춘 키워드 세분화",
      "문의 유도형 광고 소재 테스트",
      "랜딩페이지 흐름 기준으로 이탈 구간 개선",
    ],
  },
  medical: {
    label: "Medical",
    title: "병원 업종 광고 최적화",
    channel: "Naver SA · GFA",
    goal: "상담 문의 확대",
    result: "CPA 개선",
    summary:
      "진료 과목별 검색 의도를 분리하고, 문의 가능성이 높은 유저 중심으로 광고 노출을 조정해 효율을 개선했습니다.",
    strategies: [
      "진료 과목별 캠페인 구조 분리",
      "지역 기반 키워드와 증상 키워드 구분 운영",
      "전환 가능성이 낮은 검색어 지속 제외",
    ],
  },
};
export default function Home() {

  /* MOUSE GLOW */
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, {
    damping: 40,
    stiffness: 300,
  });

  const smoothY = useSpring(mouseY, {
    damping: 40,
    stiffness: 300,
  });

  /* PORTFOLIO MODAL */
  const [selectedPortfolio, setSelectedPortfolio] =
  useState<PortfolioKey | null>(null);

  useEffect(() => {

    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX - 200);
      mouseY.set(e.clientY - 200);
    };

    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
    };
  }, [mouseX, mouseY]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* BACKGROUND */}
      <div className="absolute top-[-250px] right-[-100px] h-[600px] w-[600px] rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute bottom-[-300px] left-[-150px] h-[600px] w-[600px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />

      {/* MOUSE GLOW */}
      <motion.div
        className="pointer-events-none fixed z-0 h-[400px] w-[400px] rounded-full bg-cyan-400/10 blur-3xl"
        style={{
          x: smoothX,
          y: smoothY,
        }}
      />

      {/* HEADER */}
      <header className="relative z-20 flex items-center justify-between px-8 py-6 lg:px-20">

<div className="text-2xl font-black tracking-tight md:text-3xl">
  MIRAE I&C
</div>

        <nav className="hidden gap-12 text-sm text-gray-300 md:flex">

          <a
            href="#about"
            className="transition hover:text-cyan-300"
          >
            About
          </a>
          <a
            href="#insight"
            className="transition hover:text-cyan-300"
          >
            Insight
          </a>
          <a
            href="#seo"
            className="transition hover:text-cyan-300"
          >
            SEO
          </a>
          <a
            href="#portfolio"
            className="transition hover:text-cyan-300"
          >
            Portfolio
          </a>

          <a
            href="#contact"
            className="transition hover:text-cyan-300"
          >
            Contact
          </a>
        </nav>

<a
  href="#contact"
  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/10 md:px-6"
>
  문의하기
</a>
      </header>

{/* HERO */}
<motion.section
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-[1600px] flex-col items-center justify-center px-8 py-10 lg:flex-row lg:gap-20 lg:px-20"
>
{/* HERO VIDEO BACKGROUND */}
<div className="absolute inset-0 -z-10 overflow-hidden rounded-[40px] opacity-70">

  <video
    autoPlay
    muted
    loop
    playsInline
    className="h-full w-full object-cover"
  >
    <source src="/background.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-[#050816]/45" />
  <div className="absolute inset-0 bg-gradient-to-r from-[#050816] via-[#050816]/70 to-transparent" />
</div>
  {/* LEFT */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="flex-[0.9]"
  >

    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-gray-300 backdrop-blur">
      <span className="h-2 w-2 rounded-full bg-blue-400" />
      Premium Performance Marketer
    </div>

    <h1 className="text-4xl font-black leading-tight tracking-tight sm:text-5xl md:text-6xl">
      브랜드의 성장을
      <br />
      설계하는
      <br />

      <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
        퍼포먼스 마케터
      </span>
    </h1>

    <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400 md:text-xl">
      NAVER · META · GOOGLE 기반의
      <br />
      실전 중심 광고 전략과 운영 인사이트
    </p>
<div className="mt-8 grid max-w-xl grid-cols-3 gap-4">

  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
    <h3 className="text-3xl font-black text-cyan-300">
      <CountUpNumber to={150} suffix="+" />
    </h3>
    <p className="mt-2 text-sm text-gray-400">
      클라이언트
    </p>
  </div>

  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
    <h3 className="text-3xl font-black text-blue-300">
      104M+
    </h3>
    <p className="mt-2 text-sm text-gray-400">
      운영광고비
    </p>
  </div>

  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
    <h3 className="text-3xl font-black text-white">
      95+
    </h3>
    <p className="mt-2 text-sm text-gray-400">
      프로젝트
    </p>
  </div>
</div>
    <div className="mt-10 flex flex-col gap-4 sm:flex-row">

      <a
        href="#portfolio"
        className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-blue-500/30 bg-blue-500 px-8 py-4 font-semibold text-white shadow-[0_0_30px_rgba(59,130,246,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(59,130,246,0.8)]"
      >
        <span className="absolute inset-0 -translate-x-full [animation:shimmer_3s_linear_infinite] bg-gradient-to-r from-transparent via-white/60 to-transparent" />

        <span className="relative z-10 flex items-center">
          포트폴리오 보기
          <ArrowRight className="ml-2 h-5 w-5 transition group-hover:translate-x-1" />
        </span>
      </a>

      <a
        href="#contact"
        className="group relative inline-flex items-center justify-center overflow-hidden rounded-2xl border border-cyan-500/30 bg-cyan-500 px-8 py-4 font-semibold text-black shadow-[0_0_30px_rgba(34,211,238,0.35)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(34,211,238,0.8)]"
      >
        <span className="absolute inset-0 -translate-x-full [animation:shimmer_3s_linear_infinite] bg-gradient-to-r from-transparent via-white/70 to-transparent" />

        <span className="relative z-10 flex items-center">
          광고 문의하기
          <ArrowRight className="ml-2 h-5 w-5 transition group-hover:translate-x-1" />
        </span>
      </a>
    </div>
  </motion.div>

{/* RIGHT */}
<motion.div
  initial={{ opacity: 0, scale: 0.9, x: 40 }}
  animate={{ opacity: 1, scale: 1, x: 0 }}
  transition={{ duration: 0.9 }}
  className="mt-12 flex-[0.9] scale-95 lg:mt-0"
>

  <div className="relative overflow-hidden rounded-[36px] border border-blue-500/20 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">

    <div className="absolute right-[-40px] top-[-40px] h-44 w-44 rounded-full bg-blue-500/20 blur-3xl" />

    <div className="mb-8 flex items-center justify-between">

      <div>
        <p className="text-sm text-gray-400">
          Performance Overview
        </p>

        <h3 className="mt-2 text-3xl font-black">
          Marketing Dashboard
        </h3>
      </div>

      <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
        LIVE
      </div>
    </div>

    <div className="grid gap-4">

      <div className="grid grid-cols-2 gap-4">

        <DashboardCard
          icon={<TrendingUp className="h-5 w-5 text-blue-400" />}
          title="운영 광고비"
          value="104M+"
        />

        <DashboardCard
          icon={<BarChart3 className="h-5 w-5 text-cyan-300" />}
          title="프로젝트"
          value="95+"
        />

        <DashboardCard
          icon={<MousePointerClick className="h-5 w-5 text-indigo-300" />}
          title="광고 효율"
          value="+28%"
        />

        <DashboardCard
          icon={<Search className="h-5 w-5 text-emerald-300" />}
          title="SEO 최적화"
          value="무상지원"
        />
      </div>

      <div className="rounded-[28px] border border-white/10 bg-[#111827]/70 p-5">

        <div className="mb-5 flex items-center justify-between">

          <p className="text-sm text-gray-400">
            운영 매체
          </p>

          <span className="text-sm text-cyan-300">
            Multi Channel
          </span>
        </div>

        <div className="flex flex-wrap gap-2">

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
            NAVER
          </span>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
            META
          </span>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
            GOOGLE
          </span>

          <span className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-gray-300">
            KAKAO
          </span>
        </div>
      </div>

      <div className="rounded-[28px] border border-white/10 bg-[#111827]/70 p-5">

        <div className="mb-4 flex items-center justify-between">

          <p className="text-sm text-gray-400">
            Campaign Growth
          </p>

          <span className="text-sm text-emerald-400">
            +32.8%
          </span>
        </div>

        <div className="flex h-32 items-end gap-3">

          <div className="w-full rounded-t-2xl bg-cyan-500/20" style={{ height: "30%" }} />
          <div className="w-full rounded-t-2xl bg-cyan-500/30" style={{ height: "42%" }} />
          <div className="w-full rounded-t-2xl bg-cyan-500/40" style={{ height: "56%" }} />
          <div className="w-full rounded-t-2xl bg-cyan-500/60" style={{ height: "74%" }} />
          <div className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-400 to-blue-500" style={{ height: "100%" }} />
        </div>
      </div>
    </div>
  </div>
</motion.div>
</motion.section>

      {/* ABOUT */}
      <motion.section
        id="about"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-8 py-32 lg:px-20"
      >

        <div className="mb-20">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-400">
            ABOUT
          </p>

          <h2 className="text-3xl font-black leading-tight md:text-6xl">
            단순 광고 집행이 아닌
            <br />
            브랜드 성장 전략을 설계합니다.
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">

          {/* LEFT */}
          <div className="rounded-[36px] border border-white/10 bg-white/5 p-10 backdrop-blur-xl">

            <p className="text-lg leading-relaxed text-gray-300">
              네이버 공식 광고대행사 소속 퍼포먼스 마케터로,
              <br />
              다양한 업종의 광고 전략 수립 및 운영 경험을 바탕으로
              <br />
              브랜드 성장 방향까지 고려한 실전 중심 마케팅을 지향합니다.
            </p>

            <div className="mt-10 space-y-8">

              <div className="border-b border-white/10 pb-6">

                <p className="mb-2 text-sm text-blue-400">
                  주요 매체
                </p>

                <h3 className="text-xl font-bold">
                  Naver · META · Google
                </h3>
              </div>

              <div className="border-b border-white/10 pb-6">

                <p className="mb-2 text-sm text-blue-400">
                  전문 분야
                </p>

                <h3 className="text-xl font-bold">
                  퍼포먼스 광고
                </h3>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="rounded-[36px] border border-blue-500/20 bg-gradient-to-br from-blue-500/10 to-cyan-500/5 p-10">

            <p className="text-lg text-gray-300">
              클라이언트
            </p>

            <h3 className="mt-4 text-7xl font-black text-blue-400">
            <CountUpNumber to={150} suffix="+" />
            </h3>

            <p className="mt-6 text-gray-400">
              다양한 업종의 광고 운영 및 최적화 경험
            </p>

            <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">

              <IconCard icon={<Plane className="h-8 w-8" />} label="여행사" />
              <IconCard icon={<Car className="h-8 w-8" />} label="렌트카" />
              <IconCard icon={<GraduationCap className="h-8 w-8" />} label="교육" />
              <IconCard icon={<Lightbulb className="h-8 w-8" />} label="창업" />

              <IconCard
                icon={<Pill className="h-8 w-8" />}
                label={
                  <>
                    건강
                    <br />
                    기능식품
                  </>
                }
              />

              <IconCard
                icon={<Dumbbell className="h-8 w-8" />}
                label={
                  <>
                    스포츠
                    <br />
                    용품
                  </>
                }
              />

              <IconCard
                icon={<UtensilsCrossed className="h-8 w-8" />}
                label={
                  <>
                    키친
                    <br />
                    웨어
                  </>
                }
              />

              <IconCard
                icon={<Music2 className="h-8 w-8" />}
                label={
                  <>
                    음향
                    <br />
                    기기
                  </>
                }
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* INSIGHT */}
            {/* SEO SECTION */}
      <motion.section
        id="seo"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-8 py-32 lg:px-20"
      >

        <div className="overflow-hidden rounded-[40px] border border-cyan-400/10 bg-gradient-to-br from-cyan-500/10 via-blue-500/5 to-white/5 p-8 backdrop-blur-xl md:p-12">

          <div className="grid gap-14 lg:grid-cols-2 lg:items-center">

            <div>

              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
                SEO STRATEGY
              </p>

              <h2 className="text-4xl font-black leading-tight md:text-6xl">
                AI 검색 시대,
                <br />
                광고만으로는
                <br />
                부족합니다.
              </h2>

              <p className="mt-8 max-w-xl text-lg leading-relaxed text-gray-400">
                검색광고 중심의 경쟁을 넘어,
                네이버 · 구글 · AI 검색 환경에서 브랜드가 발견될 수 있도록
                콘텐츠 구조와 검색 노출 흐름까지 함께 점검합니다.
              </p>

              <div className="mt-10 flex flex-wrap gap-3">

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                  Naver SEO
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                  Google SEO
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                  AI 검색 최적화
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                  콘텐츠 구조 설계
                </span>
              </div>
            </div>

            <div className="rounded-[36px] border border-white/10 bg-[#050816]/60 p-6 shadow-[0_0_60px_rgba(34,211,238,0.12)]">

              <div className="mb-6 flex items-center justify-between">

                <div>
                  <p className="text-sm text-gray-400">
                    Search Visibility
                  </p>

                  <h3 className="mt-2 text-2xl font-black">
                    SEO Optimization Flow
                  </h3>
                </div>

                <div className="rounded-xl border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-sm text-cyan-300">
                  AI
                </div>
              </div>

              <div className="space-y-4">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                  <div className="mb-3 flex items-center justify-between">
                    <p className="font-bold">
                      01. 검색 노출 구조 진단
                    </p>

                    <span className="text-sm text-cyan-300">
                      Audit
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-400">
                    광고 유입 전, 브랜드가 검색 결과에서 어떻게 발견되는지 점검합니다.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                  <div className="mb-3 flex items-center justify-between">
                    <p className="font-bold">
                      02. 콘텐츠 키워드 재설계
                    </p>

                    <span className="text-sm text-cyan-300">
                      Keyword
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-400">
                    광고 키워드와 자연검색 키워드를 함께 고려해 콘텐츠 방향을 설계합니다.
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-5">

                  <div className="mb-3 flex items-center justify-between">
                    <p className="font-bold">
                      03. AI 검색 대응 구조화
                    </p>

                    <span className="text-sm text-cyan-300">
                      AI Search
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-gray-400">
                    AI 검색 결과에 브랜드 정보가 명확히 인식될 수 있도록 구조를 정리합니다.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.section>
      <motion.section
        id="insight"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-8 py-32 lg:px-20"
      >

        <div className="mb-20">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
            INSIGHT
          </p>

          <h2 className="text-4xl font-black leading-tight md:text-6xl">
            실전 광고 운영 기반의
            <br />
            마케팅 인사이트
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          <InsightCard
            title={
              <>
                AI 검색 시대
                <br />
                SEO 전략
              </>
            }
            category="SEO"
            description={
              <>
                검색광고 중심에서, AI 기반의 경쟁으로
                <br />
                변화하는 흐름 속 SEO 최적화의 중요성
              </>
            }
          />

          <InsightCard
            title={
              <>
                수익성 극대화
                <br />
                브랜드 경쟁력 상승
              </>
            }
            category="BRANDING"
            description={
              <>
                단기적인 수익을 위한 광고 운영을 넘어
                <br />
                브랜드 경쟁력까지 상승시키는 전략
              </>
            }
          />

          <InsightCard
            title={
              <>
                ROAS 중심
                <br />
                광고 최적화
              </>
            }
            category="PERFORMANCE"
            description={
              <>
                데이터 기반 소재 테스트와 타겟 최적화를
                <br />
                통한 광고 효율 개선 전략
              </>
            }
          />
        </div>
      </motion.section>

            {/* PORTFOLIO */}
      <motion.section
        id="portfolio"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-8 py-32 lg:px-20"
      >

        <div className="mb-20">

          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
            PORTFOLIO
          </p>

          <h2 className="text-4xl font-black leading-tight md:text-6xl">
            실제 광고 운영 사례와
            <br />
            퍼포먼스 개선 경험
          </h2>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
            다양한 업종의 광고 운영 경험을 바탕으로,
            유입부터 전환까지 이어지는 실전 중심 전략을 설계합니다.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* CARD 1 */}
          <button
            onClick={() => setSelectedPortfolio("furniture")}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:shadow-[0_0_50px_rgba(34,211,238,0.15)]"
          >

            <div className="relative h-44 overflow-hidden md:h-56 bg-gradient-to-br from-cyan-500/20 to-blue-500/10">

              <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-cyan-400/20 blur-3xl transition duration-500 group-hover:bg-cyan-400/30" />

              <div className="absolute bottom-6 left-6 right-6">

                <p className="text-sm text-cyan-300">
                  Commerce Case
                </p>

                <h3 className="mt-2 text-2xl font-black md:text-3xl">
                  가구 업종
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8">

              <div className="mb-5 flex flex-wrap gap-2">

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                  Naver
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                  META
                </span>

                <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                  Shopping
                </span>
              </div>

              <p className="leading-relaxed text-gray-400">
                스마트스토어 및 브랜드 검색 중심으로
                구매 가능성이 높은 유입을 집중 최적화한 사례입니다.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">

                  <p className="text-xs text-gray-500">
                    핵심 목표
                  </p>

                  <h4 className="mt-2 font-bold text-white">
                    ROAS 개선
                  </h4>
                </div>

                <div className="rounded-2xl border border-cyan-400/10 bg-cyan-500/10 p-4">

                  <p className="text-xs text-cyan-300">
                    개선 포인트
                  </p>

                  <h4 className="mt-2 font-bold text-cyan-300">
                    ROAS +182%
                  </h4>
                </div>
              </div>

              <div className="mt-8 flex items-center font-medium text-cyan-300">
                자세히 보기

                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </div>
          </button>

          {/* CARD 2 */}
          <button
            onClick={() => setSelectedPortfolio("travel")}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-[0_0_50px_rgba(59,130,246,0.15)]"
          >

            <div className="relative h-44 overflow-hidden md:h-56 bg-gradient-to-br from-blue-500/20 to-indigo-500/10">

              <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-blue-400/20 blur-3xl transition duration-500 group-hover:bg-blue-400/30" />

              <div className="absolute bottom-6 left-6 right-6">

                <p className="text-sm text-blue-300">
                  Lead Generation Case
                </p>

                <h3 className="mt-2 text-2xl font-black md:text-3xl">
                  여행 업종
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8">

              <div className="mb-5 flex flex-wrap gap-2">

                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">
                  Naver
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">
                  Google
                </span>

                <span className="rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1 text-xs text-blue-300">
                  META
                </span>
              </div>

              <p className="leading-relaxed text-gray-400">
                시즌성 여행 수요와 문의 전환 흐름을 반영해
                상담 유입을 확대하는 방향으로 운영한 사례입니다.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">

                  <p className="text-xs text-gray-500">
                    핵심 목표
                  </p>

                  <h4 className="mt-2 font-bold text-white">
                    문의 증가
                  </h4>
                </div>

                <div className="rounded-2xl border border-blue-400/10 bg-blue-500/10 p-4">

                  <p className="text-xs text-blue-300">
                    개선 포인트
                  </p>

                  <h4 className="mt-2 font-bold text-blue-300">
                    전환율 개선
                  </h4>
                </div>
              </div>

              <div className="mt-8 flex items-center font-medium text-blue-300">
                자세히 보기

                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </div>
          </button>

          {/* CARD 3 */}
          <button
            onClick={() => setSelectedPortfolio("medical")}
            className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-indigo-400/40 hover:shadow-[0_0_50px_rgba(129,140,248,0.15)]"
          >

            <div className="relative h-44 overflow-hidden md:h-56 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10">

              <div className="absolute right-[-40px] top-[-40px] h-40 w-40 rounded-full bg-indigo-400/20 blur-3xl transition duration-500 group-hover:bg-indigo-400/30" />

              <div className="absolute bottom-6 left-6 right-6">

                <p className="text-sm text-indigo-300">
                  Local Search Case
                </p>

                <h3 className="mt-2 text-2xl font-black md:text-3xl">
                  병원 업종
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8">

              <div className="mb-5 flex flex-wrap gap-2">

                <span className="rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs text-indigo-300">
                  Naver SA
                </span>

                <span className="rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs text-indigo-300">
                  GFA
                </span>

                <span className="rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs text-indigo-300">
                  Local
                </span>
              </div>

              <p className="leading-relaxed text-gray-400">
                진료 과목별 검색 의도를 분리하고
                전환 가능성이 높은 유입을 중심으로 최적화한 사례입니다.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-4">

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">

                  <p className="text-xs text-gray-500">
                    핵심 목표
                  </p>

                  <h4 className="mt-2 font-bold text-white">
                    상담 문의 확대
                  </h4>
                </div>

                <div className="rounded-2xl border border-indigo-400/10 bg-indigo-500/10 p-4">

                  <p className="text-xs text-indigo-300">
                    개선 포인트
                  </p>

                  <h4 className="mt-2 font-bold text-indigo-300">
                    CPA 개선
                  </h4>
                </div>
              </div>

              <div className="mt-8 flex items-center font-medium text-indigo-300">
                자세히 보기

                <ArrowRight className="ml-2 h-4 w-4 transition group-hover:translate-x-1" />
              </div>
            </div>
          </button>
        </div>
      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative z-10 mx-auto max-w-7xl px-8 py-32 lg:px-20"
      >

        <div className="overflow-hidden rounded-[28px] border border-white/10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-6 backdrop-blur-xl md:rounded-[40px] md:p-12">

          <div className="grid gap-16 lg:grid-cols-2">

            {/* LEFT */}
            <div>

              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
                CONTACT
              </p>

              <h2 className="text-4xl font-black leading-tight md:text-6xl">
                귀사의 성장
                <br />
                함께 하겠습니다.
              </h2>

              <div className="mt-8 space-y-4 text-base leading-relaxed text-gray-300 md:mt-10 md:space-y-5 md:text-lg">

                <div>
                  🎯 브랜드 상황에 맞는 전략
                </div>

                <div>
                  📊 타사와의 경쟁력에 대한 분석
                </div>

                <div>
                  🚀 앞으로의 스토어 운영 방향까지
                </div>

                <div className="pt-4 text-gray-400">
                  함께 고민하고, 개선해드리겠습니다.
                </div>
              </div>

              {/* GRAPH */}
              <div className="mt-12 overflow-hidden rounded-[28px] border border-cyan-400/10 bg-white/5 p-6">

                <div className="mb-4 flex items-center justify-between">

                  <p className="text-sm text-gray-400">
                    Growth Strategy
                  </p>

                  <span className="text-sm text-cyan-300">
                    + Performance
                  </span>
                </div>

                <div className="flex h-28 items-end gap-3">

                  <div
                    className="w-full rounded-t-2xl bg-cyan-500/20"
                    style={{ height: "24%" }}
                  />

                  <div
                    className="w-full rounded-t-2xl bg-cyan-500/30"
                    style={{ height: "38%" }}
                  />

                  <div
                    className="w-full rounded-t-2xl bg-cyan-500/40"
                    style={{ height: "52%" }}
                  />

                  <div
                    className="w-full rounded-t-2xl bg-cyan-500/50"
                    style={{ height: "68%" }}
                  />

                  <div
                    className="w-full rounded-t-2xl bg-cyan-500/60"
                    style={{ height: "82%" }}
                  />

                  <div
                    className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-400 to-blue-500"
                    style={{ height: "100%" }}
                  />
                </div>
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid gap-5">

              <ContactCard
                title="간편 문의"
                value="광고 진단서 신청"
                button="시트 불러오기"
                href="https://docs.google.com/forms/d/1U1tDkygb-nKmPrwrAK3Ocx4aoXzvoh4vAfP6tq62-pg/edit"
              />

              <ContactCard
                title="이메일 문의"
                value="dongh113@toup.net"
                button="메일 보내기"
                href="mailto:dongh113@toup.net"
              />

              <ContactCard
                title="카카오톡 문의"
                value="010-5097-3916"
                button="카카오톡 연결"
                href="https://open.kakao.com/o/sjLy3dHh"
              />

              <ContactCard
                title="Instagram"
                value="@arab._.saram"
                button="SNS 방문하기"
                href="https://instagram.com/arab._.saram"
              />
            </div>
          </div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="relative z-10 border-t border-white/10 px-8 py-10 lg:px-20">

        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">

          <div>

            <h3 className="text-2xl font-black">
              MIRAE I&C
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Premium Performance Marketer Portfolio
            </p>
          </div>

          <div className="text-sm text-gray-500">
            © 2026 TAEKIN Portfolio. All Rights Reserved.
          </div>
        </div>
      </footer>

      {/* MODAL */}
      {selectedPortfolio && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm md:p-6">

          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-[28px] border border-white/10 bg-[#0B1120] p-6 shadow-[0_0_80px_rgba(34,211,238,0.15)] md:rounded-[40px] md:p-10"
          >

            <button
              onClick={() => setSelectedPortfolio(null)}
              className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-xl text-gray-400 transition hover:bg-white/10 hover:text-white"
            >
              ✕
            </button>

            <div className="mb-6 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              {portfolioDetails[selectedPortfolio].label}
            </div>

            <h2 className="pr-10 text-3xl font-black leading-tight md:text-5xl">
              {portfolioDetails[selectedPortfolio].title}
            </h2>

            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-gray-400">
              {portfolioDetails[selectedPortfolio].summary}
            </p>

            {/* VISUAL */}
            <div className="mt-10 overflow-hidden rounded-[32px] border border-white/10 bg-gradient-to-br from-cyan-500/20 to-blue-500/10 p-8">

              <div className="flex min-h-48 items-end rounded-[24px] border border-white/10 bg-black/20 p-5 md:h-48 md:p-6">

                <div>
                  <p className="text-sm text-cyan-300">
                    Campaign Visual
                  </p>

                  <h3 className="mt-3 text-3xl font-black">
                    {selectedPortfolio === "furniture" && "가구 커머스 광고 운영"}
                    {selectedPortfolio === "travel" && "여행 문의 전환 캠페인"}
                    {selectedPortfolio === "medical" && "병원 검색광고 최적화"}
                  </h3>

                  <p className="mt-3 max-w-xl text-gray-400">
                    {selectedPortfolio === "furniture" &&
                      "검색광고와 쇼핑 유입을 함께 관리한 커머스 최적화 사례"}
                    {selectedPortfolio === "travel" &&
                      "시즌 수요와 상담 전환 흐름을 반영한 문의형 광고 사례"}
                    {selectedPortfolio === "medical" &&
                      "진료 과목별 검색 의도를 분리한 문의 확대 사례"}
                  </p>
                </div>
              </div>
            </div>

            {/* KPI */}
            <div className="mt-10 grid gap-6 md:grid-cols-3">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-gray-400">
                  광고 채널
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  {portfolioDetails[selectedPortfolio].channel}
                </h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-gray-400">
                  핵심 목표
                </p>

                <h3 className="mt-3 text-xl font-bold">
                  {portfolioDetails[selectedPortfolio].goal}
                </h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-gray-400">
                  개선 포인트
                </p>

                <h3 className="mt-3 text-xl font-bold text-cyan-300">
                  {portfolioDetails[selectedPortfolio].result}
                </h3>
              </div>
            </div>

            {/* STRATEGY */}
            <div className="mt-10 rounded-[32px] border border-cyan-400/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-8">

              <h3 className="text-2xl font-bold">
                운영 전략
              </h3>

              <div className="mt-6 grid gap-4">

                {portfolioDetails[selectedPortfolio].strategies.map((strategy) => (
                  <div
                    key={strategy}
                    className="rounded-2xl border border-white/10 bg-white/5 p-5 text-gray-300"
                  >
                    {strategy}
                  </div>
                ))}
              </div>
            </div>

            {/* BEFORE AFTER */}
            <div className="mt-8 grid gap-6 md:grid-cols-2">

              <div className="rounded-[28px] border border-red-400/10 bg-red-500/5 p-6">

                <p className="text-sm text-red-300">
                  Before
                </p>

                <h3 className="mt-4 text-2xl font-bold">
                  {selectedPortfolio === "furniture" && "광고비 대비 구매 전환 효율 저하"}
                  {selectedPortfolio === "travel" && "유입은 있으나 상담 전환 부족"}
                  {selectedPortfolio === "medical" && "검색어 범위가 넓어 불필요한 클릭 발생"}
                </h3>
              </div>

              <div className="rounded-[28px] border border-cyan-400/10 bg-cyan-500/10 p-6">

                <p className="text-sm text-cyan-300">
                  After
                </p>

                <h3 className="mt-4 text-2xl font-bold">
                  {selectedPortfolio === "furniture" && "고효율 키워드 중심으로 ROAS 개선"}
                  {selectedPortfolio === "travel" && "문의 유도형 소재와 랜딩 개선으로 전환율 상승"}
                  {selectedPortfolio === "medical" && "전환 가능성이 높은 검색어 중심으로 효율 개선"}
                </h3>
              </div>
            </div>

            {/* PERFORMANCE GRAPH */}
            <div className="mt-8 rounded-[32px] border border-white/10 bg-white/5 p-8">

              <div className="mb-6 flex items-center justify-between">

                <div>
                  <p className="text-sm text-cyan-300">
                    Performance Graph
                  </p>

                  <h3 className="mt-2 text-2xl font-bold">
                    최적화 이후 성과 흐름
                  </h3>
                </div>

                <span className="text-sm text-gray-400">
                  5 Months
                </span>
              </div>

              <div className="flex h-40 items-end gap-4">

                <div className="w-full rounded-t-2xl bg-cyan-500/20" style={{ height: "30%" }} />
                <div className="w-full rounded-t-2xl bg-cyan-500/30" style={{ height: "45%" }} />
                <div className="w-full rounded-t-2xl bg-cyan-500/40" style={{ height: "58%" }} />
                <div className="w-full rounded-t-2xl bg-cyan-500/60" style={{ height: "76%" }} />
                <div className="w-full rounded-t-2xl bg-gradient-to-t from-cyan-400 to-blue-500" style={{ height: "100%" }} />
              </div>
            </div>

            <div className="mt-8 flex justify-end">

              <a
                href="#contact"
                onClick={() => setSelectedPortfolio(null)}
                className="group inline-flex items-center rounded-2xl bg-cyan-500 px-7 py-4 font-semibold text-black transition hover:scale-105"
              >
                이 사례처럼 상담받기

                <ArrowRight className="ml-2 h-5 w-5 transition group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>
        </div>
      )}
    </main>
  );
}

/* COMPONENTS */

function DashboardCard({
  icon,
  title,
  value,
}: {
  icon: React.ReactNode;
  title: string;
  value: string;
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#111827]/70 p-5">

      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5">
        {icon}
      </div>

      <p className="text-sm text-gray-400">
        {title}
      </p>

      <h4 className="mt-2 text-3xl font-bold">
        {value}
      </h4>
    </div>
  );
}

function IconCard({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-3xl border border-white/10 bg-white/5 p-6 text-center">

      <div className="text-blue-400">
        {icon}
      </div>

      <p className="mt-4 text-base font-medium leading-snug text-gray-300">
        {label}
      </p>
    </div>
  );
}

function InsightCard({
  title,
  category,
  description,
}: {
  title: React.ReactNode;
  category: string;
  description: React.ReactNode;
}) {
  return (
    <div className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40">

      <div className="absolute left-[-40px] top-[-40px] h-40 w-40 rounded-full bg-cyan-400/10 blur-3xl opacity-0 transition duration-500 group-hover:opacity-100" />

      <div className="relative z-10">

        <div className="mb-6 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
          {category}
        </div>

        <h3 className="text-3xl font-black leading-tight">
          {title}
        </h3>

        <p className="mt-6 leading-relaxed text-gray-400">
          {description}
        </p>

        <div className="mt-10 flex items-center text-sm font-medium text-cyan-300">
          자세히 보기

          <ArrowRight className="ml-2 h-4 w-4" />
        </div>
      </div>
    </div>
  );
}

function ContactCard({
  title,
  value,
  button,
  href,
}: {
  title: string;
  value: string;
  button: string;
  href: string;
}) {
  return (
    <div className="group rounded-[28px] border border-white/10 bg-white/5 p-6 transition duration-300 hover:border-cyan-400/30 hover:bg-white/10">

      <p className="text-sm text-cyan-300">
        {title}
      </p>

      <h3 className="mt-3 break-words text-xl font-bold md:text-2xl">
        {value}
      </h3>

      <a
        href={href}
        target="_blank"
        className="mt-6 inline-flex items-center text-sm font-medium text-cyan-300 transition group-hover:translate-x-1"
      >
        {button}

        <ArrowRight className="ml-2 h-4 w-4" />
      </a>
    </div>
  );
}
function CountUpNumber({
  to,
  suffix = "",
}: {
  to: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);

  const isInView = useInView(ref, {
    once: true,
    margin: "-80px",
  });

  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, to, {
      duration: 2.5,
      ease: "easeOut",
      onUpdate: (latest) => {
        setValue(Math.floor(latest));
      },
    });

    return () => controls.stop();
  }, [isInView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}