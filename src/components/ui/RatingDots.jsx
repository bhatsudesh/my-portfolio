import { MAX_RATING } from '../../data/skills.js';

export default function RatingDots({ rating }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`${rating} out of ${MAX_RATING}`}>
      {Array.from({ length: MAX_RATING }, (_, index) => (
        <span
          key={index}
          className={`size-4 rounded-full ${index < rating ? 'bg-white' : 'border-2 border-white'}`}
        />
      ))}
    </div>
  );
}
