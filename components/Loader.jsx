// Full-screen loader shown while the first pass of film frames downloads.
export default function Loader() {
  return (
    <>
<div className="loader" id="loader" role="status" aria-label="Loading">
  <div>
    <div className="mark">AZUR<i>I</i>NE</div>
    <div className="bar"><b id="lb"></b></div>
    <span className="mono" id="lp">Surfacing · 0%</span>
  </div>
</div>
    </>
  );
}
