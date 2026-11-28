import React from 'react';
import { Trophy, Target, Zap, Shield, Flame } from 'lucide-react';
import { SectionHeading } from '../components/ui/SectionHeading';
import { RankCoin, RankCoinData } from '../components/arena/RankCoin';
import { PercentileBellCurve } from '../components/arena/PercentileBellCurve';
import { RatingHistoryChart } from '../components/arena/RatingHistoryChart';
import { HonorsMarquee } from '../components/arena/HonorsMarquee';
import { CountUp } from '../components/ui/CountUp';
import { Reveal } from '../components/ui/Reveal';

export const ArenaSection: React.FC = () => {
  const RANK_COINS: RankCoinData[] = [
    {
      platform: 'LeetCode',
      handle: 'SilverCrow431',
      rank: 'Knight',
      tierSubtitle: 'Knight Tier Competitor',
      color: '#FFA116', // Official LeetCode Amber
      ratingValue: 1912,
      ratingDisplay: 'Knight',
      percentile: 'Top 5%',
      badgeUrl: 'https://leetcode.com/u/SilverCrow431/',
      glowColor: 'rgba(255, 161, 22, 0.28)',
      accolade: 'Top 5% Worldwide',
    },
    {
      platform: 'Codeforces',
      handle: 'SilverCrow429',
      rank: 'Expert',
      tierSubtitle: 'Division 1/2 Competitor',
      color: '#3B82F6', // Official Codeforces Expert Blue
      ratingValue: 1680,
      ratingDisplay: '1680 Peak',
      percentile: 'Top 2.8%',
      badgeUrl: 'https://codeforces.com/profile/SilverCrow429',
      glowColor: 'rgba(59, 130, 246, 0.28)',
      accolade: 'Rank 870 / 30,417',
    },
    {
      platform: 'CodeChef',
      handle: 'silvercrow430',
      rank: '4 Star ★★★★',
      tierSubtitle: 'Division 2 Competitor',
      color: '#9333EA', // Official CodeChef Purple
      ratingValue: 1820,
      ratingDisplay: '4 Star',
      percentile: 'High Division',
      badgeUrl: 'https://www.codechef.com/users/silvercrow430',
      glowColor: 'rgba(147, 51, 234, 0.28)',
      accolade: 'Consistently 4-Star Rated',
    },
    {
      platform: 'Eolymp',
      handle: 'Silvercrow_433',
      rank: 'Expert & Author',
      tierSubtitle: 'Contest Problem Setter',
      color: '#10B981', // Official Eolymp Emerald
      ratingValue: 1750,
      ratingDisplay: 'Author Tier',
      percentile: 'Problem Author',
      badgeUrl: 'https://eolymp.com/en/users/Silvercrow_433',
      glowColor: 'rgba(16, 185, 129, 0.28)',
      accolade: 'Blitz 27 Author (250+ coders)',
    },
  ];

  return (
    <section id="arena" className="py-24 px-4 md:px-8 max-w-6xl mx-auto relative z-10">
      <SectionHeading
        index="03"
        label="COMPETITIVE PROGRAMMING ARENA"
        title="High-octane algorithmic problem solving."
        subtitle="Game-HUD telemetry, global percentile distribution, real-time rating progression, and contest problem authoring."
      />

      {/* Arena Telemetry Status Strip */}
      <Reveal className="mb-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#0E1016] border border-white/10 shadow-xl font-mono text-xs">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Target size={16} />
            </div>
            <div>
              <div className="text-gray-400 text-[10px] uppercase">Global Peak</div>
              <div className="text-white font-bold text-sm">
                <CountUp end={2.8} decimals={1} prefix="Top " suffix="%" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Trophy size={16} />
            </div>
            <div>
              <div className="text-gray-400 text-[10px] uppercase">National Rank</div>
              <div className="text-white font-bold text-sm">AIR 7 CODEWARS</div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Zap size={16} />
            </div>
            <div>
              <div className="text-gray-400 text-[10px] uppercase">Problems Authored</div>
              <div className="text-white font-bold text-sm">
                <CountUp end={250} suffix="+ Coders" />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.02] border border-white/5">
            <div className="w-8 h-8 rounded-lg bg-accent-lime/10 border border-accent-lime/20 flex items-center justify-center text-accent-lime">
              <Flame size={16} />
            </div>
            <div>
              <div className="text-gray-400 text-[10px] uppercase">Peak CF Rating</div>
              <div className="text-accent-lime font-bold text-sm">
                <CountUp end={1680} suffix=" Expert" />
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* 1. FOUR RANK COINS: 3D interactive tilt cards */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-5 font-mono text-xs">
          <span className="text-gray-400 uppercase tracking-wider flex items-center gap-2 font-semibold">
            <Shield size={14} className="text-accent-lime" />
            Platform Rank Coins & Shields
          </span>
          <span className="text-gray-500 text-[11px] hidden sm:inline">
            TILT & HOVER INTERACTIVE · CLICK TO VIEW PROFILE
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {RANK_COINS.map((coin, index) => (
            <RankCoin key={coin.platform} data={coin} index={index} />
          ))}
        </div>
      </div>

      {/* 2. PERCENTILE BELL CURVE */}
      <Reveal className="mb-12">
        <PercentileBellCurve />
      </Reveal>

      {/* 3. RATING GRAPH & TELEMETRY */}
      <Reveal className="mb-12">
        <RatingHistoryChart />
      </Reveal>

      {/* 4. HONORS TICKER: Infinite Horizontal Marquee */}
      <Reveal>
        <HonorsMarquee />
      </Reveal>
    </section>
  );
};
