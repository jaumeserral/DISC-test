import type { Axis, Profile } from "@/lib/disc/types";

const accentBorder: Record<Axis, string> = {
  D: "border-disc-D",
  I: "border-disc-I",
  S: "border-disc-S",
  C: "border-disc-C",
};

const accentBg: Record<Axis, string> = {
  D: "bg-disc-D",
  I: "bg-disc-I",
  S: "bg-disc-S",
  C: "bg-disc-C",
};

interface Props {
  profile: Profile;
}

export default function ProfileCard({ profile }: Props) {
  return (
    <div className={`flex flex-col gap-5 rounded-2xl border-l-4 bg-white p-5 shadow-sm ${accentBorder[profile.axis]}`}>
      <div className="flex items-center gap-3">
        <span
          className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold text-white ${accentBg[profile.axis]}`}
        >
          {profile.axis}
        </span>
        <h3 className="text-xl font-semibold text-neutral-900">{profile.name}</h3>
      </div>
      <p className="leading-relaxed text-neutral-700">{profile.description}</p>
      <div>
        <h4 className="mb-2 text-sm font-semibold uppercase tracking-wide text-neutral-500">
          Consejos de desarrollo
        </h4>
        <ol className="flex flex-col gap-2">
          {profile.tips.map((tip, i) => (
            <li key={i} className="flex gap-3 text-neutral-700">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${accentBg[profile.axis]}`}
              >
                {i + 1}
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
