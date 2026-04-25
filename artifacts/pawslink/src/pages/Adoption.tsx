import { useState, useMemo } from "react";
import { Link } from "wouter";
import { Heart, Sparkles, ArrowRight, RotateCcw, Activity, Volume2, Wrench, Home as HomeIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { PageHeader } from "@/components/AppLayout";
import { pets, type Pet } from "@/lib/data";

type Vec = { activity: number; noise: number; maintenance: number; space: number };

function cosineSimilarity(a: Vec, b: Vec): number {
  const av = [a.activity, a.noise, a.maintenance, a.space];
  const bv = [b.activity, b.noise, b.maintenance, b.space];
  const dot = av.reduce((s, x, i) => s + x * bv[i], 0);
  const magA = Math.sqrt(av.reduce((s, x) => s + x * x, 0));
  const magB = Math.sqrt(bv.reduce((s, x) => s + x * x, 0));
  if (!magA || !magB) return 0;
  return dot / (magA * magB);
}

const sliders: { key: keyof Vec; label: string; icon: any; left: string; right: string }[] = [
  { key: "activity",    label: "Activity Level",     icon: Activity, left: "Sedentary", right: "Very Active" },
  { key: "noise",       label: "Noise Tolerance",    icon: Volume2,  left: "Quiet",     right: "Loud OK" },
  { key: "maintenance", label: "Time & Maintenance", icon: Wrench,   left: "Busy",      right: "Lots of time" },
  { key: "space",       label: "Space Available",    icon: HomeIcon, left: "Apartment", right: "Big yard" },
];

export default function Adoption() {
  const [vec, setVec] = useState<Vec>({ activity: 3, noise: 2, maintenance: 4, space: 3 });
  const [showResults, setShowResults] = useState(false);

  const matches = useMemo(() => {
    const adoptable = pets.filter((p) => p.isAdoptable);
    const scored = adoptable.map((p) => ({
      pet: p,
      score: Math.round(cosineSimilarity(vec, p.vectors) * 100),
    }));
    return scored.sort((a, b) => b.score - a.score);
  }, [vec, showResults]);

  function reset() {
    setVec({ activity: 3, noise: 2, maintenance: 4, space: 3 });
    setShowResults(false);
  }

  return (
    <>
      <PageHeader
        title="Adoption Bridge"
        subtitle="Tell us about your lifestyle. We'll match you with shelter pets."
        icon={Heart}
      />

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Profile */}
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Your Lifestyle Profile</h2>
            <Button variant="ghost" size="sm" onClick={reset} data-testid="button-reset">
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>

          <div className="space-y-5">
            {sliders.map((s) => {
              const Icon = s.icon;
              const value = vec[s.key];
              return (
                <div key={s.key}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <Icon className="h-4 w-4 text-primary" />
                      {s.label}
                    </div>
                    <Badge variant="secondary" data-testid={`value-${s.key}`}>{value}/5</Badge>
                  </div>
                  <Slider
                    min={1}
                    max={5}
                    step={1}
                    value={[value]}
                    onValueChange={(v) => setVec({ ...vec, [s.key]: v[0] })}
                    data-testid={`slider-${s.key}`}
                  />
                  <div className="mt-1.5 flex justify-between text-[10px] text-muted-foreground">
                    <span>1 · {s.left}</span>
                    <span>5 · {s.right}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <Button
            size="lg"
            className="w-full mt-6"
            onClick={() => setShowResults(true)}
            data-testid="button-find-matches"
          >
            <Sparkles className="h-4 w-4" />
            Find Matches
          </Button>
        </Card>

        {/* Results */}
        <div>
          {!showResults ? (
            <Card className="p-8 h-full flex flex-col items-center justify-center text-center min-h-[400px]">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 mb-3">
                <Heart className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold">No matches yet</h3>
              <p className="text-sm text-muted-foreground mt-1 max-w-xs">
                Adjust the sliders, then tap "Find Matches" to rank shelter pets by cosine similarity.
              </p>
            </Card>
          ) : (
            <div className="space-y-3" data-testid="results-list">
              <Card className="p-3 bg-primary/5 border-primary/30">
                <div className="flex items-center gap-2 text-sm">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="font-semibold">Algorithm complete</span>
                  <span className="text-muted-foreground text-xs">— ranked by cosine similarity</span>
                </div>
              </Card>
              {matches.map((m, i) => (
                <MatchCard key={m.pet.id} pet={m.pet} score={m.score} rank={i} />
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

function MatchCard({ pet, score, rank }: { pet: Pet; score: number; rank: number }) {
  const isTop = rank === 0;
  return (
    <Link href={`/pet/${pet.id}`} data-testid={`match-${pet.id}`} className="block">
      <Card className={`p-4 hover-elevate cursor-pointer relative ${isTop ? "border-primary border-2" : ""}`}>
        <div className="absolute -top-2.5 right-4">
          <Badge
            className={isTop ? "bg-primary text-primary-foreground" : "bg-muted-foreground text-background"}
            data-testid={`badge-score-${pet.id}`}
          >
            {score}% MATCH
          </Badge>
        </div>
        <div className="flex items-start gap-3">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-muted text-3xl">
            {pet.photo}
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-semibold">{pet.name}</div>
            <div className="text-xs text-muted-foreground">{pet.breed} · {pet.age}</div>
            <p className="mt-1.5 text-xs line-clamp-2">{pet.bio}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <MiniStat label="Energy" value={pet.vectors.activity} />
              <MiniStat label="Space" value={pet.vectors.space} />
              <MiniStat label="Noise" value={pet.vectors.noise} />
            </div>
          </div>
          <ArrowRight className="h-4 w-4 text-muted-foreground self-center shrink-0" />
        </div>
      </Card>
    </Link>
  );
}

function MiniStat({ label, value }: { label: string; value: number }) {
  return (
    <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
      {label} {value}/5
    </span>
  );
}
