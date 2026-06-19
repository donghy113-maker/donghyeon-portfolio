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
  const [selectedPortfolio, setSelectedPortfolio] = useState<string | null>(null);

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

        <div className="text-3xl font-black tracking-tight">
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
          className="rounded-2xl border border-white/10 bg-white/5 px-6 py-3 text-sm font-medium backdrop-blur transition hover:bg-white/10"
        >
          광고 문의하기
        </a>
      </header>

{/* HERO */}
<motion.section
  initial={{ opacity: 0, y: 80 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
  viewport={{ once: true }}
  className="relative z-10 mx-auto flex min-h-[calc(100vh-90px)] max-w-7xl flex-col items-center justify-center px-8 py-20 lg:flex-row lg:gap-24 lg:px-20"
>

  {/* LEFT */}
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="flex-1"
  >

    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-gray-300 backdrop-blur">
      <span className="h-2 w-2 rounded-full bg-blue-400" />
      Premium Performance Marketer
    </div>

    <h1 className="text-5xl font-black leading-tight tracking-tight md:text-7xl">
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
    className="mt-20 flex-1 lg:mt-0"
  >

    <div className="relative rounded-[36px] border border-blue-500/20 bg-white/5 p-6 shadow-2xl backdrop-blur-xl">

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

        <div className="rounded-xl border border-white/10 bg-[#111827] px-4 py-2 text-sm text-gray-300">
          2026
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">

        <DashboardCard
          icon={<TrendingUp className="h-5 w-5 text-blue-400" />}
          title="광고 효율"
          value="+28%"
        />

        <DashboardCard
          icon={<BarChart3 className="h-5 w-5 text-cyan-300" />}
          title="전환 증가"
          value="412%"
        />

        <DashboardCard
          icon={<MousePointerClick className="h-5 w-5 text-indigo-300" />}
          title="클릭 최적화"
          value="8.4%"
        />

        <DashboardCard
          icon={<Search className="h-5 w-5 text-emerald-300" />}
          title="SEO 최적화"
          value="무상지원"
        />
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

          <h2 className="text-4xl font-black leading-tight md:text-6xl">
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

            <div className="mt-12 grid grid-cols-4 gap-4">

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
        </div>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* CARD 1 */}
          <button
            onClick={() => setSelectedPortfolio("furniture")}
            className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
          >

            <div className="h-56 bg-gradient-to-br from-cyan-500/20 to-blue-500/10" />

            <div className="p-8">

              <div className="mb-4 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
                Furniture
              </div>

              <h3 className="text-3xl font-black">
                가구 업종
              </h3>

              <p className="mt-4 leading-relaxed text-gray-400">
                스마트스토어 및 브랜드 검색 중심
                광고 효율 최적화 운영
              </p>

              <div className="mt-8 flex items-center text-cyan-300">
                자세히 보기

                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </div>
          </button>

          {/* CARD 2 */}
          <button
            onClick={() => setSelectedPortfolio("travel")}
            className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
          >

            <div className="h-56 bg-gradient-to-br from-blue-500/20 to-indigo-500/10" />

            <div className="p-8">

              <div className="mb-4 inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
                Travel
              </div>

              <h3 className="text-3xl font-black">
                여행 업종
              </h3>

              <p className="mt-4 leading-relaxed text-gray-400">
                문의 전환 중심 퍼포먼스 광고
                운영 및 랜딩 개선 전략
              </p>

              <div className="mt-8 flex items-center text-blue-300">
                자세히 보기

                <ArrowRight className="ml-2 h-4 w-4" />
              </div>
            </div>
          </button>

          {/* CARD 3 */}
          <button
            onClick={() => setSelectedPortfolio("medical")}
            className="group overflow-hidden rounded-[32px] border border-white/10 bg-white/5 text-left backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40"
          >

            <div className="h-56 bg-gradient-to-br from-indigo-500/20 to-cyan-500/10" />

            <div className="p-8">

              <div className="mb-4 inline-flex rounded-full border border-indigo-400/20 bg-indigo-400/10 px-4 py-2 text-sm text-indigo-300">
                Medical
              </div>

              <h3 className="text-3xl font-black">
                병원 업종
              </h3>

              <p className="mt-4 leading-relaxed text-gray-400">
                검색광고 중심의 문의 확대 및
                광고 효율 개선 프로젝트
              </p>

              <div className="mt-8 flex items-center text-indigo-300">
                자세히 보기

                <ArrowRight className="ml-2 h-4 w-4" />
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

        <div className="overflow-hidden rounded-[40px] border border-white/10 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 p-12 backdrop-blur-xl">

          <div className="grid gap-16 lg:grid-cols-2">

            {/* LEFT */}
            <div>

              <p className="mb-4 text-sm uppercase tracking-[0.3em] text-cyan-400">
                CONTACT
              </p>

              <h2 className="text-5xl font-black leading-tight md:text-6xl">
                귀사의 성장
                <br />
                함께 하겠습니다.
              </h2>

              <div className="mt-10 space-y-5 text-lg leading-relaxed text-gray-300">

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

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6 backdrop-blur-sm">

          <div className="relative w-full max-w-3xl rounded-[40px] border border-white/10 bg-[#0B1120] p-10">

            <button
              onClick={() => setSelectedPortfolio(null)}
              className="absolute right-6 top-6 text-2xl text-gray-400 transition hover:text-white"
            >
              ✕
            </button>

            <div className="mb-6 inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              Portfolio Detail
            </div>

            <h2 className="text-5xl font-black leading-tight">

              {selectedPortfolio === "furniture" &&
                "가구 업종 퍼포먼스 전략"}

              {selectedPortfolio === "travel" &&
                "여행 업종 문의 전환 전략"}

              {selectedPortfolio === "medical" &&
                "병원 업종 광고 최적화"}
            </h2>

            <div className="mt-10 grid gap-6 md:grid-cols-3">

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

                <p className="text-sm text-gray-400">
                  광고 채널
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  Naver · META
                </h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

                <p className="text-sm text-gray-400">
                  핵심 목표
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  문의 증가
                </h3>
              </div>

              <div className="rounded-3xl border border-white/10 bg-white/5 p-6">

                <p className="text-sm text-gray-400">
                  성과 개선
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  ROAS +182%
                </h3>
              </div>
            </div>

            <div className="mt-10 rounded-[32px] border border-cyan-400/10 bg-gradient-to-br from-cyan-500/10 to-blue-500/10 p-8">

              <h3 className="text-2xl font-bold">
                운영 전략
              </h3>

              <p className="mt-6 leading-relaxed text-gray-300">
                데이터 기반 키워드 전략 및 광고 소재 테스트를 통해
                전환 효율 중심으로 캠페인을 최적화하고,
                브랜드 경쟁력을 강화하는 방향으로 운영하였습니다.
              </p>
            </div>
          </div>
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

      <h3 className="mt-3 text-2xl font-bold">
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