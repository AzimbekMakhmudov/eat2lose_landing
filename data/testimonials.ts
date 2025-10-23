export interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Lost 10 lbs in 2 months",
    avatar: "SJ",
    quote: "Lost 10 lbs in 2 months without giving up pasta. The AI meal plans fit perfectly into my lifestyle!",
    rating: 5,
  },
  {
    id: 2,
    name: "Michael Chen",
    role: "Lost 15 lbs in 3 months",
    avatar: "MC",
    quote: "As a busy professional, the automated grocery lists are a lifesaver. I'm eating healthier without the stress.",
    rating: 5,
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    role: "Lost 12 lbs in 10 weeks",
    avatar: "ER",
    quote: "Finally, a meal plan that understands my preferences! The recipes are delicious and easy to follow.",
    rating: 5,
  },
  {
    id: 4,
    name: "David Thompson",
    role: "Lost 20 lbs in 4 months",
    avatar: "DT",
    quote: "The personalized approach makes all the difference. I don't feel like I'm on a diet at all!",
    rating: 5,
  },
];


