import { VOICES, type Voice } from "@/data/voices";

function VoiceCard({ voice, clone }: { voice: Voice; clone?: boolean }) {
  return (
    <li className="voice" aria-hidden={clone}>
      <blockquote>
        <p>{voice.text}</p>
      </blockquote>
      <p className="voice__by">{voice.by}</p>
    </li>
  );
}

export default function Voices() {
  if (VOICES.length === 0) return null;

  return (
    <section className="voices section" aria-labelledby="voices-title">
      <div className="container">
        <h2 className="section-title section-title--center" id="voices-title" data-reveal>
          함께한 원장님과
          <br className="mo-only" /> 실장님의 이야기
        </h2>
      </div>
      <div className="voices__marquee">
        <ul className="voices__track">
          {VOICES.map((v) => (
            <VoiceCard key={v.text} voice={v} />
          ))}
          {/* 끊김 없이 흐르도록 한 벌 더 */}
          {VOICES.map((v) => (
            <VoiceCard key={`clone-${v.text}`} voice={v} clone />
          ))}
        </ul>
      </div>
    </section>
  );
}
