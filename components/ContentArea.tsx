import React from 'react';
import { SAMPLE_TEXT } from '../constants';

const ContentArea: React.FC = () => {
  // Create paragraphs from sample text
  const paragraphs = SAMPLE_TEXT.split('\n').filter(p => p.trim().length > 0);

  return (
    <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-xl shadow-sm border border-gray-100">
      <h1 className="text-4xl font-bold text-slate-900 mb-6">The Future of Interaction</h1>
      <div className="prose prose-slate lg:prose-xl text-gray-600">
        <p className="lead text-xl text-indigo-600 font-semibold mb-8">
          Raise two fingers (Index and Middle) to engage the scroll engine. Move your hand up and down to control the viewport.
        </p>
        {paragraphs.map((text, i) => (
          <React.Fragment key={i}>
            <h3 className="text-2xl font-bold text-slate-800 mt-8 mb-4">Section {i + 1}: Understanding Gestures</h3>
            <p className="mb-6 leading-relaxed">{text}</p>
            <div className="my-8 h-48 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400 italic">
              Placeholder Image {i + 1}
            </div>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
};

export default ContentArea;