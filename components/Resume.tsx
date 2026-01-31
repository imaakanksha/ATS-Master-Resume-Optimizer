
import React from 'react';
import { ResumeData } from '../types';

interface Props {
  data: ResumeData;
}

const Resume: React.FC<Props> = ({ data }) => {
  return (
    <div className="bg-white shadow-2xl mx-auto p-12 w-full max-w-[816px] min-h-[1056px] text-[#222] print:shadow-none print:p-8 print:w-full print:max-w-none transition-all duration-300 antialiased leading-normal border border-slate-100 print:border-none">
      {/* Header */}
      <header className="border-b-[4px] border-slate-900 pb-6 mb-8 text-center">
        <h1 className="text-[32pt] font-[900] tracking-tight text-slate-900 mb-2 leading-none uppercase">{data.name}</h1>
        <div className="flex flex-wrap justify-center gap-x-3 gap-y-1 text-[10pt] text-slate-600 font-bold uppercase tracking-tight">
          <span>{data.contact.location}</span>
          <span>|</span>
          <span>{data.contact.phone}</span>
          <span>|</span>
          <span className="text-slate-900">{data.contact.email}</span>
          <span>|</span>
          <span className="text-slate-900">{data.contact.linkedin}</span>
        </div>
      </header>

      {/* Summary */}
      <section className="mb-8">
        <h2 className="text-[11.5pt] font-black border-b-2 border-slate-300 mb-3 uppercase tracking-[0.15em] text-slate-900">Executive Profile</h2>
        <p className="text-[10pt] leading-[1.5] text-justify text-slate-800 font-medium">
          {data.summary}
        </p>
      </section>

      {/* Skills & Stack */}
      <div className="grid grid-cols-2 gap-x-12 mb-8">
        <section>
          <h2 className="text-[11.5pt] font-black border-b-2 border-slate-300 mb-3 uppercase tracking-[0.15em] text-slate-900">Strategic Competencies</h2>
          <ul className="grid grid-cols-1 gap-1 text-[9.5pt] text-slate-800 list-none font-bold">
            {data.competencies.map((skill, idx) => (
              <li key={idx} className="flex items-center">
                <span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-2 shrink-0"></span>
                {skill}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-[11.5pt] font-black border-b-2 border-slate-300 mb-3 uppercase tracking-[0.15em] text-slate-900">Credentials & Tech</h2>
          <div className="mb-5">
            <h3 className="font-black text-[8.5pt] text-slate-400 uppercase mb-2 tracking-widest">Global Certifications</h3>
            <div className="flex flex-wrap gap-x-2 gap-y-1">
              {data.certifications.map((c, i) => (
                <span key={i} className="text-[9.5pt] font-extrabold text-slate-900 bg-slate-50 px-2 py-0.5 rounded">{c}</span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-black text-[8.5pt] text-slate-400 uppercase mb-2 tracking-widest">Technology Ecosystem</h3>
            <p className="text-[9.5pt] text-slate-800 leading-snug font-bold">{data.tools.join(' • ')}</p>
          </div>
        </section>
      </div>

      {/* Experience */}
      <section className="mb-8">
        <h2 className="text-[11.5pt] font-black border-b-2 border-slate-300 mb-5 uppercase tracking-[0.15em] text-slate-900">Professional Leadership</h2>
        <div className="space-y-8">
          {data.experience.map((exp, idx) => (
            <div key={idx} className="break-inside-avoid">
              <div className="flex justify-between items-baseline mb-1">
                <h3 className="text-[11.5pt] font-black text-slate-900">{exp.role}</h3>
                <span className="text-[9.5pt] font-black text-slate-500 uppercase italic tracking-tighter">{exp.period}</span>
              </div>
              <div className="flex justify-between items-baseline mb-3">
                <span className="text-[10.5pt] font-extrabold text-blue-700 tracking-tight">{exp.company.toUpperCase()} <span className="text-slate-300 mx-1">/</span> {exp.location}</span>
              </div>
              <ul className="list-disc ml-4 space-y-2 text-[10pt] text-slate-800 font-medium leading-[1.5]">
                {exp.highlights.map((point, pIdx) => (
                  <li key={pIdx} className="pl-1 text-justify marker:text-blue-500">{point}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education */}
      <section>
        <h2 className="text-[11.5pt] font-black border-b-2 border-slate-300 mb-3 uppercase tracking-[0.15em] text-slate-900">Academic Background</h2>
        {data.education.map((edu, idx) => (
          <div key={idx} className="flex justify-between items-baseline bg-slate-50 p-4 rounded-lg">
            <p className="text-[10pt] font-black text-slate-900">
              {edu.degree} <span className="font-medium text-slate-500 mx-2">from</span> <span className="text-blue-700">{edu.institution}</span>
            </p>
            <span className="text-[9.5pt] font-black text-slate-500">{edu.year}</span>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Resume;
