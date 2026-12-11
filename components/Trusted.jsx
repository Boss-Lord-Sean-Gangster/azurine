// People who trusted us: stats, quote carousel, city marquee.
export default function Trusted() {
  return (
    <>
<section className="sec trusted" id="trusted">
    <div className="wrap">
      <div className="head">
        <div><span className="mono kick">People who trusted us</span><h2 className="h-xl reveal pre">Worn on the <em>nights</em><br />that mattered.</h2></div>
        <div className="rating reveal pre">
          <div><b><span data-count="2400">0</span><i>+</i></b><span>pieces placed since 2009</span></div>
          <div><b>4.9<i>/5</i></b><span>from 612 verified clients</span></div>
          <div><b data-count="31">0</b><span>countries delivered to</span></div>
        </div>
      </div>
      <div className="quotes">
        <div>
          <div className="qstage" id="qstage">
            <figure className="q on"><blockquote>He proposed at the edge of a pool in Goa. The ring caught the underwater lights and I couldn't stop looking at it. Neither could anyone else.</blockquote><figcaption><span className="av">R</span><span><b>Riya &amp; Kabir</b><span>Night Swim Ring · Goa</span></span></figcaption></figure>
            <figure className="q"><blockquote>I bought the drops for my fortieth. Meera sat with me for two hours and showed me eight stones before I chose. That kind of care is rare.</blockquote><figcaption><span className="av">A</span><span><b>Ananya M.</b><span>Undertow Drops · Bengaluru</span></span></figcaption></figure>
            <figure className="q"><blockquote>We matched my wife's pendant to her mother's ring, twenty years apart. They cut it from the same colour. She cried, I cried.</blockquote><figcaption><span className="av">D</span><span><b>Daniel O.</b><span>Low Tide Pendant · London</span></span></figcaption></figure>
            <figure className="q"><blockquote>The video viewing felt like being in the atelier. The set arrived in Dubai insured, certified and more beautiful than on screen.</blockquote><figcaption><span className="av">S</span><span><b>Sara K.</b><span>The full set · Dubai</span></span></figcaption></figure>
          </div>
          <div className="qnav"><button type="button" id="qprev" aria-label="Previous story">←</button><button type="button" id="qnext" aria-label="Next story">→</button><div className="dots" id="qdots"><i className="on"></i><i></i><i></i><i></i></div></div>
        </div>
        <div className="qside reveal pre"><img src="/img/ear2.webp" alt="Undertow Drops worn" loading="lazy" id="qimg" /><div className="bought"><span className="mono" id="qpiece">Night Swim Ring</span><span>Verified client</span></div></div>
      </div>
    </div>
    <div className="marquee" aria-hidden="true"><div className="track">
      <span>Mumbai<em>·</em></span><span>Goa<em>·</em></span><span>London<em>·</em></span><span>Dubai<em>·</em></span><span>Singapore<em>·</em></span><span>New York<em>·</em></span><span>Bengaluru<em>·</em></span><span>Paris<em>·</em></span>
      <span>Mumbai<em>·</em></span><span>Goa<em>·</em></span><span>London<em>·</em></span><span>Dubai<em>·</em></span><span>Singapore<em>·</em></span><span>New York<em>·</em></span><span>Bengaluru<em>·</em></span><span>Paris<em>·</em></span>
    </div></div>
  </section>
    </>
  );
}
