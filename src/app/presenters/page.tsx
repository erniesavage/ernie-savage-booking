// src/app/presenters/page.tsx — Celebrate Nilsson, for presenters and agents
// Served at celebratenilsson.com/presenters (add 'presenters' to NILSSON_ONLY_PATHS in src/middleware.ts)
import VideoTile from '../../components/VideoTile';
import SeatRequestForm from '../../components/SeatRequestForm';
import CopyEmail from '../../components/CopyEmail';

const SAMPLER_VIDEO_ID = 'EiU9cZs_jDE';
const ONE_VIDEO_ID = 'Wa-f31oyW2s';
const WITHOUT_HER_VIDEO_ID = 'gmlWeuyvknQ';
const REMEMBER_VIDEO_ID = 'ArgvBJu9GUg';
const ALL_I_THINK_VIDEO_ID = 'O5sVM04J0_k';
const OPEN_YOUR_WINDOW_VIDEO_ID = '7MeXxCMfXgk';
const PLAYLIST_URL = 'https://www.youtube.com/playlist?list=PLFIORj6DlYes';

const OG_IMAGE = 'https://celebratenilsson.com/images/CN_OG_1200x630.jpg';

const DESCRIPTION =
  'Celebrate Nilsson for presenters: a concert portrait of Harry Nilsson — his songs, sung at the piano and on guitar, woven through with the stories behind them — by Ernie Savage, who was friends with Harry in their shared hometown of Nyack, New York. A sample video with a collection of songs to preview, format and technical notes.';

