import Motion from './motion';

// scalloped badge outline: n semicircular bumps around a circle
const n = 12, R = 40, b = (R * Math.sin(Math.PI / n)).toFixed(2);
const pt = i => { const a = i / n * 2 * Math.PI; return (50 + R * Math.cos(a)).toFixed(2) + ' ' + (50 + R * Math.sin(a)).toFixed(2); };
const d = 'M' + pt(0) + Array.from({ length: n }, (_, i) => `A${b} ${b} 0 0 1 ${pt(i + 1)}`).join('') + 'Z';
const scallop = <svg viewBox="0 0 100 100" aria-hidden="true"><path d={d} /></svg>;

export default function Page() {
  return (
    <>
    <div className="loader" aria-hidden="true"><p className="script" id="loadName">Varna VK</p></div>
    <div className="progress"></div>
    <div className="ring" aria-hidden="true"></div>
    <div className="cursor" aria-hidden="true"></div>

    <nav className="nav">
      <a className="brand" href="#top">Varna VK</a>
      <a className="hide-s" href="#about">About</a>
      <a className="hide-s" href="#work">Work</a>
      <a className="hide-s" href="#services">Services</a>
      <a className="cta" href="#contact">Reach out</a>
    </nav>

    <main>
    <section className="hero" id="top">
      <div className="ghost" aria-hidden="true" data-depth="-14">VARNA</div>
      <div className="figure">
        <p className="word l script" aria-hidden="true" data-depth="26">visual</p>
        <div className="cut" data-depth="10"><img src="/assets/hero-cut.webp" alt="Varna VK smiling in sunglasses, a black tee and jeans, hand on hip" /></div>
        <p className="word r script" aria-hidden="true" data-depth="26">stories</p>
        <div className="tag t1" data-depth="44"><span className="pill">UGC creator</span></div>
        <div className="tag t2" data-depth="36"><span className="pill gold">Beauty</span></div>
        <div className="tag t3" data-depth="52"><span className="pill cream">Tech</span></div>
        <div className="tag t4" data-depth="40"><span className="pill">Travel</span></div>
      </div>
      <div className="pitch">
        <p className="script">hi, I'm Varna</p>
        <h1>I turn products and places into stories people watch.</h1>
      </div>
      <a className="scallop line" href="#contact">{scallop}<span>Let's<br />collab ↓</span></a>
    </section>

    <section className="about" id="about">
      <div className="stack">
        <svg className="doodle draw" viewBox="0 0 60 60" aria-hidden="true"><path pathLength="1" d="M8 52 22 24M30 54 38 10M50 54 58 30"/></svg>
        <figure className="pol"><div className="ph"><img loading="lazy" src="/assets/bench.jpg" alt="Varna sitting on a wooden garden bench in a cream sweatshirt" /></div><figcaption>slow mornings</figcaption></figure>
        <div className="tag"><span className="pill gold" style={{ '--r': '9deg' }}>fashion founder</span></div>
        <svg className="doodle b draw" viewBox="0 0 60 60" aria-hidden="true"><path pathLength="1" d="M8 52 22 24M30 54 38 10M50 54 58 30"/></svg>
      </div>
      <div className="copy">
        <h2>About me<svg className="scribble draw" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 12C40 2 80 18 120 8S180 6 197 12"/></svg></h2>
        <p className="lead script">a designer's eye, a storyteller's perspective</p>
        <p>I'm a content creator with a background in fashion design and entrepreneurship.</p>
        <p>Running my own label as a <mark>fashion brand founder</mark> shaped my eye for aesthetics, styling and the way visuals carry a brand's identity.</p>
        <p>From the little details of a product to the atmosphere of a beautiful destination, I turn moments into visual stories that feel both beautiful and purposeful.</p>
      </div>
    </section>

    <section className="world">
      <p className="script">a little of everything</p>
      <h2>My world, my content</h2>
      <div className="board">
        <div className="item"><figure className="pol"><div className="ph"><img loading="lazy" src="/assets/cafe.jpg" alt="Varna sitting outside a cafe, smiling" /></div><figcaption>coffee first</figcaption></figure><div className="tag"><span className="pill blush" style={{ '--r': '-10deg' }}>Lifestyle</span></div></div>
        <div className="item"><figure className="pol"><div className="ph"><img loading="lazy" src="/assets/dubai.jpg" alt="Varna walking on a sunny city plaza with towers behind" /></div><figcaption>city days</figcaption></figure><div className="tag"><span className="pill gold" style={{ '--r': '7deg' }}>Travel</span></div></div>
        <div className="item"><figure className="pol"><div className="ph"><img loading="lazy" src="/assets/selfie.jpg" alt="Close-up selfie of Varna with sunglasses pushed up" /></div><figcaption>no filter</figcaption></figure><div className="tag"><span className="pill cream" style={{ '--r': '-6deg' }}>Beauty</span></div></div>
        <div className="item"><figure className="pol"><div className="ph"><img loading="lazy" src="/assets/street2.jpg" alt="Varna on a city street in a black tee and jeans" /></div><figcaption>off duty</figcaption></figure><div className="tag"><span className="pill blush" style={{ '--r': '8deg' }}>Fashion</span></div></div>
      </div>
    </section>

    <section className="values">
      <div className="ghost" aria-hidden="true">WHY ME</div>
      <div className="side">
        <h2>Why brands<br />choose me<svg className="scribble draw" viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M3 12C40 2 80 18 120 8S180 6 197 12"/></svg></h2>
      </div>
      <ul className="checks">
        <li><span className="tick">✓</span>A designer's eye for aesthetics and styling</li>
        <li><span className="tick">✓</span>A founder's understanding of what a brand needs</li>
        <li><span className="tick">✓</span>Relatable storytelling that feels authentic</li>
        <li><span className="tick">✓</span>Comfortable on camera, from testimonials to demos</li>
        <li><span className="tick">✓</span>Content for organic social and paid ads</li>
        <li><span className="tick">✓</span>Beauty, tech and travel under one roof</li>
      </ul>
    </section>

    <section className="work" id="work">
      <div className="track">
        <div className="intro">
          <h2>My work<br /><i>in motion</i></h2>
          <p>Organic social content and paid ad creatives. <span className="mse">Hover a video to play it, click for sound.</span><span className="tch">Swipe sideways and tap a video to play it.</span></p>
          <div className="scallop gold" aria-hidden="true">{scallop}<span><span className="mse">hover</span><span className="tch">tap</span><br />to play</span></div>
        </div>
        <div className="cards">
        <figure className="card" data-cursor="Play"><div className="pol"><div className="ph"><video muted loop playsInline preload="metadata" src="https://tarsier-8l0dw4.my.canva.site/_assets/video/9ddddf27a94cd4b4c27610af2e59b1c1.mp4#t=0.1"></video></div><figcaption>Testimonial</figcaption></div></figure>
        <figure className="card" data-cursor="Play"><div className="pol"><div className="ph"><video muted loop playsInline preload="metadata" src="https://tarsier-8l0dw4.my.canva.site/_assets/video/e84751760fa23b96441fd93c046ff1b6.mp4#t=0.1"></video></div><figcaption>Cinematic aesthetic</figcaption></div></figure>
        <figure className="card" data-cursor="Play"><div className="pol"><div className="ph"><video muted loop playsInline preload="metadata" src="https://tarsier-8l0dw4.my.canva.site/_assets/video/c8776b32b3ba50f253cb146b7c37ae6a.mp4#t=0.1"></video></div><figcaption>Product videography</figcaption></div></figure>
        <figure className="card" data-cursor="Play"><div className="pol"><div className="ph"><video muted loop playsInline preload="metadata" src="https://tarsier-8l0dw4.my.canva.site/_assets/video/47c5857c67566742fdabad44d92260da.mp4#t=0.1"></video></div><figcaption>Tech UGC</figcaption></div></figure>
        <figure className="card" data-cursor="Play"><div className="pol"><div className="ph"><video muted loop playsInline preload="metadata" src="https://tarsier-8l0dw4.my.canva.site/_assets/video/3db1188b2ca14ddb9b24838632564080.mp4#t=0.1"></video></div><figcaption>Travel storytelling</figcaption></div></figure>
        </div>
        <p className="outro script">independently created samples. yours could be next!</p>
      </div>
    </section>

    <section className="services" id="services">
      <p className="script">what I can make for you</p>
      <h2>Content with purpose</h2>
      <div className="svcs">
        <div className="svc"><div className="paper" style={{ '--r': '-3deg' }}><span className="num">1</span><h3>UGC Creation</h3><p>Build trust through relatable, authentic content.</p><ul><li>Testimonials</li><li>Reviews</li><li>Routines</li><li>Wear tests</li></ul></div></div>
        <div className="svc"><div className="paper" style={{ '--r': '2.5deg' }}><span className="num">2</span><h3>Product Videography</h3><p>Elevate your product's visual appeal.</p><ul><li>Cinematic visuals</li><li>Aesthetic reels</li></ul></div></div>
        <div className="svc"><div className="paper" style={{ '--r': '-2deg' }}><span className="num">3</span><h3>Product Demos</h3><p>Show your audience why your product matters.</p><ul><li>How-to videos</li><li>Feature highlights</li><li>Texture &amp; application</li></ul></div></div>
        <div className="svc"><div className="paper" style={{ '--r': '3.5deg' }}><span className="num">4</span><h3>Travel &amp; Hospitality</h3><p>Inspire your audience to experience your destination.</p><ul><li>Property showcases</li><li>Experiential reels</li></ul></div></div>
      </div>
    </section>

    <section className="contact" id="contact">
      <p className="script">ready when you are</p>
      <h2 id="collab">Let's work together</h2>
      <div className="desk">
        <figure className="pol"><div className="ph"><img loading="lazy" src="/assets/street.jpg" alt="Varna on a city street, smiling in sunglasses" /></div><figcaption>say hi!</figcaption></figure>
        <a className="scallop" id="magnet" href="mailto:withlove.vkv@gmail.com">{scallop}<span>Reach<br />out ↗</span></a>
      </div>
      <div className="socials"><a className="pill cream" href="mailto:withlove.vkv@gmail.com">withlove.vkv@gmail.com</a></div>
      <footer><span>© Varna VK</span><span>Content creator &amp; visual storyteller</span></footer>
    </section>
    </main>
    <Motion />
    </>
  );
}
