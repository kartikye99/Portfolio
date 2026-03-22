import { useEffect, useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Code2, Trophy, Target, TrendingUp, ExternalLink } from "lucide-react";

type LeetCodeProfile = {
  username: string;
  avatar: string;
  ranking: number;
  about: string;
};

type LeetCodeSolved = {
  solvedProblem: number;
  easySolved: number;
  mediumSolved: number;
  hardSolved: number;
};

const ExperienceSection = () => {
  const [profile, setProfile] = useState<LeetCodeProfile | null>(null);
  const [solved, setSolved] = useState<LeetCodeSolved | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, solvedRes] = await Promise.all([
          fetch("https://alfa-leetcode-api.onrender.com/kartikye_99"),
          fetch("https://alfa-leetcode-api.onrender.com/kartikye_99/solved"),
        ]);
        const profileData = await profileRes.json();
        const solvedData = await solvedRes.json();
        setProfile(profileData);
        setSolved(solvedData);
      } catch (err) {
        console.error("Failed to fetch LeetCode data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const statCards = solved
    ? [
        {
          label: "Total Solved",
          value: solved.solvedProblem,
          icon: Trophy,
          color: "text-amber-400",
          bg: "bg-amber-400/10",
        },
        {
          label: "Easy",
          value: solved.easySolved,
          icon: Target,
          color: "text-emerald-400",
          bg: "bg-emerald-400/10",
        },
        {
          label: "Medium",
          value: solved.mediumSolved,
          icon: TrendingUp,
          color: "text-yellow-400",
          bg: "bg-yellow-400/10",
        },
        {
          label: "Hard",
          value: solved.hardSolved,
          icon: Code2,
          color: "text-red-400",
          bg: "bg-red-400/10",
        },
      ]
    : [];

  const totalProblems = 3500;
  const progressPercent = solved ? Math.round((solved.solvedProblem / totalProblems) * 100) : 0;

  return (
    <section id="experience" className="section-padding">
      <div className="container">
        <ScrollReveal>
          <p className="font-display text-sm uppercase tracking-widest text-primary mb-2">
            Coding Profiles
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-12"
            style={{ lineHeight: 1.1 }}
          >
            Achievements & real-time stats
          </h2>
        </ScrollReveal>

        {/* LeetCode Card */}
        <ScrollReveal delay={100}>
          <div className="glass rounded-2xl p-6 md:p-8 max-w-3xl">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                {profile?.avatar && (
                  <img
                    src={profile.avatar}
                    alt="LeetCode avatar"
                    className="w-12 h-12 rounded-full ring-2 ring-primary/30"
                  />
                )}
                <div>
                  <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                    LeetCode
                    <span className="text-sm font-normal text-muted-foreground">
                      @kartikye_99
                    </span>
                  </h3>
                  {profile && (
                    <p className="text-xs text-muted-foreground">
                      Rank: #{profile.ranking.toLocaleString()}
                    </p>
                  )}
                </div>
              </div>
              <a
                href="https://leetcode.com/u/kartikye_99/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 transition-colors"
              >
                <ExternalLink size={18} />
              </a>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => (
                  <div
                    key={i}
                    className="h-24 rounded-xl bg-muted/50 animate-pulse"
                  />
                ))}
              </div>
            ) : (
              <>
                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {statCards.map((stat, i) => (
                    <div
                      key={stat.label}
                      className={`${stat.bg} rounded-xl p-4 text-center transition-transform duration-200 hover:scale-105`}
                      style={{ animationDelay: `${i * 80}ms` }}
                    >
                      <stat.icon className={`${stat.color} mx-auto mb-2`} size={20} />
                      <p className={`text-2xl font-bold tabular-nums ${stat.color}`}>
                        {stat.value}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Progress Bar */}
                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-2">
                    <span>Overall Progress</span>
                    <span className="tabular-nums">
                      {solved?.solvedProblem} / ~{totalProblems.toLocaleString()} problems
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-muted/60 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70 transition-all duration-700"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};

export default ExperienceSection;
