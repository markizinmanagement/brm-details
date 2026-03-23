export interface Review {
  id: string
  reviewer: string
  stars: string
  date: string
  text: string
  ownerReply: string
  localGuide: string
}

export interface Portfolio {
  name: string
  rating: string
  reviewCount: string
  address: string
  phone: string
  website: string
  category: string
  hours: string[]
  description: string
  socials: string[]
  reviews: Review[]
  photoUrls: string[]
}
