
import { useState } from "react";
import SideBar from "../components/SideBar/SideBar.jsx";
import SearchBar from "../components/SearchBar/SearchBar.jsx";

function ChoosePlan() {
  const [selectedPlan, setSelectedPlan] = useState("yearly");

  return (
    <div className="dashboard">
      <SideBar />

      <main className="dashboard__main choose-plan">
        <div className="dashboard__topbar">
          <div className="dashboard__header">
            <h1>Choose Your Plan</h1>
            <p>Unlock unlimited access to your favorite book summaries.</p>
          </div>

          <SearchBar />
        </div>

        <section className="plan-section">
          <div className="plan-section__heading">
            <h2>Invest in your personal growth</h2>
            <p>
              Choose the subscription that works best for you.
            </p>
          </div>

          <div className="plan-cards">
            <div
              className={`plan-card ${
                selectedPlan === "monthly" ? "plan-card--selected" : ""
              }`}
              onClick={() => setSelectedPlan("monthly")}
            >
              <div className="plan-card__header">
                <h3>Monthly Plan</h3>
                <p>Flexible monthly access</p>
              </div>

              <div className="plan-card__price">
                <h2>$14.99</h2>
                <span>/ month</span>
              </div>

              <ul>
                <li>Unlimited book summaries</li>
                <li>Audio and text access</li>
                <li>Access to the full library</li>
                <li>Cancel anytime</li>
              </ul>

              <button
                onClick={() => setSelectedPlan("monthly")}
                className="plan-card__button"
              >
                {selectedPlan === "monthly"
                  ? "Selected"
                  : "Choose Monthly"}
              </button>
            </div>

            <div
              className={`plan-card plan-card--yearly ${
                selectedPlan === "yearly" ? "plan-card--selected" : ""
              }`}
              onClick={() => setSelectedPlan("yearly")}
            >
              <div className="plan-card__badge">
                7-DAY FREE TRIAL
              </div>

              <div className="plan-card__header">
                <h3>Yearly Plan</h3>
                <p>Best value for long-term learning</p>
              </div>

              <div className="plan-card__price">
                <h2>$99.99</h2>
                <span>/ year</span>
              </div>

              <p className="plan-card__trial">
                Start with 7 days free, then $99.99 per year.
              </p>

              <ul>
                <li>Unlimited book summaries</li>
                <li>Audio and text access</li>
                <li>Access to the full library</li>
                <li>Save on your yearly subscription</li>
              </ul>

              <button
                onClick={() => setSelectedPlan("yearly")}
                className="plan-card__button"
              >
                {selectedPlan === "yearly"
                  ? "Selected"
                  : "Choose Yearly"}
              </button>
            </div>
          </div>

          <p className="plan-section__note">
            Select a plan to continue. Payment processing will be
            connected through Stripe.
          </p>
        </section>
      </main>
    </div>
  );
}

export default ChoosePlan;

