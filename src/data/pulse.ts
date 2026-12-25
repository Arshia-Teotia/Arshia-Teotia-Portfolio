
export const pulse = {
  intro:
    'India’s artificial intelligence landscape is moving fast. IndiaAI Pulse follows the ideas, research, innovations and developments shaping that journey, bringing meaningful stories from across the ecosystem into clearer focus.',

  mission:
    'To explore India’s evolving AI landscape and make its most meaningful developments accessible through credible research, thoughtful analysis and clear communication.',

  vision:
    'To become a trusted window into India’s AI journey, connecting curious minds with the people, ideas and innovations shaping the future of artificial intelligence.',

  categories: [
    'AI Innovations',
    'Indian AI Ecosystem',
    'AI Research',
    'AI Applications',
    'Industry Developments',
    'Weekly AI Updates',
  ],
};

export interface PulseStory {
  id: string;
  category: string;
  title: string;
  dek: string;
  date: string;
  image: string;
  imageAlt: string;
  url?: string;
}

export const stories: PulseStory[] = [
  {
    id: 'story-01',
    category: 'Industry Developments',
    title: "India's AI Infrastructure Boom",
    dek: "India's AI ambitions are driving a major expansion in data-centre and computing infrastructure. With capacity projected to grow from 0.5 GW to 6.5 GW by 2030, investments in compute infrastructure could play a defining role in powering advanced AI development, attracting investment, and strengthening India's position in the global AI landscape.",
    date: 'Add date',
    image: '/pulse/industry-developments.webp',
    imageAlt: "India's AI Infrastructure Boom",
  },
  {
    id: 'story-02',
    category: 'AI Applications',
    title: 'Making Waste Management Smarter with AI',
    dek: 'AI is bringing intelligence to household waste segregation through computer vision, machine learning, and automated sorting systems. By improving waste classification, recycling efficiency, and resource recovery, these technologies are helping build cleaner communities and more sustainable urban environments.',
    date: 'Add date',
    image: '/pulse/ai-applications.webp',
    imageAlt: 'AI-powered household waste segregation',
  },
  {
    id: 'story-03',
    category: 'AI Innovations',
    title: 'AI-Powered Warehouse Automation',
    dek: 'AI is transforming modern warehouses by coordinating robots, optimising inventory movement, and assigning tasks in real time. By combining robotics, computer vision, and predictive analytics, intelligent systems can monitor operations, identify bottlenecks, and support faster decision-making. From streamlining order fulfilment to improving inventory accuracy, warehouse automation is reshaping how goods move through supply chains. These developments point towards more connected, responsive, and efficient logistics operations.',
    date: 'Add date',
    image: '/pulse/ai-innovation.webp',
    imageAlt: 'AI-powered warehouse automation',
  },
  {
    id: 'story-04',
    category: 'Indian AI Ecosystem',
    title: 'AI Agents: From Conversations to Action',
    dek: "India's growing AI ecosystem is exploring systems that go beyond answering queries to executing tasks, coordinating processes, and managing complex workflows. Unlike conventional conversational tools, AI agents can work towards defined goals by interpreting instructions, using digital tools, and adapting their next steps to the task at hand. Companies such as Sarvam AI, Krutrim, Yellow.ai, and CoRover are contributing to this evolving space. As these systems develop, they could influence how businesses deliver services, automate routine operations, and interact with customers across India.",
    date: 'Add date',
    image: '/pulse/indian-ai-ecosystem.webp',
    imageAlt: 'AI agents in the Indian AI ecosystem',
  },
  {
    id: 'story-05',
    category: 'AI Research',
    title: 'Bringing Intelligence to Legal Research',
    dek: "AI-powered legal research tools are making India's expanding body of legislation, court judgments, and regulatory documents easier to navigate. Through intelligent search, document summarisation, and cross-referencing, these systems can help researchers identify relevant precedents, trace legal developments, and organise complex information more efficiently. This can reduce the time spent navigating extensive legal databases while making information more accessible to students, researchers, and legal professionals. However, interpreting legal context and making sound judgments still requires human expertise, keeping these tools in a supporting role rather than replacing legal professionals.",
    date: 'Add date',
    image: '/pulse/ai-research.webp',
    imageAlt: 'AI-powered legal research',
  },
];
