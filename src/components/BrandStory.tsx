import cream from "@/assets/photo/atharva-cream-1600.webp";
import creamSmall from "@/assets/photo/atharva-cream-800.webp";
import oils from "@/assets/photo/atharva-oils-1600.webp";
import oilsSmall from "@/assets/photo/atharva-oils-800.webp";
import morning from "@/assets/photo/atharva-morning-1000.webp";
import morningSmall from "@/assets/photo/atharva-morning-500.webp";
import day from "@/assets/photo/atharva-day-1000.webp";
import daySmall from "@/assets/photo/atharva-day-500.webp";
import night from "@/assets/photo/atharva-night-1000.webp";
import nightSmall from "@/assets/photo/atharva-night-500.webp";

import mIntro from "@/assets/photo/maharani-intro-1600.webp";
import mIntroSmall from "@/assets/photo/maharani-intro-800.webp";
import mPaste from "@/assets/photo/maharani-paste-1600.webp";
import mPasteSmall from "@/assets/photo/maharani-paste-800.webp";
import mDye from "@/assets/photo/maharani-dye-1000.webp";
import mDyeSmall from "@/assets/photo/maharani-dye-500.webp";
import mWash from "@/assets/photo/maharani-wash-1000.webp";
import mWashSmall from "@/assets/photo/maharani-wash-500.webp";
import mFinish from "@/assets/photo/maharani-finish-1000.webp";
import mFinishSmall from "@/assets/photo/maharani-finish-500.webp";
// ブランドのページの、バナーと商品の一覧の間に置く段。文は Gemini 4 Neon が書いた(2026-12-07)
export const brandStories = {
  atharva: {
    intro: {
      src: cream,
      small: creamSmall,
      alt: "ダリアの花の前で、匙ですくったアタルバのフェイスクリーム", title: "一日の流れに沿う、毎日の習慣", body: "アーユルヴェーダには、毎日をすこやかに美しく過ごすための生活の知恵「ディナチャリア（1日の理想的な習慣）」という考え方があります。\n\n絶えず情報を受け止める「目もと」や「耳まわり」、考えごとが集中する「頭」、一日中体を支える「足裏」、そして日々外気に触れる「髪や素肌」。これらすべてを植物の恵みでやさしく整えるのが、アーユルヴェーダのセルフケアです。特別な日のケアではなく、歯を磨くように毎日の暮らしに寄り添う習慣として、すこやかな髪と肌を保つお手入れを続けられます。" },
    story: {
      src: oils,
      small: oilsSmall,
      alt: "木の台に並べたアタルバのオイル4本",
      title: "インド・アタルバ社のものづくり",
      lead: "アタルバ社が大切にしているのは、純粋で質の高い素材を丁寧に育み、日々のケアに誠実に届けることです。",
      items: [
        { title: "11代続くアーユルヴェーダの知恵", body: "アタルバ社のルーツは、インドで11代にわたり伝統的なアーユルヴェーダの知恵を受け継いできた家系にあります。" },
        { title: "農薬を使わずに育てるハーブ", body: "ものづくりに用いるハーブは、自社農園で農薬を使わずに丁寧に育てることにこだわっています。" },
        { title: "ギール種の牛のミルクから作るギー", body: "伝統的な環境で育つギール種の牛から得られるミルクにこだわっています。そのミルクから作るギーが、クリームのベースになります。" },
      ],
    },
    day: {
      title: "一日のリズムに寄り添うお手入れ",
      items: [
        { when: "朝", title: "朝のクリームケア", body: "ギーをベースにしたフェイスクリームで、一日の始まりの肌にうるおいを保ちます。", src: morning, small: morningSmall, alt: "両手で頬を包む女性" },
        { when: "昼", title: "昼の部分ケア", body: "日中に乾燥が気になる部分は、スキンクリームをなじませてすこやかに保ちます。", src: day, small: daySmall, alt: "手のひらにオイルを出す手元" },
        { when: "夜", title: "夜のオイルマッサージ", body: "一日の終わりに頭皮や全身をオイルでマッサージし、心地よいお手入れを楽しみます。", src: night, small: nightSmall, alt: "指で頭皮をほぐす女性" },
      ],
    },
    lineup: { title: "用途から探す", body: "頭・全身・肌・部分のケアから、毎日の習慣に合う製品を選べます。" },
    note: "ご紹介しているオイル・クリーム・粉末の製品は化粧品です（ツールを除きます）。使用感には個人差がありますので、お肌や頭皮に合わないときはご使用をお控えください。",
  },
  maharani: {
    intro: {
      src: mIntro,
      small: mIntroSmall,
      alt: "コスモスの咲く庭に立つ、長い黒髪の女性の横顔",
      title: "ヘナとハーブで始めるヘアケア",
      body: "マハラニは、インドのヘナとハーブから生まれたブランドです。植物の粉やオイルで染め、洗い、整えながら、髪にツヤを与えてすこやかに保つ、心地よいお手入れを提案します。",
    },
    story: {
      src: mPaste,
      small: mPasteSmall,
      alt: "お湯で溶いたヘナを器の中で混ぜる女性",
      title: "マハラニのものづくり",
      items: [
        { title: "インドの産地に通う", body: "2003年以来、契約農園で農薬を使わず育てたヘナの葉を確かめて買い付けています。" },
        { title: "石臼でゆっくり挽く", body: "ヘナの葉を石臼でゆっくりと挽いて、粉に仕上げています。" },
        { title: "染めて確かめる", body: "実際に髪の束を染めて、色の出方を確かめています。" },
      ],
    },
    day: {
      title: "髪に寄り添う3つのお手入れ",
      items: [
        { when: "染める", title: "ヘナやハーブで染める", body: "ヘナやハーブカラーの粉をお湯で溶いて髪に塗り、時間を置いて染めます。", src: mDye, small: mDyeSmall, alt: "手袋をした手でヘナを髪に塗る女性" },
        { when: "洗う", title: "ハーブの粉で洗う", body: "ハーブの粉のシャンプーで心地よく髪を洗い、すこやかに保ちます。", src: mWash, small: mWashSmall, alt: "両手の指を髪に入れる女性" },
        { when: "整える", title: "ヘアオイルで整える", body: "ヘアオイルでうるおいを保ち、ツヤを与えてまとまりやすい髪に整えます。", src: mFinish, small: mFinishSmall, alt: "木の壁の前に立つ、長い黒髪の女性" },
      ],
    },
    lineup: { title: "用途から探す", body: "染める・洗う・整えるケアから、オイルや単体ハーブ、ボディケアまで選べます。" },
    note: "ご紹介している製品はすべて化粧品です。染まり方や使用感には個人差があります。初めて使う前にパッチテストを行い、お肌に合わないときはご使用をおやめください。",
  },
};

