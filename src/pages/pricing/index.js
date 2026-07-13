import Img from "../../components/contentImage";
import "../../styles/pricing.scss";

export default function Pricing() {
  return (
    <div className="pricing-container">
      <div className="pricing-banner">
        <Img src="/images/TheGoldenRhythm.jpeg" />
      </div>
      <div className="banner-txt">
        <h1>Choose the Plan that Suits You</h1>
        <p>
          Stream unlimited movies, TV shows, and exclusive content. No ads.
          Cancel anytime.
        </p>
      </div>
      <section className="pricing">
        <div className="container">
          <div className="pricing-cards">
            <div className="pricing-card">
              <h3>Basic</h3>
              <p className="price">$5.99/month</p>
              <ul>
                <li>Access to all content</li>
                <li>Watch on 1 device</li>
                <li>Standard definition</li>
              </ul>
              <button className="btn">Get Started</button>
            </div>

            <div className="pricing-card">
              <h3>Standard</h3>
              <p className="price">$9.99/month</p>
              <ul>
                <li>Access to all content</li>
                <li>Watch on 2 devices</li>
                <li>High definition</li>
              </ul>
              <button className="btn">Get Started</button>
            </div>

            <div className="pricing-card">
              <h3>Premium</h3>
              <p className="price">$14.99/month</p>
              <ul>
                <li>Access to all content</li>
                <li>Watch on 4 devices</li>
                <li>Ultra HD</li>
              </ul>
              <button className="btn">Get Started</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
