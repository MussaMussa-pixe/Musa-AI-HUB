// Model: services offered. `group` powers the filter on the Services page.
export const serviceFilters = [
  { id: 'all', label: 'All Services' },
  { id: 'ai', label: 'AI & Research' },
  { id: 'dev', label: 'Web, Mobile & APIs' },
];

export const services = [
  { id: 'ai', group: 'ai', icon: 'neurology', title: 'Artificial Intelligence', text: 'Intelligent systems and AI-powered solutions engineered to automate decisions and solve complex domain problems.' },
  { id: 'ml', group: 'ai', icon: 'query_stats', title: 'Machine Learning', text: 'Predictive models, structured data analysis, and intelligent automation tailored to your data.' },
  { id: 'dl', group: 'ai', icon: 'schema', title: 'Deep Learning', text: 'Advanced neural networks and custom architectures for complex, high-dimensional pattern recognition.' },
  { id: 'genai', group: 'ai', icon: 'forum', title: 'Generative AI', text: 'AI chatbots, LLM-powered applications, RAG pipelines, and intelligent content generation systems.' },
  { id: 'agentic', group: 'ai', icon: 'precision_manufacturing', title: 'Agentic AI', text: 'Autonomous AI agents, multi-agent orchestration systems, and tool-using intelligent workflows.' },
  { id: 'cv', group: 'ai', icon: 'center_focus_strong', title: 'Computer Vision', text: 'Image classification, object detection, medical and agricultural image processing, and disease detection.' },
  { id: 'rnd', group: 'ai', icon: 'science', title: 'AI Research & Development', text: 'Research-based AI models, structured experimentation, benchmarking, and model optimization.' },
  { id: 'web', group: 'dev', icon: 'language', title: 'Web Development', text: 'Modern, responsive, high-performance websites and web applications built with React and Tailwind CSS.' },
  { id: 'mobile', group: 'dev', icon: 'phone_android', title: 'Mobile App Development', text: 'Android and cross-platform mobile applications engineered with Flutter for smooth native performance.' },
  { id: 'api', group: 'dev', icon: 'api', title: 'Backend Development & APIs', text: 'FastAPI, Python, database integration, and scalable backend systems built for AI inference and enterprise workloads.' },
];

export const processSteps = [
  { title: 'Idea & Consultation', text: 'Aligning on business goals and AI feasibility.' },
  { title: 'Requirements Analysis', text: 'Defining data, system scope, and user needs.' },
  { title: 'Research & Planning', text: 'Selecting model architectures and tech stack.' },
  { title: 'UI/UX Design', text: 'Crafting clean, accessible user experiences.' },
  { title: 'Development & AI Integration', text: 'Building models, FastAPI services, and client apps.' },
  { title: 'Testing & Optimization', text: 'Validating accuracy, latency, and reliability.' },
  { title: 'Deployment & Support', text: 'Production launch and ongoing evolution.' },
];

export const stackPreview = [
  { icon: 'visibility', title: 'Computer Vision', text: 'Detection & Diagnostics' },
  { icon: 'smart_toy', title: 'Agentic & GenAI', text: 'Autonomous Workflows' },
  { icon: 'smartphone', title: 'Flutter Mobile', text: 'Cross-Platform Apps' },
  { icon: 'dns', title: 'FastAPI & Cloud', text: 'Scalable Python APIs' },
];
