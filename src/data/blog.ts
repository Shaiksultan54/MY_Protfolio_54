import { BlogPost } from '../types';

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable React Applications',
    category: 'Frontend',
    preview:
      'Learn best practices for structuring React applications that can grow with your team and user base.',
    readTime: 8,
    imageUrl:
      'https://images.pexels.com/photos/11035380/pexels-photo-11035380.jpeg?auto=compress&cs=tinysrgb&w=600',
    engagementMetrics: {
      likes: 234,
      views: 1520,
      comments: 42,
    },
  },
  {
    id: '2',
    title: 'DevOps Best Practices with Docker',
    category: 'DevOps',
    preview:
      'Complete guide to containerization and deployment strategies for modern web applications.',
    readTime: 12,
    imageUrl:
      'https://images.pexels.com/photos/1181472/pexels-photo-1181472.jpeg?auto=compress&cs=tinysrgb&w=600',
    engagementMetrics: {
      likes: 189,
      views: 980,
      comments: 28,
    },
  },
  {
    id: '3',
    title: 'Cloud Architecture Patterns',
    category: 'Cloud',
    preview:
      'Explore common cloud architecture patterns and when to use them for maximum efficiency.',
    readTime: 15,
    imageUrl:
      'https://images.pexels.com/photos/1181677/pexels-photo-1181677.jpeg?auto=compress&cs=tinysrgb&w=600',
    engagementMetrics: {
      likes: 312,
      views: 2100,
      comments: 56,
    },
  },
  {
    id: '4',
    title: 'Modern JavaScript Features',
    category: 'JavaScript',
    preview:
      'Stay up-to-date with the latest JavaScript features and how they can improve your code.',
    readTime: 6,
    imageUrl:
      'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=600',
    engagementMetrics: {
      likes: 156,
      views: 850,
      comments: 23,
    },
  },
];
