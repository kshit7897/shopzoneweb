
import React from 'react';

interface RatingProps {
  rate: number;
}

const StarIcon: React.FC<{ filled: boolean; half: boolean }> = ({ filled, half }) => {
    const id = `star-gradient-${Math.random()}`;
    return (
        <svg
            className="w-5 h-5"
            fill={half ? `url(#${id})` : filled ? 'currentColor' : 'none'}
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
        >
            {half && (
                <defs>
                    <linearGradient id={id}>
                        <stop offset="50%" stopColor="currentColor" />
                        <stop offset="50%" stopColor="transparent" stopOpacity="1" />
                    </linearGradient>
                </defs>
            )}
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
            />
        </svg>
    );
};

const Rating: React.FC<RatingProps> = ({ rate }) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    if (i <= rate) {
      stars.push(<StarIcon key={i} filled={true} half={false} />);
    } else if (i - 0.5 <= rate) {
      stars.push(<StarIcon key={i} filled={false} half={true} />);
    } else {
      stars.push(<StarIcon key={i} filled={false} half={false} />);
    }
  }

  return <div className="flex items-center text-yellow-400">{stars}</div>;
};

export default Rating;
