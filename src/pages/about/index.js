import "../../styles/about.scss";

export default function About() {
  return (
    <main className="about-page-container">
      <div className="content">
        <div className="top-section">
          <h2>About Video App</h2>
        </div>

        <section>
          <h3>Our Mission</h3>
          <div>
            To redefine how people experience entertainment by offering a
            seamless, personalized, and diverse content library accessible
            anytime, anywhere.
          </div>
        </section>
        <section>
          <h3>What Makes Us Different?</h3>
          <ul>
            <li>
              <b>Extensive Content Library:</b> Thousands of titles across
              genres, languages, and cultures.
            </li>
            <li>
              <b>High-Quality Streaming:</b> Enjoy crystal-clear video quality
              with no interruptions.
            </li>
            <li>
              <b>Multi-Device Support:</b> Stream on your smartphone, tablet,
              TV, or laptop.
            </li>
          </ul>
        </section>
        <section>
          <h3>Contact Us</h3>
          <div>Have questions or feedback? Email us at support@video.com.</div>
        </section>
      </div>
    </main>
  );
}
