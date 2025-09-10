import React, { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';

interface SampleContentProps {
  bionicReading: boolean;
  fontSize: number;
  isZonedOut: boolean;
  isConfused: boolean;
}

export const SampleContent: React.FC<SampleContentProps> = ({
  bionicReading,
  fontSize,
  isZonedOut,
  isConfused
}) => {
  const [highlightedWordIndex, setHighlightedWordIndex] = useState(-1);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Sample GeeksforGeeks-style content
  const content = {
    title: "Understanding Data Structures and Algorithms",
    sections: [
      {
        heading: "What are Data Structures?",
        paragraphs: [
          "Data structures are fundamental concepts in computer science that allow us to organize and store data efficiently. They provide a way to manage large amounts of data in an organized manner, enabling quick access, insertion, and deletion operations.",
          "Different data structures are suited for different kinds of applications. Some are highly specialized for specific tasks, while others like arrays and linked lists are more general purpose and can be used in a wide variety of scenarios."
        ]
      },
      {
        heading: "Common Types of Data Structures",
        paragraphs: [
          "Arrays are the most basic data structure, storing elements in contiguous memory locations. They provide constant-time access to elements using indices, making them ideal for scenarios where you need to frequently access data by position.",
          "Linked lists consist of nodes connected through pointers. Unlike arrays, linked lists don't require contiguous memory allocation, making them more flexible for dynamic data management scenarios."
        ]
      },
      {
        heading: "Why Study Algorithms?",
        paragraphs: [
          "Algorithms are step-by-step procedures for solving computational problems. They work hand-in-hand with data structures to provide efficient solutions to complex problems in computer science and software development.",
          "Understanding algorithms helps developers write more efficient code, solve problems systematically, and make informed decisions about which approach to use for different programming challenges."
        ]
      }
    ]
  };

  // Bionic reading transformation
  const applyBionicReading = (text: string) => {
    if (!bionicReading) return text;
    
    return text.split(' ').map((word, index) => {
      const midPoint = Math.ceil(word.length / 2);
      const boldPart = word.slice(0, midPoint);
      const normalPart = word.slice(midPoint);
      
      return (
        <span key={index}>
          <span className="cm-bionic">{boldPart}</span>
          {normalPart}
          {index < text.split(' ').length - 1 ? ' ' : ''}
        </span>
      );
    });
  };

  // Text-to-speech functionality
  const speakText = (text: string) => {
    if ('speechSynthesis' in window) {
      setIsSpeaking(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.8;
      utterance.pitch = 1;
      
      const words = text.split(' ');
      let wordIndex = 0;
      
      utterance.onboundary = (event) => {
        if (event.name === 'word') {
          setHighlightedWordIndex(wordIndex);
          wordIndex++;
        }
      };
      
      utterance.onend = () => {
        setIsSpeaking(false);
        setHighlightedWordIndex(-1);
      };
      
      speechSynthesis.speak(utterance);
    }
  };

  // Trigger TTS on confusion
  useEffect(() => {
    if (isConfused && !isSpeaking) {
      const firstParagraph = content.sections[0].paragraphs[0];
      speakText(firstParagraph);
    }
  }, [isConfused, isSpeaking]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-muted-foreground mb-6">
        <span>Home</span> / <span>Data Structures</span> / <span className="text-foreground">Algorithms</span>
      </nav>

      {/* Article Header */}
      <header className="mb-8">
        <h1 
          className="text-3xl font-bold mb-4"
          style={{ fontSize: `${Math.max(fontSize + 8, 22)}px` }}
        >
          {applyBionicReading(content.title)}
        </h1>
        
        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
          <span>Published: March 15, 2024</span>
          <span>•</span>
          <span>10 min read</span>
          <span>•</span>
          <span>Beginner Level</span>
        </div>

        {isSpeaking && (
          <div className="mt-4 flex items-center space-x-2 text-sm bg-blue-50 text-blue-700 px-3 py-2 rounded-lg">
            <Volume2 className="w-4 h-4" />
            <span>Reading aloud... (Confusion detected)</span>
          </div>
        )}
      </header>

      {/* Article Content */}
      <article className="prose max-w-none">
        {content.sections.map((section, sectionIndex) => (
          <section key={sectionIndex} className="mb-8">
            <h2 
              className="text-2xl font-semibold mb-4"
              style={{ fontSize: `${Math.max(fontSize + 4, 18)}px` }}
            >
              {applyBionicReading(section.heading)}
            </h2>
            
            {section.paragraphs.map((paragraph, paragraphIndex) => {
              const words = paragraph.split(' ');
              
              return (
                <p 
                  key={paragraphIndex}
                  className="mb-4 leading-relaxed"
                  style={{ fontSize: `${fontSize}px`, lineHeight: 1.6 }}
                >
                  {bionicReading ? (
                    words.map((word, wordIndex) => {
                      const globalWordIndex = sectionIndex * 100 + paragraphIndex * 50 + wordIndex;
                      const isHighlighted = globalWordIndex === highlightedWordIndex;
                      const midPoint = Math.ceil(word.length / 2);
                      const boldPart = word.slice(0, midPoint);
                      const normalPart = word.slice(midPoint);
                      
                      return (
                        <span 
                          key={wordIndex}
                          className={isHighlighted ? 'cm-tts-highlight' : ''}
                        >
                          <span className="cm-bionic">{boldPart}</span>
                          {normalPart}
                          {wordIndex < words.length - 1 ? ' ' : ''}
                        </span>
                      );
                    })
                  ) : (
                    words.map((word, wordIndex) => {
                      const globalWordIndex = sectionIndex * 100 + paragraphIndex * 50 + wordIndex;
                      const isHighlighted = globalWordIndex === highlightedWordIndex;
                      
                      return (
                        <span 
                          key={wordIndex}
                          className={isHighlighted ? 'cm-tts-highlight' : ''}
                        >
                          {word}
                          {wordIndex < words.length - 1 ? ' ' : ''}
                        </span>
                      );
                    })
                  )}
                </p>
              );
            })}
          </section>
        ))}
      </article>

      {/* Code Example Section */}
      <section className="mt-12 p-6 bg-muted rounded-xl">
        <h3 className="text-lg font-semibold mb-3">Example: Array Implementation</h3>
        <pre className="bg-card p-4 rounded-lg overflow-x-auto text-sm">
          <code>{`// Simple array operations in JavaScript
const numbers = [1, 2, 3, 4, 5];

// Access element by index
console.log(numbers[0]); // Output: 1

// Add element to end
numbers.push(6);

// Remove last element
numbers.pop();

// Find element
const index = numbers.indexOf(3); // Returns: 2`}</code>
        </pre>
      </section>

      {/* Footer */}
      <footer className="mt-12 pt-8 border-t text-center text-muted-foreground">
        <p>© 2024 GeeksforGeeks. This is a sample article for ClearMind demonstration.</p>
      </footer>
    </div>
  );
};