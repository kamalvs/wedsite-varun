import { Wish, Venue, EventDetails } from '../types';

export const weddingDate = new Date('2025-10-19T16:00:00');

export const coupleNames = {
  firstName: 'Varun',
  secondName: 'Rahitha',
  displayName: 'Varun & Rahitha',
};

export const wishes: Wish[] = [
  {
    id: 1,
    name: 'Vipul',
    message: 'So excited to celebrate your special day! 💕',
    date: '2024-11-01',
  },
  {
    id: 2,
    name: 'Kamal',
    message: 'Wishing you a lifetime of happiness together! ✨',
    date: '2024-11-02',
  },
  {
    id: 3,
    name: 'Abhilash',
    message: "Can't wait to dance at your wedding! 💃",
    date: '2024-11-03',
  },
  {
    id: 5,
    name: 'Sanjay',
    message: 'So happy for you both! 🎉',
    date: '2024-11-05',
  },
  {
    id: 6,
    name: 'Sayan',
    message: 'Wishing you endless joy! 🌟',
    date: '2024-11-06',
  },
];

export const venues: Venue[] = [
  {
    name: 'The Grand Ballroom',
    address: '123 Wedding Lane, San Francisco, CA 94102',
    description: 'Elegant ceremony venue with stunning architecture',
    imageUrl:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  },
  {
    name: 'The Reception Hall',
    address: '456 Party Street, San Francisco, CA 94102',
    description: 'Beautiful space for celebration and dancing',
    imageUrl:
      'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  },
];

export const eventDetails: EventDetails[] = [
  {
    date: 'October 19, 2025',
    time: '4:00 PM',
    venue: 'The Grand Ballroom',
    address: '123 Wedding Lane, San Francisco, CA 94102',
    icon: '/wedding-icon.jpeg',
  },
  {
    date: 'October 19, 2025',
    time: '6:00 PM',
    venue: 'The Reception Hall',
    address: '456 Party Street, San Francisco, CA 94102',
    icon: '/reception.webp',
  },
];

export const mapLocations = {
  wedding:
    'https://maps.google.com/?q=The+Grand+Ballroom,+123+Wedding+Lane,+San+Francisco,+CA+94102',
  reception:
    'https://maps.google.com/?q=The+Reception+Hall,+456+Party+Street,+San+Francisco,+CA+94102',
};

export const coupleDetails = {
  groom: {
    name: 'Varun',
    photo: '/couple.png',
    address: '123 Main Street, Mumbai, India',
    family: {
      father: 'Mr. Rajesh Kumar',
      mother: 'Mrs. Sunita Kumar',
      siblings: ['Priya Kumar (Sister)', 'Arjun Kumar (Brother)'],
    },
  },
  bride: {
    name: 'Rahitha',
    photo:
      'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=400&q=80',
    address: '456 Park Avenue, Chennai, India',
    family: {
      father: 'Mr. Suresh Reddy',
      mother: 'Mrs. Lakshmi Reddy',
      siblings: ['Kavya Reddy (Sister)'],
    },
  },
};
