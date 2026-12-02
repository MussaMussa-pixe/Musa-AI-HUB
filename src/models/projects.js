import { images } from './images.js';

// Model: portfolio projects. `category` powers the filter on the Projects page.
export const projectFilters = [
  { id: 'all', label: 'All Projects' },
  { id: 'vision', label: 'Computer Vision' },
  { id: 'genai', label: 'Generative AI & LLMs' },
];

export const projects = [
  {
    id: 'farmerdoc', category: 'vision', image: images.farmerdoc,
    title: 'FarmerDoc AI', kind: 'Computer Vision • Deep Learning • Mobile',
    description: 'An AI-powered agricultural application that allows farmers to upload crop images and identify potential plant diseases using computer vision and deep learning.',
    tech: ['Flutter', 'PyTorch', 'FastAPI'],
  },
  {
    id: 'english-coach', category: 'genai', image: images.englishCoach,
    title: 'English Coach AI', kind: 'Generative AI • NLP • EdTech',
    description: 'An AI-powered English learning application designed to help users improve their English communication and learning experience.',
    tech: ['LLMs', 'Python', 'React'],
  },
  {
    id: 'agri-assistant', category: 'genai', image: images.agriAssistant,
    title: 'AI Agriculture Assistant', kind: 'LLM Chatbot • AgriTech',
    description: "An intelligent agriculture chatbot that provides agricultural information and answers users' questions using LLM-powered technology.",
    tech: ['LLMs', 'FastAPI', 'Python'],
  },
  {
    id: 'medical', category: 'vision', image: images.medical,
    title: 'Medical Image Classification', kind: 'AI Research • Healthcare Vision',
    description: 'Deep learning-based medical image analysis and classification research.',
    tech: ['PyTorch', 'CNNs', 'Vision'],
  },
  {
    id: 'crop-disease', category: 'vision', image: images.cropDisease,
    title: 'Crop Disease Detection', kind: 'Deep Learning • Computer Vision',
    description: 'An AI-powered crop disease classification solution using advanced deep learning architectures.',
    tech: ['Deep Learning', 'TensorFlow', 'PyTorch'],
  },
];
