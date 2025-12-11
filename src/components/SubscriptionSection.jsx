import React, { useState, useEffect } from "react";

export default function SubscriptionPlans() {
  const plans = [
    { id: 1, name: "BASIC MONTHLY", price: 199, validityDays: 30, durationMin: 1 },
    { id: 2, name: "STANDARD DUO", price: 299, validityDays: 60, durationMin: 2 },
    { id: 3, name: "PREMIUM TRIO", price: 399, validityDays: 90, durationMin: 3 },
  ];

  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activePlan, setActivePlan] = useState(null);
  const [remainingTime, setRemainingTime] = useState(null);

  const [popup, setPopup] = useState(false); // Subscription start popup
  const [endPopup, setEndPopup] = useState(false); // Subscription end popup

  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}m ${s}s`;
  };

  // User clicks Pay → only open popup (not activate yet)
  const handlePay = (plan) => {
    setSelectedPlan(plan);
    setPopup(true);
  };

  // Activate plan after closing the popup
  const activateSelectedPlan = () => {
    if (!selectedPlan) return;
    setActivePlan(selectedPlan);
    setRemainingTime(selectedPlan.durationMin * 60);
    setPopup(false);
  };

  // Timer countdown
  useEffect(() => {
    if (!remainingTime) return;

    const timer = setInterval(() => {
      setRemainingTime((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setActivePlan(null);
          setEndPopup(true); // Show subscription ended popup
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [remainingTime]);

  return (
    <div className="p-10 bg-black  text-white">
      <h1 className="text-center text-4xl font-bold mb-10">
        Unlock Premium Content
      </h1>

      {/* Popup — Subscription Started */}
      {popup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
          <div className="bg-gray-900 p-12 rounded-3xl text-center shadow-2xl border-2 border-yellow-400 w-[90%] max-w-lg">
            <h2 className="text-3xl font-bold mb-6">
              🎉 Your subscription is activated 🎉
            </h2>

            <button
              onClick={activateSelectedPlan}
              className="bg-yellow-500 px-12 py-4 rounded-full font-bold text-xl"
            >
              Start Streaming
            </button>
          </div>
        </div>
      )}

      {/* Popup — Subscription Ended */}
      {endPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-60 flex justify-center items-center z-50 p-4">
          <div className="bg-gray-900 p-12 rounded-3xl text-center shadow-2xl border-2 border-red-400 w-[90%] max-w-lg">
            <h2 className="text-3xl font-bold mb-6">⚠️ Subscription Ended</h2>

            <button
              onClick={() => setEndPopup(false)}
              className="bg-red-500 px-12 py-4 rounded-full font-bold text-xl"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {plans.map((plan) => {
          const isActive = activePlan?.id === plan.id;

          return (
            <div
              key={plan.id}
              className={`p-6 rounded-2xl border-2 shadow-xl text-center transition-all duration-300
                ${isActive ? "border-yellow-400 scale-105" : "border-gray-700"}
              `}
            >
              <h2 className="text-2xl font-bold mb-3">{plan.name}</h2>
              <p className="text-5xl font-extrabold mb-3">₹{plan.price}</p>
              <p className="mb-5 opacity-70">
                Validity: {plan.validityDays} Days
              </p>

              {/* If active → show timer */}
              {isActive ? (
                <div className="mt-4 bg-green-700 p-3 rounded-xl text-white font-bold">
                  Active — {formatTime(remainingTime)}
                </div>
              ) : (
                <button
                  onClick={() => handlePay(plan)}
                  className="bg-yellow-500 px-6 py-3 rounded-xl font-bold"
                >
                  Pay Now
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
