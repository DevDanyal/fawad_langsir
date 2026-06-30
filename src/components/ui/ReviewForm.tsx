"use client";

import { useState } from "react";
import { Star } from "lucide-react";
interface Props {
  onReviewSubmitted: () => void;
}

export default function ReviewForm({ onReviewSubmitted }: Props) {
  const [name, setName] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async () => {
    if (!name || !review || rating === 0) return;
    setSubmitting(true);

    await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, rating, text: review }),
    });

    setSubmitted(true);
    setSubmitting(false);
    onReviewSubmitted();
  };

  return (
    <div className="rounded-xl border border-border bg-surface p-8">
      <h2 className="font-display text-2xl font-bold text-text text-center">
        Puas Hati Dengan Fawad?
      </h2>
      <p className="mt-2 text-text-muted text-center">
        Kongsi pengalaman anda dan bantu orang lain buat pilihan tepat.
      </p>

      <div className="mx-auto mt-8 max-w-lg space-y-5">
        {submitted ? (
          <div className="rounded-lg bg-primary/10 p-8 text-center">
            <p className="font-display text-2xl font-bold text-primary">
              SUBMITTED
            </p>
            <p className="mt-2 text-sm text-text-muted">
              Terima kasih! Review anda telah dikongsikan.
            </p>
          </div>
        ) : (
          <>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-text">
                Nama Anda
              </label>
              <input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Contoh: Ahmad Rizal"
                className="mt-1.5 w-full rounded-lg border border-border bg-cream px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text">
                Bintang
              </label>
              <div className="mt-1.5 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHover(star)}
                    onMouseLeave={() => setHover(0)}
                    className="transition-transform hover:scale-110"
                  >
                    <Star
                      size={28}
                      className={
                        star <= (hover || rating)
                          ? "fill-secondary text-secondary"
                          : "text-border"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="review" className="block text-sm font-medium text-text">
                Review Anda
              </label>
              <textarea
                id="review"
                rows={4}
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Tulis pengalaman anda dengan langsir Fawad..."
                className="mt-1.5 w-full resize-none rounded-lg border border-border bg-cream px-4 py-2.5 text-sm text-text outline-none transition-colors focus:border-primary"
              />
            </div>

            <button
              onClick={handleSubmit}
              disabled={!name || !review || rating === 0 || submitting}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-cream transition-colors hover:bg-primary-dark disabled:opacity-50"
            >
              {submitting ? "Menghantar..." : "Hantar Review"}
            </button>
          </>
        )}
      </div>
    </div>
  );
}
