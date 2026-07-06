type RatingStarsProps = {
  rating: number;
  reviewCount: number;
};

export function RatingStars({ rating, reviewCount }: RatingStarsProps) {
  return (
    <div
      className="flex items-center gap-2 text-sm text-[#c8b879]"
      aria-label={`${rating} out of 5 stars from ${reviewCount} reviews`}
    >
      <span aria-hidden="true" className="tracking-[0.12em]">
        ★★★★★
      </span>
      <span className="text-xs text-stone-500">
        {rating.toFixed(1)} ({reviewCount})
      </span>
    </div>
  );
}
