import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "./firebase";
import "./WishesForm.css";

const RELATION_PRESETS = [
  "Bride's Family",
  "Groom's Family",
  "Bride's Friend",
  "Groom's Friend",
];

const MAX_MESSAGE = 1200;

export default function WishesForm() {
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const cleanName = name.trim();
    const cleanRelation = relation.trim();
    const cleanMessage = message.trim();

    if (!cleanName || !cleanMessage) {
      setErrorMsg("Please enter your name and a message for the couple.");
      setStatus("error");
      return;
    }

    if (!isFirebaseConfigured || !db) {
      setErrorMsg("Guestbook is not connected right now. Please try again later.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      const docRef = await addDoc(collection(db, "wishes"), {
        name: cleanName.slice(0, 80),
        relation: cleanRelation.slice(0, 40),
        message: cleanMessage.slice(0, MAX_MESSAGE),
        favorite: false,
        createdAt: serverTimestamp(),
      });

      console.log("Saved to Firestore! Document ID:", docRef.id);
      setStatus("sent");
      setName("");
      setRelation("");
      setMessage("");
    } catch (err) {
      console.error("Firestore error:", err.code, err.message);
      setErrorMsg(`Error: ${err.code || "Could not send your wish."}`);
      setStatus("error");
    }
  };

  return (
    <section className="wishes-section section reveal" id="wishes">
      <p className="eyebrow">Leave a blessing</p>
      <h2>Send Your Wishes</h2>
      <p className="wishes-lead">
        Share a dua, a favourite memory, or a warm note for Swaliha &amp; Asif to
        cherish forever.
      </p>

      <div className="wishes-card">
        {status === "sent" ? (
          <div className="wishes-success">
            <p className="arabic wishes-dua" lang="ar">
              جَزَاكُمُ اللَّهُ خَيْرًا
            </p>
            <h3>Thank you for your blessings!</h3>
            <p>
              Your message has been delivered privately to Swaliha &amp; Asif.
            </p>
            <button
              type="button"
              className="wishes-again-btn"
              onClick={() => setStatus("idle")}
            >
              Write Another Message
            </button>
          </div>
        ) : (
          <form className="wishes-form" onSubmit={handleSubmit} noValidate>
            <label className="wishes-field">
              <span>Your Name *</span>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Evaniya & Family"
                maxLength={80}
                required
              />
            </label>

            <div className="wishes-field">
              <span>How do you know us? (Optional)</span>
              <div className="wishes-presets" role="group" aria-label="Relation presets">
                {RELATION_PRESETS.map((preset) => {
                  const active = relation === preset;
                  return (
                    <button
                      key={preset}
                      type="button"
                      className={`wishes-chip${active ? " active" : ""}`}
                      onClick={() => setRelation(active ? "" : preset)}
                    >
                      {preset}
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="wishes-field">
              <div className="wishes-label-row">
                <span>Your Message *</span>
                <small>
                  {message.length} / {MAX_MESSAGE}
                </small>
              </div>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Write your wishes and blessings for the couple..."
                maxLength={MAX_MESSAGE}
                required
              />
            </label>

            {status === "error" && (
              <p className="wishes-error" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="primary-button wishes-submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? "Sending Your Wish…" : "Send Blessing ♥"}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}