import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { subscribeToLatestPublicReviews, type PublicReview } from "../lib/reviews";
import { ReviewCard } from "../components/ReviewDisplay";
import { SectionHead, btn } from "./ui";

/* ═════════════ REVIEWS (real, published by customers) ═════════════ */
export default function ReviewsSection() {
  const [reviews, setReviews] = useState<PublicReview[]>([]);
  useEffect(() => subscribeToLatestPublicReviews((items) => setReviews(items), 3, () => {}), []);
  if (!reviews.length) return null; // never show placeholders as if they were reviews
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="reviews-title" eyebrow="Client Feedback" title="What homeowners are saying." intro="Feedback submitted by GSN Construction customers, published without changing their words." />
          <Link to="/reviews" className={`${btn("outline")} shrink-0 self-start lg:self-auto`}>All Reviews <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => <ReviewCard key={r.id} review={r} />)}
        </div>
      </div>
    </section>
  );
}

