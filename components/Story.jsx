// Our story: founder copy, parallax photo, rotating seal and counters.
export default function Story() {
  return (
    <>
<section className="sec story" id="story">
    <div className="wrap grid">
      <div className="pic reveal pre">
        <img src="/img/seated.webp" alt="The founder's muse by the pool at night, wearing the Night Swim set" id="storyimg" loading="lazy" />
        <div className="stamp" aria-hidden="true">
          <svg viewBox="0 0 118 118"><defs><path id="circ" d="M59,59 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs><text style={{fontFamily:'var(--f-mono)'}} fontSize="8.6" letterSpacing="3.2" fill="rgba(236,232,225,.75)"><textPath href="#circ">MUMBAI · SINCE 2009 · MUMBAI · SINCE 2009 ·</textPath></text></svg>
          <b>A</b>
        </div>
      </div>
      <div>
        <span className="mono kick">Our story</span>
        <h2 className="h-xl reveal pre">We chase <em>one</em> colour.</h2>
        <p className="big reveal pre">It started with a single Paraíba seen under a pool light in 2009: a blue so electric it looked lit from inside.</p>
        <p className="body reveal pre">Our founder spent the next decade learning where that colour comes from: a few hillside mines in Paraíba, Brazil, and a handful in Mozambique. Fewer than one in ten thousand tourmalines carry the copper that makes it glow. We buy only those, cut them to keep the light, and set them in white gold so nothing competes with the stone.</p>
        <p className="body reveal pre">Every Azurine piece is drawn, cast and set in one room in Kala Ghoda, by the same six people.</p>
        <div className="sig reveal pre">Meera Azad<small>Founder &amp; head designer</small></div>
        <div className="stats reveal pre">
          <div><b data-count="17">0</b><span>years sourcing Paraíba</span></div>
          <div><b><span data-count="140">0</span><i>h</i></b><span>of handwork in every piece</span></div>
          <div><b>1<i>/</i>10k</b><span>tourmalines make the cut</span></div>
        </div>
      </div>
    </div>
  </section>
    </>
  );
}
