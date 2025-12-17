export type User = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  skills: string[];
  interests: string[];
  bio: string;
};

export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  category: string;
  type: 'Part-time' | 'Proyek' | 'Full-time';
  description: string;
  requirements: string[];
  salary: string;
  postedDate: string;
  rating: number;
};

export type Workshop = {
  id: string;
  title: string;
  mentor: string;
  category: string;
  date: string;
  description: string;
  materials: { type: 'video' | 'pdf' | 'text'; title: string; url: string }[];
  registeredUsers: number;
  maxUsers: number;
  rating: number;
};

export type Comment = {
  id: string;
  user: Pick<User, 'id' | 'name' | 'avatar'>;
  date: string;
  content: string;
};

export type CommunityPost = {
  id: string;
  user: Pick<User, 'id' | 'name' | 'avatar'>;
  date: string;
  title: string;
  content: string;
  comments: Comment[];
};
