import { pgTable, text, timestamp, boolean, json, integer, serial } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  uid: text('uid').notNull().unique(), // Firebase Auth UID
  email: text('email').notNull(),
  createdAt: timestamp('created_at').defaultNow(),
});

export const projects = pgTable('projects', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  category: text('category').notNull(),
  industry: text('industry'),
  description: text('description').notNull(),
  beforeState: text('before_state').notNull(),
  afterState: text('after_state').notNull(),
  metric: text('metric').notNull(),
  image: text('image').notNull(),
  technologies: json('technologies').notNull(), // array of strings
  galleryImages: json('gallery_images'), // array of strings
  url: text('url')
});

export const blogs = pgTable('blogs', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  excerpt: text('excerpt').notNull(),
  content: text('content').notNull(),
  category: text('category').notNull(),
  date: text('date').notNull(),
  readTime: text('read_time').notNull(),
  author: text('author').notNull(),
  image: text('image').notNull(),
  likes: integer('likes').default(0).notNull()
});

export const applications = pgTable('applications', {
  id: text('id').primaryKey(),
  jobId: text('job_id').notNull(),
  jobTitle: text('job_title').notNull(),
  fullName: text('full_name').notNull(),
  email: text('email').notNull(),
  resumeName: text('resume_name').notNull(),
  coverLetter: text('cover_letter').notNull(),
  portfolioUrl: text('portfolio_url'),
  appliedDate: text('applied_date').notNull(),
  status: text('status').notNull(), // "Pending" | "Reviewing" | "Accepted" | "Rejected"
});

export const inquiries = pgTable('inquiries', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  company: text('company').notNull(),
  projectBrief: text('project_brief').notNull(),
  budget: text('budget').notNull(),
  interestedProject: text('interested_project'),
  date: text('date').notNull(),
  status: text('status').notNull(), // "Unread" | "Replied" | "Archived"
});

export const futureProjects = pgTable('future_projects', {
  id: text('id').primaryKey(),
  title: text('title').notNull(),
  type: text('type').notNull(),
  stage: text('stage').notNull(),
  progress: integer('progress').notNull(),
  description: text('description').notNull(),
  releaseDate: text('release_date').notNull(),
  backers: integer('backers').notNull()
});
