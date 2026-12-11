// Fixed top navigation. Colour states (light / solid / oncard) are toggled by lib/azurine.js.
export default function Nav() {
  return (
    <>
<header className="nav" id="nav">
  <a className="brand" href="#top">AZUR<i>I</i>NE</a>
  <nav aria-label="Main"><ul>
    <li><a href="#set">Collections</a></li>
    <li><a href="#story">Atelier</a></li>
    <li><a href="#moments">Moments</a></li>
    <li><a href="#trusted">Stories</a></li>
  </ul></nav>
  <div className="right"><button className="bagbtn" id="bagbtn" type="button">BAG (<b id="bagn">0</b>)</button></div>
</header>
    </>
  );
}
