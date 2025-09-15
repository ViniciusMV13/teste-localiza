import { IconStarFilled, IconStarHalfFilled, IconStar } from "@tabler/icons-react";

interface StarRatingProps {
  rating: number;
  maxStars?: number;
  size?: string;
  showRating?: boolean;
}

export default function StarRating({
  rating,
  maxStars = 5,
  size = "w-4 h-4",
  showRating = true
}: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center text-primary-800">
        {Array.from({ length: maxStars }, (_, index) => {
          const starValue = index + 1;
          if (rating >= starValue) {
            return <IconStarFilled key={index} className={size} />;
          } else if (rating >= starValue - 0.5) {
            return <IconStarHalfFilled key={index} className={size} />;
          } else {
            return <IconStar key={index} className={size} />;
          }
        })}
      </div>
      {showRating && <p>{rating}</p>}
    </div>
  );
}


