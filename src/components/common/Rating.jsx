import { Star } from "lucide-react";

const Rating = ({ reviews }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex text-yellow-400">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} fill="currentColor" />
        ))}
      </div>
      <span className="text-light text-sm">({reviews} reviews)</span>
    </div>
  );
};

export default Rating;