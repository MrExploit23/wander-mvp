export type ItemKind = 'activity' | 'food' | 'transport' | 'accommodation' | 'note';
export type TripStatus = 'draft' | 'planned' | 'ongoing' | 'completed';
export type TripVisibility = 'public' | 'followers' | 'private';
export type TravelStyle = 'budget' | 'mid' | 'luxury';

export interface MockUser {
  id: string;
  username: string;
  name: string;
  avatar: string;
  country: string;
  bio: string;
  followers: number;
  following: number;
  tripsCount: number;
  countriesCount: number;
  interests: string[];
  isPrivate?: boolean;
  isFollowedByMe?: boolean;
}

export interface MockItem {
  id: string;
  kind: ItemKind;
  title: string;
  time?: string;
  note?: string;
  /** cêntimos, na moeda da viagem */
  costMinor?: number;
  place?: string;
}

export interface MockDay {
  id: string;
  index: number;
  date: string;
  title: string;
  items: MockItem[];
}

export interface MockExpenseCategory {
  key: string;
  label: string;
  icon: string;
  /** cêntimos */
  amountMinor: number;
}

export interface MockComment {
  id: string;
  authorId: string;
  body: string;
  ago: string;
}

export interface MockPin {
  /** posição relativa no mapa fictício, 0–1 */
  x: number;
  y: number;
  label: string;
}

export interface MockTrip {
  id: string;
  authorId: string;
  title: string;
  cover: string;
  destination: string;
  countryFlag: string;
  startDate: string;
  endDate: string;
  travelers: number;
  types: string[];
  style: TravelStyle;
  currency: string;
  /** cêntimos */
  budgetMinor: number;
  /** cêntimos */
  spentMinor: number;
  rating: number;
  ratingCount: number;
  likes: number;
  commentsCount: number;
  copies: number;
  status: TripStatus;
  visibility: TripVisibility;
  costVerified: boolean;
  description: string;
  days: MockDay[];
  photos: string[];
  journal?: { dayIndex: number; text: string }[];
  expenseBreakdown: MockExpenseCategory[];
  comments: MockComment[];
  pins: MockPin[];
  checklist?: { text: string; done: boolean }[];
  copiedFrom?: { tripId: string; title: string; author: string };
  isFavorite?: boolean;
}

export interface MockNotification {
  id: string;
  actorId: string;
  type: 'follow' | 'like' | 'comment' | 'rating' | 'copy';
  tripTitle?: string;
  stars?: number;
  ago: string;
  unread?: boolean;
}

export interface MockCollection {
  id: string;
  name: string;
  tripIds: string[];
}
