// Newsletter, link columns, promises, glowing wordmark with water reflection.
export default function Footer() {
  return (
    <>
<footer className="site-foot" id="footer">
  <div className="wrap">
    <div className="letter">
      <div><span className="mono kick">Letters from the deep end</span><h3>New stones, <em>first</em>.</h3></div>
      <form id="nform" noValidate><label className="mono" htmlFor="nmail" style={{position:'absolute',left:'-9999px'}}>Email</label><input id="nmail" type="email" placeholder="Your email" autoComplete="email" /><button type="submit">SUBSCRIBE →</button></form>
      <p className="fine" id="nok">Four letters a year. Rare stones go to subscribers before the site.</p>
    </div>
    <div className="fcols">
      <div className="addr">
        <a className="brand" href="#top" style={{fontSize:'26px'}}>AZUR<i>I</i>NE</a>
        <p style={{marginTop:'18px'}}>14 Rampart Row, Kala Ghoda<br />Mumbai 400001</p>
        <p>+91 22 0000 0000<br />atelier@azurine.example</p>
        <span className="open"><i></i>Atelier open · Tue–Sat 11–7</span>
      </div>
      <div><h4 className="mono">Shop</h4><ul><li><a href="#set">Night Swim set</a></li><li><a href="#set">Earrings</a></li><li><a href="#set">Pendants</a></li><li><a href="#set">Rings</a></li><li><a href="#moments">Engagement</a></li></ul></div>
      <div><h4 className="mono">Atelier</h4><ul><li><a href="#story">Our story</a></li><li><a href="#craft">How we make</a></li><li><a href="#trusted">Client stories</a></li><li><a href="#viewing">Bespoke</a></li></ul></div>
      <div><h4 className="mono">Care</h4><ul><li><a href="#viewing">Book a viewing</a></li><li><a href="#viewing">Sizing</a></li><li><a href="#viewing">Cleaning &amp; repairs</a></li><li><a href="#viewing">Shipping</a></li></ul></div>
      <div><h4 className="mono">Follow</h4><ul><li><a href="#top">Instagram</a></li><li><a href="#top">Pinterest</a></li><li><a href="#top">YouTube</a></li><li><a href="#top">Journal</a></li></ul></div>
    </div>
    <div className="promise">
      <div><svg viewBox="0 0 24 24"><path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" /><path d="M9 12l2 2 4-4" /></svg><span><b>Certified stones</b>Lab report with every Paraíba</span></div>
      <div><svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="12" rx="2" /><path d="M3 11h18M8 7V5h8v2" /></svg><span><b>Insured delivery</b>Free, worldwide, signed for</span></div>
      <div><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3" /><path d="M18 3v4h-4M6 21v-4h4" /></svg><span><b>Lifetime care</b>Cleaning, re-tipping, resizing</span></div>
      <div><svg viewBox="0 0 24 24"><path d="M6 3h12l3 6-9 12L3 9l3-6z" /><path d="M3 9h18M9 3l3 18 3-18" /></svg><span><b>Conflict-free</b>Traceable mine to hand</span></div>
    </div>
  </div>
  <div className="bigmark" aria-hidden="true"><span className="w">AZUR<i>I</i>NE</span><span className="r"><span>AZURINE</span></span></div>
  <div className="wrap fbar mono">
    <span>© 2026 Azurine Fine Jewellery</span>
    <nav aria-label="Legal"><a href="#footer">Privacy</a><a href="#footer">Terms</a><a href="#footer">Returns</a></nav>
    <button className="totop" type="button" id="totop">Back to the pool <span>↑</span></button>
  </div>
</footer>
    </>
  );
}
