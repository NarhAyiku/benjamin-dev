'use client';

import { useState, useEffect } from 'react';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Contact from '@/components/sections/Contact';

type Section = 'home' | 'about' | 'projects' | 'contact';

export default function Home() {
  const [currentSection, setCurrentSection] = useState<Section>('home');

  const renderSection = () => {
    switch (currentSection) {
      case 'about':
        return <About />;
      case 'projects':
        return <Projects />;
      case 'contact':
        return <Contact />;
      default:
        return <HomeSection onNavigate={setCurrentSection} />;
    }
  };

  return (
    <div className="min-h-screen bg-terminal-bg text-terminal-text font-mono">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-terminal-bg border-b border-terminal-border">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-terminal-accent font-bold">$ portfolio</span>
          
          <div className="flex gap-4">
            <button
              onClick={() => setCurrentSection('home')}
              className={`transition-colors ${
                currentSection === 'home'
                  ? 'text-terminal-accent-bright'
                  : 'text-terminal-text-muted hover:text-terminal-accent'
              }`}
            >
              home
            </button>
            <button
              onClick={() => setCurrentSection('about')}
              className={`transition-colors ${
                currentSection === 'about'
                  ? 'text-terminal-accent-bright'
                  : 'text-terminal-text-muted hover:text-terminal-accent'
              }`}
            >
              about
            </button>
            <button
              onClick={() => setCurrentSection('projects')}
              className={`transition-colors ${
                currentSection === 'projects'
                  ? 'text-terminal-accent-bright'
                  : 'text-terminal-text-muted hover:text-terminal-accent'
              }`}
            >
              projects
            </button>
            <button
              onClick={() => setCurrentSection('contact')}
              className={`transition-colors ${
                currentSection === 'contact'
                  ? 'text-terminal-accent-bright'
                  : 'text-terminal-text-muted hover:text-terminal-accent'
              }`}
            >
              contact
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {renderSection()}
      </main>

      {/* Footer */}
      <footer className="border-t border-terminal-border mt-12 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-terminal-text-muted text-sm">
          <p>© 2026 Benjamin Narh. All rights reserved.</p>
          <p className="mt-2">v0.1.0</p>
        </div>
      </footer>
    </div>
  );
}

function HomeSection({ onNavigate }: { onNavigate: (section: Section) => void }) {
  const [asciiArt, setAsciiArt] = useState('');

  useEffect(() => {
    fetch('/ascii_portrait.txt')
      .then(res => res.text())
      .then(text => setAsciiArt(text))
      .catch(err => console.error('Failed to load ASCII art:', err));
  }, []);

  return (
    <div className="space-y-8">
      {/* Header with ASCII Art */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Text */}
        <div className="space-y-6">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-terminal-accent-bright mb-2">
              Benjamin Narh
            </h1>
            <p className="text-terminal-text-muted">AI & Software Engineer</p>
          </div>

          <p className="text-terminal-text leading-relaxed max-w-md">
            Building intelligent systems and elegant software solutions. Passionate about AI, web development, and creating technology that makes a difference.
          </p>

          <div className="flex gap-4 flex-wrap">
            <button
              onClick={() => onNavigate('projects')}
              className="px-6 py-2 bg-terminal-accent text-terminal-bg hover:bg-terminal-accent-bright transition-colors font-bold"
            >
              view projects
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2 border border-terminal-accent text-terminal-accent hover:bg-terminal-accent hover:text-terminal-bg transition-colors font-bold"
            >
              get in touch
            </button>
          </div>
        </div>

        {/* Right: ASCII Art */}
        <div className="flex items-center justify-center overflow-x-auto">
          <pre className="font-mono text-[5px] sm:text-[6px] md:text-[7px] lg:text-[8px] leading-none text-terminal-accent select-none whitespace-pre">
            {asciiArt}
          </pre>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-terminal-border"></div>

      {/* Skills Section */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-terminal-accent-bright">$ skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h3 className="text-terminal-accent font-bold mb-2">AI & ML</h3>
            <p className="text-terminal-text-muted text-sm">
              Machine learning, NLP, deep learning, and intelligent system design
            </p>
          </div>
          <div>
            <h3 className="text-terminal-accent font-bold mb-2">Web Development</h3>
            <p className="text-terminal-text-muted text-sm">
              Full-stack development with React, Node.js, and modern frameworks
            </p>
          </div>
          <div>
            <h3 className="text-terminal-accent font-bold mb-2">Automation</h3>
            <p className="text-terminal-text-muted text-sm">
              Building tools and systems to automate complex workflows
            </p>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-terminal-border"></div>

      {/* CTA */}
      <div className="space-y-4">
        <p className="text-terminal-text-muted">
          <span className="text-terminal-accent">$</span> Interested in working together? Let's build something amazing.
        </p>
        <button
          onClick={() => onNavigate('contact')}
          className="text-terminal-accent hover:text-terminal-accent-bright transition-colors font-bold"
        >
          → contact me
        </button>
      </div>
    </div>
  );
}