export function BrandStory({ brand }: { brand: keyof typeof brandStories }) {
  const c = brandStories[brand];
  return (
    <>
      <section className="lp-intro shell" aria-labelledby="lp-intro-title">
        <img
          src={c.intro.src}
          srcSet={`${c.intro.small} 800w, ${c.intro.src} 1600w`}
          sizes="(max-width: 900px) 100vw, 58vw"
          alt={c.intro.alt}
          width={1600}
          height={1067}
          loading="lazy"
        />
        <div>
          <h2 id="lp-intro-title">{c.intro.title}</h2>
          <p>{c.intro.body}</p>
        </div>
      </section>
      <section className="lp-story" aria-labelledby="lp-story-title">
        <div className="lp-story-inner shell">
          <div>
            <h2 id="lp-story-title">{c.story.title}</h2>
            {"lead" in c.story && <p className="lp-story-lead">{c.story.lead}</p>}
            <dl>
              {c.story.items.map((item) => (
                <div key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.body}</dd>
                </div>
              ))}
            </dl>
          </div>
          <img
            src={c.story.src}
            srcSet={`${c.story.small} 800w, ${c.story.src} 1600w`}
            sizes="(max-width: 900px) 100vw, 46vw"
            alt={c.story.alt}
            width={1600}
            height={1067}
            loading="lazy"
          />
        </div>
      </section>
      <section className="lp-day shell" aria-labelledby="lp-day-title">
        <h2 id="lp-day-title">{c.day.title}</h2>
        <ol>
          {c.day.items.map((item) => (
            <li key={item.when}>
              <img
                src={item.src}
                srcSet={`${item.small} 500w, ${item.src} 1000w`}
                sizes="(max-width: 760px) 100vw, 30vw"
                alt={item.alt}
                width={1000}
                height={1000}
                loading="lazy"
              />
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ol>
      </section>
      <div className="lp-lineup shell">
        <h2>{c.lineup.title}</h2>
        <p>{c.lineup.body}</p>
      </div>
    </>
  );
}
