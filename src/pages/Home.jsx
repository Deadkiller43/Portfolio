// Portfolio Starter (React + TailwindCSS)
// Updated with projects, skills, certifications, and about me sections

import React from 'react';

const projects = [
  {
    title: 'TechNx – AI News Platform',
    description:
      'Android application built with React, Node, and Firebase. Integrated Gemini API to summarize RSS feeds and provide swipeable UI for news consumption. Saved 4+ hours/week of research time.',
    tech: ['React', 'Node.js', 'Firebase', 'Gemini API'],
    link: '#',
  },
  {
    title: 'Legal Awareness Chatbot',
    description:
      'Streamlit-based chatbot using Hugging Face transformers to answer domain-specific questions. Supports 5 Indian languages. Reduced escalations by 35% and improved engagement by 40%.',
    tech: ['Python', 'HuggingFace', 'Streamlit', 'LLMs'],
    link: '#',
  },
  {
    title: 'CRT Attendance Portal',
    description:
      'A MERN-based system for real-time attendance tracking of 1000+ CRT students with Firebase Auth and report automation.',
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Firebase'],
    link: 'https://github.com/Deadkiller43',
  },
  {
    title: 'Medizin – AI Health Platform',
    description:
      'Full-stack AI healthcare platform with chatbot powered by NLP. 200+ users onboarded within first month.',
    tech: ['React.js', 'Node.js', 'Firebase', 'NLP'],
    link: 'https://github.com/Deadkiller43/Langchain/tree/main/chatbot',
  },
  {
    title: 'Health Management System',
    description:
      'Built with Gemini API and Streamlit to provide health insights and personalized food suggestions. Improved heart disease prediction by 26%.',
    tech: ['Python', 'Gemini API', 'Streamlit'],
    link: 'https://github.com/Deadkiller43',
  },
  {
    title: 'AI Debate System (Multi-Agent)',
    description:
      'Simulated debate among AI agents using LangGraph and Transformers. Structured DAG-based logic for research.',
    tech: ['Python', 'LangChain', 'LangGraph', 'Transformers'],
    link: 'https://github.com/Deadkiller43/Langchain/tree/main/DebateAgents',
  },
  {
    title: 'AI Chatbot using LLMs',
    description:
      'Built an intelligent chatbot using prompt engineering and LangChain to handle domain-specific questions.',
    tech: ['LangChain', 'Python', 'OpenAI'],
    link: 'https://github.com/Deadkiller43/Langchain/tree/main/chatbot',
  },
  {
    title: 'Portfolio Website',
    description: 'Personal portfolio site built with React and Tailwind CSS showcasing projects and contact info.',
    tech: ['React', 'TailwindCSS'],
    link: '#',
  },
];

const skills = {
  Languages: ['Python', 'SQL', 'Java'],
  Frameworks: ['React.js', 'Node.js', 'Express', 'scikit-learn', 'Pytorch', 'Matplotlib', 'LangChain'],
  Tools: ['Git', 'VS Code', 'Streamlit', 'FastAPI', 'Google Analytics'],
  Platforms: ['Firebase', 'Google Cloud', 'Tableau', 'Colab', 'Jupyter']
};

const certifications = [
  {
    name: 'Medizin: Revolutionizing Healthcare Management',
    issuer: 'IJSES',
    date: 'Jan 2024',
    description: 'Published in IJSES Vol. 8, Issue 1 (Impact Factor: 7.106)',
  },
  {
    name: 'Startup India Recognition',
    issuer: 'DPIIT, Govt. of India',
    date: 'Nov 2024',
    description: 'Received official recognition and ecosystem support for Yubhian Technologies LLP.'
  }
];

export default function Home() {
  return (
    <main className="p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Prem Kumar Mokara</h1>
      <p className="text-lg text-gray-600 mb-8">AI Engineer | Full Stack Developer</p>

      <section className="mb-10">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-700 text-sm">
          I am a passionate AI developer and full stack engineer with a strong academic foundation and hands-on project experience.
          My interests span AI, LLMs, cloud development, and open source tools. I enjoy solving real-world problems through clean code and smart automation.
        </p>
      </section>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((proj, idx) => (
          <div key={idx} className="p-4 border rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-bold mb-2">{proj.title}</h3>
            <p className="text-sm text-gray-700 mb-2">{proj.description}</p>
            <p className="text-sm text-gray-500 mb-1">Tech: {proj.tech.join(', ')}</p>
            <a
              href={proj.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:underline text-sm"
            >
              View Project
            </a>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {Object.entries(skills).map(([category, items]) => (
          <div key={category}>
            <h3 className="text-lg font-semibold mb-2">{category}</h3>
            <ul className="list-disc list-inside text-sm text-gray-700">
              {items.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="text-2xl font-semibold mt-10 mb-4">Certifications</h2>
      <div className="grid grid-cols-1 gap-4">
        {certifications.map((cert, idx) => (
          <div key={idx} className="p-4 border rounded-xl bg-gray-50">
            <h3 className="text-lg font-bold mb-1">{cert.name}</h3>
            <p className="text-sm text-gray-700 mb-1">Issued by: {cert.issuer} ({cert.date})</p>
            <p className="text-sm text-gray-600">{cert.description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
