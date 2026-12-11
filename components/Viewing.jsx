// Book a private viewing form.
export default function Viewing() {
  return (
    <>
<section className="viewing" id="viewing">
    <div className="wrap">
      <div className="grid2">
        <div className="reveal pre">
          <span className="mono" style={{color:'var(--paraiba)'}}>By appointment</span>
          <h2>Book a private <em>viewing</em></h2>
          <p>See the set by lamplight in our Mumbai atelier, or by video with a gemologist. We hold the pieces for 48 hours after your visit.</p>
        </div>
        <form id="vform" className="reveal pre" noValidate>
          <div className="fld"><label className="mono" htmlFor="vname">Your name</label><input id="vname" required autoComplete="name" /></div>
          <div className="fld"><label className="mono" htmlFor="vmail">Email</label><input id="vmail" type="email" required autoComplete="email" /></div>
          <div className="fld"><label className="mono" htmlFor="vwhere">Where</label><select id="vwhere"><option>Mumbai atelier</option><option>Video call</option><option>At home (Mumbai)</option></select></div>
          <div className="fld"><label className="mono" htmlFor="vwhen">Preferred date</label><input id="vwhen" type="date" /></div>
          <div className="fld full"><label className="mono" htmlFor="vpiece">Pieces you'd like to see</label><select id="vpiece"><option>The full set</option><option>Undertow Drops</option><option>Low Tide Pendant</option><option>Night Swim Ring</option></select></div>
          <button className="add" type="submit">REQUEST VIEWING</button>
          <p className="ok" id="vok" hidden={true}></p>
        </form>
      </div>
    </div>
  </section>
    </>
  );
}