export const metadata = {
  title: 'Celebrate Nilsson — For Presenters',
  description: DESCRIPTION,
  alternates: { canonical: 'https://celebratenilsson.com/presenters' },
  openGraph: {
    title: 'Celebrate Nilsson — For Presenters',
    description: DESCRIPTION,
    url: 'https://celebratenilsson.com/presenters',
    siteName: 'Celebrate Nilsson',
    type: 'website',
    images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: 'Celebrate Nilsson' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Celebrate Nilsson — For Presenters',
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

const CSS = `
  :root{
    --cn-night:#121110;
    --cn-night-2:#1c1916;
    --cn-ivory:#efe7d5;
    --cn-ivory-dim:#c4b9a3;
    --cn-gold:#f2c230;
    --cn-hairline:rgba(242,194,48,.26);
  }
  body{background:var(--cn-night);color:var(--cn-ivory);font-family:"Newsreader",Georgia,serif;font-size:19px;line-height:1.65;-webkit-font-smoothing:antialiased}
  .cn-wrap{max-width:1000px;margin:0 auto;padding:0 24px}

  .cn-hero{padding:40px 0 0;text-align:center}
  .cn-hero .cn-label{text-align:center;font-size:18px;color:var(--cn-ivory)}
  .cn-hero h1{color:#d9b45a;font-family:"Fraunces",serif;font-weight:340;font-size:clamp(30px,4.4vw,46px);line-height:1.1;margin:6px auto 10px;max-width:22ch}
  .cn-hero .cn-sub{color:var(--cn-ivory-dim);font-size:19px;margin:0 auto 28px;max-width:56ch}

  .cn-feature{position:relative;aspect-ratio:16/9;border:1px solid var(--cn-hairline);border-radius:6px;overflow:hidden;background:var(--cn-night-2)}
  .cn-feature iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .cn-feature-cap{color:var(--cn-ivory-dim);font-size:15px;margin:10px 0 0;text-align:center}
  .cn-hero-cta{text-align:center;margin:28px 0 4px}
  .cn-btn-big{font-size:clamp(17px,2.2vw,21px);padding:18px 44px;border-radius:10px}
  .cn-hero-cta-sub{color:var(--cn-ivory-dim);font-size:16px;margin:14px 0 0}
  .cn-hero-cta-sub a{color:var(--cn-ivory);text-decoration:none;border-bottom:1px solid var(--cn-gold)}

  .cn-section{padding:44px 0;border-bottom:1px solid var(--cn-hairline)}
  .cn-h2{color:#d9b45a;font-family:"Fraunces",serif;font-weight:340;font-size:clamp(28px,3.8vw,40px);line-height:1.15;text-align:center;margin:0 0 24px}
  .cn-date-center{text-align:center}
  .cn-date-center .cn-date-title{font-size:clamp(22px,3vw,30px)}
  .cn-label{font-family:"Archivo",sans-serif;font-size:13px;letter-spacing:.06em;color:var(--cn-ivory-dim);margin:0 0 14px}

  .cn-intro p{font-size:clamp(19px,2.2vw,22px);line-height:1.6;max-width:62ch;margin:0 auto 18px;text-align:center}
  .cn-intro p:last-child{margin-bottom:0}

  .cn-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
  @media (max-width:820px){.cn-grid3{grid-template-columns:1fr}}
  .cn-vid{position:relative;aspect-ratio:16/9;border:1px solid var(--cn-hairline);border-radius:6px;overflow:hidden;background:var(--cn-night-2)}
  .cn-vid iframe{position:absolute;inset:0;width:100%;height:100%;border:0}
  .cn-vid-btn{position:absolute;inset:0;width:100%;height:100%;padding:0;border:0;background:var(--cn-night-2);cursor:pointer}
  .cn-vid-btn img{width:100%;height:100%;object-fit:cover;display:block}
  .cn-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:64px;height:64px;border-radius:50%;background:rgba(18,17,16,.72);border:1px solid rgba(239,231,213,.5);color:var(--cn-ivory);display:flex;align-items:center;justify-content:center;transition:background .15s}
  .cn-vid-btn:hover .cn-play,.cn-vid-btn:focus-visible .cn-play{background:var(--cn-gold);color:var(--cn-night);border-color:var(--cn-gold)}
  .cn-vid-btn:focus-visible{outline:2px solid var(--cn-gold);outline-offset:2px}
  .cn-vid-title{font-family:"Fraunces",serif;font-weight:560;font-size:19px;margin:12px 0 2px}
  .cn-vid-sub{color:var(--cn-ivory-dim);font-size:15px;line-height:1.5;margin:0}
  .cn-more{color:var(--cn-ivory-dim);font-size:16px;margin:22px 0 0}
  .cn-more a{color:var(--cn-ivory);text-decoration:none;border-bottom:1px solid var(--cn-gold)}
  .cn-more a:hover,.cn-more a:focus-visible{color:var(--cn-gold)}

  .cn-facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px 40px}
  @media (max-width:720px){.cn-facts{grid-template-columns:1fr}}
  .cn-facts h3{font-family:"Fraunces",serif;font-weight:560;font-size:21px;margin:0 0 10px}
  .cn-facts ul{list-style:none;padding:0;margin:0}
  .cn-facts li{padding:7px 0;border-top:1px solid var(--cn-hairline);font-size:17px;line-height:1.5}
  .cn-facts li:last-child{border-bottom:1px solid var(--cn-hairline)}
  .cn-facts li span{color:var(--cn-ivory-dim)}

  .cn-date{border-top:1px solid var(--cn-hairline);border-bottom:1px solid var(--cn-hairline);padding:20px 0}
  .cn-date-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:16px 24px;align-items:center}
  .cn-date-title{font-family:"Fraunces",serif;font-weight:560;font-size:clamp(20px,2.6vw,26px);line-height:1.2}
  .cn-date-sub{color:var(--cn-ivory-dim);font-size:17px;margin-top:4px}
  @media (max-width:640px){.cn-date-row{grid-template-columns:1fr}}

  .cn-seat-lede{text-align:center;color:var(--cn-ivory);font-size:clamp(17px,1.6vw,19px);margin:26px auto 18px;max-width:54ch}
  .cn-venue{font-family:"Fraunces",serif;font-weight:560;font-size:clamp(22px,2.8vw,28px);color:var(--cn-ivory);margin-top:14px}
  .cn-venue-sub{color:var(--cn-ivory);font-size:clamp(19px,2.2vw,24px);line-height:1.4;margin-top:8px}
  .cn-cal{display:inline-block;margin-top:14px;color:var(--cn-gold);text-decoration:none;border-bottom:1px solid var(--cn-gold);font-family:"Archivo",sans-serif;font-size:18px;letter-spacing:.04em}
  .cn-cal:hover{color:var(--cn-ivory);border-color:var(--cn-ivory)}
  .cn-seat-or{text-align:center;color:var(--cn-ivory-dim);font-size:16px;margin:16px 0 0}
  .cn-form-row{display:flex;gap:12px;align-items:flex-end;flex-wrap:wrap}
  .cn-form-row .cn-field{flex:1 1 180px;margin-bottom:0}
  .cn-form-row .cn-btn{flex:0 0 auto;width:auto;margin-top:0;padding:14px 24px}
  .cn-copy{background:none;border:0;padding:0;font:inherit;color:var(--cn-ivory);border-bottom:1px solid var(--cn-gold);cursor:pointer}
  .cn-copy:hover{color:var(--cn-gold)}
  .cn-copy-note{margin-left:8px;color:var(--cn-gold);font-size:14px}
  .cn-form{max-width:640px;margin:0 auto}
  .cn-field{margin-bottom:16px}
  .cn-field label{display:block;font-family:"Archivo",sans-serif;font-size:14px;color:var(--cn-ivory-dim);margin-bottom:6px}
  .cn-field input[type=text],.cn-field input[type=email],.cn-field select,.cn-field textarea{
    width:100%;font-family:"Newsreader",Georgia,serif;font-size:18px;color:var(--cn-ivory);
    background:var(--cn-night-2);border:1px solid var(--cn-hairline);border-radius:6px;padding:11px 14px;}
  .cn-field textarea{resize:vertical}
  .cn-field input:focus-visible,.cn-field select:focus-visible,.cn-field textarea:focus-visible{outline:2px solid var(--cn-gold);outline-offset:2px}
  .cn-form .cn-btn{display:block;width:100%;margin-top:18px}
  .cn-btn:disabled{opacity:.6;cursor:default}
  .cn-msg{margin-top:14px;text-align:center;font-size:17px} .cn-msg.ok{color:var(--cn-gold)} .cn-msg.err{color:#e08a7a}

  .cn-bio{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:30px;align-items:center}
  @media (max-width:720px){.cn-bio{grid-template-columns:1fr}}
  .cn-bio img{width:100%;display:block;border-radius:6px;border:1px solid var(--cn-hairline)}
  .cn-bio p{margin:0 0 14px;max-width:58ch}
  .cn-bio p:last-child{margin-bottom:0}

  .cn-book{text-align:center}
  .cn-book h2{color:#d9b45a;font-family:"Fraunces",serif;font-weight:340;font-size:clamp(26px,3.6vw,36px);line-height:1.15;margin:0 auto 10px;max-width:26ch}
  .cn-book p{color:var(--cn-ivory-dim);max-width:52ch;margin:0 auto 24px;font-size:17px}
  .cn-book p a{color:var(--cn-ivory);text-decoration:none;border-bottom:1px solid var(--cn-gold)}
  .cn-btn{
    display:inline-block;padding:14px 28px;
    font-family:"Archivo",sans-serif;font-weight:600;font-size:16px;letter-spacing:.03em;
    color:var(--cn-night);background:var(--cn-gold);border:0;border-radius:8px;cursor:pointer;text-align:center;text-decoration:none;
  }
  .cn-btn:hover{filter:brightness(1.06)}
  .cn-btn:focus-visible{outline:2px solid var(--cn-ivory);outline-offset:3px}

  .cn-foot{padding:44px 0 20px;text-align:center}
  .cn-foot p{color:var(--cn-ivory-dim);font-size:17px;margin:0 0 6px}
  .cn-foot a{color:var(--cn-ivory);text-decoration:none;border-bottom:1px solid var(--cn-gold)}
  .cn-foot a:hover,.cn-foot a:focus-visible{color:var(--cn-gold)}
`;

export default function PresentersPage() {
  return (
    <>
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,340;0,9..144,560;1,9..144,340&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400&family=Archivo:wght@500;600&display=swap"
        rel="stylesheet"
      />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />

      <main>
        <header className="cn-hero">
          <div className="cn-wrap">
            <p className="cn-label">For presenters and agents</p>
            <h1>Celebrate Nilsson</h1>
            <p className="cn-sub">
              A concert portrait of Harry Nilsson &mdash; his songs, sung at the piano and on guitar, woven through
              with the stories behind them. A solo performance. Preview the show below.
            </p>
            <div className="cn-feature">
              <iframe
                src={`https://www.youtube.com/embed/${SAMPLER_VIDEO_ID}?rel=0`}
                title="Celebrate Nilsson — Live Show Sampler"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
            <div className="cn-hero-cta">
              <a className="cn-btn cn-btn-big" href="/booking">Book the show</a>
              <p className="cn-hero-cta-sub">Dates, terms and riders by reply. <CopyEmail /></p>
            </div>
          </div>
        </header>

        <section className="cn-section cn-intro" id="about">
          <div className="cn-wrap">
            <p>
              Ernie Savage was friends with Harry in their shared hometown of Nyack, New York. The show is built on
              firsthand accounts &mdash; encounters, stories, and Harry as Ernie knew him &mdash; and on the songs
              everyone knows without knowing who wrote them.
            </p>
            <p>
              A narrative concert for the audiences who turn out for American Songbook and singer-songwriter
              evenings. For subscription series, listening rooms, universities, donor evenings and private rooms.
            </p>
          </div>
        </section>

        <section className="cn-section" id="next">
          <div className="cn-wrap">
            <h2 className="cn-h2">APAP 2027 Live Show Performance</h2>
            <div className="cn-date cn-date-center">
              <div className="cn-date-title">Friday, January 15, 2027 &middot; doors 6:30, show 7 PM</div>
              <div className="cn-venue">Michiko Studios, Studio 3</div>
              <div className="cn-venue-sub">15 West 39th Street, 7th floor, between Fifth and Sixth &middot; two blocks from Bryant Park</div>
              <div className="cn-venue-sub">A ten-minute walk from the Hilton, straight down Sixth Avenue.</div>
              <a className="cn-cal" href="/celebrate-nilsson-jan15.ics" download>Add to calendar</a>
            </div>
            <p className="cn-seat-lede">Presenters and agents are welcome to walk in. Say your name at the door. If you&rsquo;d like a seat held, leave your name here.</p>
            <SeatRequestForm />
            <p className="cn-seat-or">Or write to <CopyEmail /></p>
          </div>
        </section>

        <section className="cn-section" id="songs">
          <div className="cn-wrap">
            <h2 className="cn-h2">Full songs</h2>
            <div className="cn-grid3">
              <VideoTile
                id={WITHOUT_HER_VIDEO_ID}
                title="Without Her"
                sub="On guitar. Harry at his most exposed."
                alt="Without Her — Harry Nilsson cover, live"
              />
              <VideoTile
                id={REMEMBER_VIDEO_ID}
                title="Remember (Christmas)"
                sub="One of Harry's most loved, and one of his most tender."
                alt="Remember (Christmas) — Harry Nilsson cover, live"
              />
              <VideoTile
                id={OPEN_YOUR_WINDOW_VIDEO_ID}
                title="Open Your Window"
                sub="The jazz version. Harry the singer, before the hits."
                alt="Open Your Window — Harry Nilsson cover, live"
              />
            </div>
            <div className="cn-grid3" style={{ marginTop: 22 }}>
              <VideoTile
                id={ONE_VIDEO_ID}
                title="One"
                sub="Harry wrote it in 1968. The room knows it in four notes."
                alt="One — Harry Nilsson cover, live"
              />
              <VideoTile
                id={ALL_I_THINK_VIDEO_ID}
                title="All I Think About Is You"
                sub="A ballad most people have never heard Harry sing."
                alt="All I Think About Is You — Harry Nilsson cover, live"
              />
              <VideoTile
                id="FhMtc1kIJ8A"
                title="Ernie's Harry stories"
                sub="An hour on Harry with Frank LoBuono on the Being Frank podcast."
                alt="Harry Nilsson: The Man and His Music — Ernie Savage on Being Frank"
              />
            </div>
            <p className="cn-more">
              All six on YouTube: <a href={PLAYLIST_URL} target="_blank" rel="noopener">open the playlist &rarr;</a>
            </p>
          </div>
        </section>

        <section className="cn-section" id="format">
          <div className="cn-wrap">
            <h2 className="cn-h2">The show, practically</h2>
            <div className="cn-facts">
              <div>
                <h3>Format</h3>
                <ul>
                  <li>Solo performance: piano, guitar and voice</li>
                  <li>75 to 90 minutes, one set or two</li>
                  <li>Rooms from 40 to 300 seats; theaters, series, universities, private evenings</li>
                  <li>Optional: paired with a guest artist for a double bill</li>
                </ul>
              </div>
              <div>
                <h3>Technical, in brief</h3>
                <ul>
                  <li>Acoustic grand preferred, or a low upright he can see over; otherwise an 88-key weighted digital</li>
                  <li>He faces the audience <span>&mdash; not negotiable</span></li>
                  <li>Carries his own headworn vocal mic; wired SM58 backup from the house</li>
                  <li>One active DI for acoustic guitar</li>
                  <li>Full technical and hospitality riders sent with every reply</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="cn-section" id="ernie">
          <div className="cn-wrap">
            <h2 className="cn-h2">Ernie Savage</h2>
            <div className="cn-bio">
              <img src="https://www.erniesavage.com/images/HP_2_Live_At_The_Piano_Maureens_.jpg" alt="Ernie Savage at the grand piano" loading="lazy" />
              <div>
                <p>
                  Composer, pianist, guitarist, singer and songwriter. Four decades on stage and in the studio;
                  television themes for NBC and PBS, including <em>Early Today</em>; a Promax Gold Award; residencies in
                  Houston and at New York&rsquo;s Friars Club.
                </p>
                <p>
                  He met Harry Nilsson at nineteen through his uncle&rsquo;s restaurant in Nyack, New York, and spent
                  time with him during Harry&rsquo;s Nyack years. This is the show that came of it.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="cn-section cn-book" id="book">
          <div className="cn-wrap">
            <h2>Bring Celebrate Nilsson to your room</h2>
            <p>
              Dates, terms and riders by reply. Fees are quoted per engagement.
              <br />
              <CopyEmail />
            </p>
            <a className="cn-btn" href="/booking">Book the show</a>
          </div>
        </section>

        <footer className="cn-foot">
          <div className="cn-wrap">
            <p><a href="/">celebratenilsson.com</a></p>
            <p>Presented by <a href="https://www.erniesavage.com/#about">Ernie Savage</a></p>
          </div>
        </footer>
      </main>
    </>
  );
}
