// The 900vh pinned stage: canvas film, hero copy, 01/02/03 index, product cards and the closing statement.
export default function FilmStage() {
  return (
    <>
<section className="stage" id="stage" aria-label="Night Swim film">
    <div className="stick">
      <canvas id="film" aria-hidden="true"></canvas>
      <div className="vignette" aria-hidden="true"></div>
      <div className="grain" aria-hidden="true"></div>

      <div className="hero" id="hero">
        <h1><span className="ln"><span><em>Cut</em> from</span></span><span className="ln"><span>the deep end.</span></span><span className="ln"><span>Worn <em>after</em> midnight.</span></span></h1>
        <div className="foot">
          <p>Pear-cut Paraíba tourmaline, the colour of a lit pool at 2 a.m., set in 18K white gold.</p>
          <a className="tag" href="#set"><span><span className="mono t1">N°03</span><br /><span className="t2">Night Swim Ring</span><br /><span className="t3">$16,200</span></span><img src="/img/ring.webp" alt="Night Swim Ring on the hand" /></a>
        </div>
        <div className="scrollcue mono" aria-hidden="true"><i></i>Dive</div>
      </div>

      <div className="index mono" id="index" role="list" aria-label="Pieces">
        <div className="fill" id="ifill"></div>
        <div className="it" role="listitem" data-i="0"><span className="nm">Undertow Drops</span><span className="no">01</span><span className="tk"></span></div>
        <div className="it" role="listitem" data-i="1"><span className="nm">Low Tide Pendant</span><span className="no">02</span><span className="tk"></span></div>
        <div className="it" role="listitem" data-i="2"><span className="nm">Night Swim Ring</span><span className="no">03</span><span className="tk"></span></div>
      </div>

      <article className="card" data-i="0" aria-label="Undertow Drops">
        <div className="row mono"><span>N°01 / 03</span><span>Night Swim</span></div>
        <span className="mono kind">Drop earrings</span>
        <h2>Undertow <em>Drops</em></h2>
        <p className="sub">18K white gold · Paraíba tourmaline · diamond cluster</p>
        <p className="desc">Two pear-cut Paraíbas hang from round-brilliant clusters on a hidden={true} articulated link, so they swing a half-beat after you turn.</p>
        <figure><img src="/img/earring.webp" alt="Undertow Drops earring worn" /><figcaption>Paraíba · Brazil</figcaption></figure>
        <dl className="specs"><div><dt>Paraíba</dt><dd>2 × 2.05 ct</dd></div><div><dt>Diamonds</dt><dd>0.42 ct, D–F</dd></div><div><dt>Drop</dt><dd>28 mm</dd></div></dl>
        <div className="buy"><button className="add" type="button" data-name="Undertow Drops">ADD TO BAG</button><span className="price">$12,400</span></div>
      </article>
      <article className="card" data-i="1" aria-label="Low Tide Pendant">
        <div className="row mono"><span>N°02 / 03</span><span>Night Swim</span></div>
        <span className="mono kind">Pendant</span>
        <h2>Low Tide <em>Pendant</em></h2>
        <p className="sub">18K white gold · Paraíba tourmaline · pavé bezel</p>
        <p className="desc">A single pear-cut stone on a fine rope chain, cut to sit exactly in the hollow of the collarbone and catch the light with every breath.</p>
        <figure><img src="/img/pendant.webp" alt="Low Tide Pendant worn" /><figcaption>Paraíba · Brazil</figcaption></figure>
        <dl className="specs"><div><dt>Paraíba</dt><dd>3.10 ct</dd></div><div><dt>Chain</dt><dd>42 + 3 cm</dd></div><div><dt>Metal</dt><dd>18K white</dd></div></dl>
        <div className="buy"><button className="add" type="button" data-name="Low Tide Pendant">ADD TO BAG</button><span className="price">$9,600</span></div>
      </article>
      <article className="card" data-i="2" aria-label="Night Swim Ring">
        <div className="row mono"><span>N°03 / 03</span><span>Night Swim</span></div>
        <span className="mono kind">Cocktail ring</span>
        <h2>Night Swim <em>Ring</em></h2>
        <p className="sub">18K white gold · Paraíba tourmaline · pavé halo</p>
        <p className="desc">A pear-cut Paraíba ringed in hand-set micro-pavé, raised on a knife-edge band that sits flush with the finger beside it.</p>
        <figure><img src="/img/ring.webp" alt="Night Swim Ring worn" /><figcaption>Paraíba · Brazil</figcaption></figure>
        <dl className="specs"><div><dt>Paraíba</dt><dd>3.40 ct</dd></div><div><dt>Halo</dt><dd>28 × 0.01 ct</dd></div><div><dt>Band</dt><dd>1.8 mm</dd></div></dl>
        <div className="buy"><button className="add" type="button" data-name="Night Swim Ring">ADD TO BAG</button><span className="price">$16,200</span></div>
      </article>

      <div className="statement" aria-hidden="true"><h2 id="stmt"><span className="ln">Three stones.</span><span className="ln"><em>One</em> night swim.</span></h2></div>
    </div>
  </section>
    </>
  );
}
