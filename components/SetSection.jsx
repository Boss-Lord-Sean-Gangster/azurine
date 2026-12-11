// The complete set on cream, with the bundle bar.
export default function SetSection() {
  return (
    <>
<section className="set" id="set">
    <div className="wrap">
      <header>
        <div><span className="mono kicker">The complete set</span><h2 className="reveal pre">Take the <br />whole <em>deep end</em></h2></div>
        <p className="reveal pre">Earrings, pendant and ring, cut from one parcel of Paraíba so the three stones match in colour under any light, from candle to swimming-pool blue. Delivered in a single case with a certificate for each stone.</p>
      </header>
      <div className="pieces">
        <article className="piece reveal pre"><div className="ph"><img src="/img/earring.webp" alt="Undertow Drops" loading="lazy" /><span className="mono">01 · Earrings</span></div><div className="meta"><div><h3>Undertow <em>Drops</em></h3><small>2 × 2.05 ct Paraíba</small></div><span className="pr">$12,400</span></div></article>
        <article className="piece reveal pre"><div className="ph"><img src="/img/pendant.webp" alt="Low Tide Pendant" loading="lazy" /><span className="mono">02 · Pendant</span></div><div className="meta"><div><h3>Low Tide <em>Pendant</em></h3><small>3.10 ct Paraíba</small></div><span className="pr">$9,600</span></div></article>
        <article className="piece reveal pre"><div className="ph"><img src="/img/ring.webp" alt="Night Swim Ring" loading="lazy" /><span className="mono">03 · Ring</span></div><div className="meta"><div><h3>Night Swim <em>Ring</em></h3><small>3.40 ct Paraíba</small></div><span className="pr">$16,200</span></div></article>
      </div>
      <div className="bundle reveal pre">
        <div className="thumbs"><img src="/img/earring.webp" alt="" /><img src="/img/pendant.webp" alt="" /><img src="/img/ring.webp" alt="" /></div>
        <div className="lbl">Earrings, pendant &amp; ring <s>$38,200</s></div>
        <span className="total">$35,900</span>
        <button className="add" type="button" data-name="The Night Swim set" data-count="3">ADD THE SET</button>
      </div>
    </div>
  </section>
    </>
  );
}
