"use client";

import { useState, useEffect } from "react";
import TestimonialCard from "@/components/ui/TestimonialCard";
import ReviewForm from "@/components/ui/ReviewForm";

interface Review {
  id: string;
  name: string;
  location: string;
  rating: number;
  text: string;
  date?: string;
}

export default function TestimonialsPage() {
  const [reviews, setReviews] = useState<Review[]>([]);

  const fetchReviews = async () => {
    const res = await fetch("/api/testimonials");
    const data = await res.json();
    setReviews(data);
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-secondary">
            Testimonial
          </p>
          <h1 className="font-display mt-2 text-3xl font-bold text-text sm:text-4xl">
            Apa Kata Pelanggan Fawad
          </h1>
          <p className="mx-auto mt-3 max-w-lg text-text-muted">
            Kepuasan pelanggan adalah keutamaan kami. Ini antara testimonial dari
            pelanggan Fawad di Kelantan.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <TestimonialCard key={r.id} testimonial={r} />
          ))}
        </div>

        <div className="mt-16">
          <ReviewForm onReviewSubmitted={fetchReviews} />
        </div>
      </div>
    </div>
  );
}
