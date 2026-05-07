"use client";

const govt = [
  { src: "/Seal_of_Maharashtra.svg", name: "GoM" },
  { src: "/wrd.jpg", name: "WRD" },
  { src: "/zp_ratnagiri.jpg", name: "ZP Ratnagiri" },
  { src: "/zp_dharashiv.jpg", name: "ZP Dharashiv" },
  { src: "/mseb.png", name: "MSEDCL" },
  { src: "/drda.jpg", name: "DRDA" },
];

const edu = [
  { src: "/North_Maharashtra_University_logo.png", name: "KBC NMU" },
  { src: "/mkcl.jpg", name: "MKCL" },
  { src: "/Msfda-Logo-Dark_1.png", name: "MSFDA" },
  { src: "/msbte.png", name: "MSBTE" },
  { src: "/gise.jpg", name: "GISE IITB" },
];

const civil = [
  { src: "/UNICEF-logo.png", name: "UNICEF" },
  { src: "/IRAP.jpg", name: "IRAP" },
  { src: "/ans.png", name: "ANS" },
  { src: "/bhs.jpg", name: "Bahujan Hitay Sangh" },
  { src: "/gipe.png", name: "GIPE Pune" },
];

// In your TSX file - update SliderRow and the card structure:

function SliderRow({ data }: { data: { src: string; name: string }[] }) {
  return (
    <div className="logo-row">
      <div className="logo-track">
        {[...data, ...data].map((item, i) => (   // ← duplicate back
          <div className="logo-card" key={i}>
            <img src={item.src} alt={item.name} />
            <span className="logo-name">{item.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
export default function PartnersSlider() {
  return (
    <section className="partners-section">

      {/* HEADER */}
      <div className="partners-header">
        <p>PARTNERS & INSTITUTIONS</p>
        <h2>Collaborators & MoU Partners</h2>
      </div>

      {/* CATEGORY 1 */}
      <div className="category">
        <h3>Government Agencies</h3>
        <SliderRow data={govt} />
      </div>

      {/* CATEGORY 2 */}
      <div className="category">
        <h3>Education & Training Bodies</h3>
        <SliderRow data={edu} />
      </div>

      {/* CATEGORY 3 */}
      <div className="category">
        <h3>Civil Society & Research Partners</h3>
        <SliderRow data={civil} />
      </div>

    </section>
  );
}