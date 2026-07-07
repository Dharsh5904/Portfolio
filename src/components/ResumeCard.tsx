import { Printer, Download, Sparkles, Phone, Mail, Globe, MapPin } from 'lucide-react';
import { resumeData } from '../data';

export function ResumeCard() {
  const { personal, education, projects, skills, certifications, achievements } = resumeData;

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPlaceholder = () => {
    // Generate a beautiful printing dialog, since print to PDF is the highest fidelity format for customized CSS
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto rounded-2xl glass-panel overflow-hidden border border-slate-800/80 shadow-2xl relative gradient-border-card">
      {/* Glow highlight */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10" />
      
      {/* Terminal Title Bar (Interactive) */}
      <div className="bg-slate-950/80 px-6 py-4 border-b border-slate-900 flex flex-wrap items-center justify-between gap-4 no-print select-none">
        <div className="flex items-center gap-2">
          {/* Windows Dots */}
          <div className="flex gap-1.5 mr-2">
            <span className="w-3.5 h-3.5 rounded-full bg-rose-500/90 inline-block shadow-md shadow-rose-500/20" />
            <span className="w-3.5 h-3.5 rounded-full bg-amber-500/90 inline-block shadow-md shadow-amber-500/20" />
            <span className="w-3.5 h-3.5 rounded-full bg-emerald-500/90 inline-block shadow-md shadow-emerald-500/20" />
          </div>
          <span className="text-xs font-mono text-slate-400 tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-accent animate-pulse" />
            dharshan_s_resume.pdf
          </span>
        </div>
        
        {/* Interactive Action Buttons */}
        <div className="flex items-center gap-2.5">
          <button 
            onClick={handlePrint}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 transition-all cursor-pointer active:scale-95"
            title="Open browser print dialog to print or save as PDF"
          >
            <Printer className="w-3.5 h-3.5 text-accent" />
            Print / Save PDF
          </button>
          
          <button 
            onClick={handleDownloadPlaceholder}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-semibold bg-accent hover:bg-accent-light text-slate-950 hover:shadow-lg hover:shadow-accent/15 transition-all cursor-pointer active:scale-95 font-sans"
          >
            <Download className="w-3.5 h-3.5" />
            Download Resume
          </button>
        </div>
      </div>

      {/* Outer wrapper to look like a sheet in the app, but turns to a full page in printing */}
      <div className="p-4 md:p-8 bg-slate-950/40 no-print flex justify-center">
        {/* Paper Container - styled as high contrast light paper */}
        <div className="print-area w-full max-w-3xl bg-white text-slate-900 rounded-lg p-6 md:p-10 shadow-xl border border-slate-200 text-left font-serif text-[13px] leading-relaxed relative">
          
          {/* Top header block */}
          <div className="text-center border-b pb-5 border-slate-300">
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900 font-sans uppercase">
              {personal.name}
            </h1>
            <p className="text-sm font-semibold tracking-wide text-primary uppercase mt-1.5 font-sans">
              {personal.title}
            </p>
            
            {/* Contact details grid */}
            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5 mt-4 text-[11px] font-sans text-slate-600">
              <span className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-primary" />
                {personal.phone}
              </span>
              <span className="flex items-center gap-1.5">
                <Mail className="w-3 h-3 text-primary" />
                {personal.email}
              </span>
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3 h-3 text-primary" />
                {personal.location}
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-3 h-3 text-primary" />
                LinkedIn & GitHub Profile
              </span>
            </div>
          </div>

          {/* Objectives Section */}
          <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-sans border-b border-slate-200 pb-1">
              Career Objectives
            </h3>
            <p className="mt-2 text-slate-700 italic font-medium leading-relaxed font-serif">
              "{personal.objective}"
            </p>
          </div>

          {/* Education Timeline */}
          <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-sans border-b border-slate-200 pb-1">
              Education
            </h3>
            <div className="mt-3 space-y-4">
              {education.map((edu, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:justify-between gap-1">
                  <div>
                    <h4 className="font-bold text-slate-900 font-sans text-sm">
                      {edu.degree}
                    </h4>
                    <p className="text-slate-600 text-xs font-sans">
                      {edu.institution}
                    </p>
                    {edu.achievements && (
                      <ul className="list-disc pl-4 mt-1 text-[11px] text-slate-500 space-y-0.5">
                        {edu.achievements.map((ach, aIdx) => (
                          <li key={aIdx}>{ach}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                  <div className="text-left sm:text-right text-xs">
                    <span className="font-semibold text-slate-800 font-mono block">
                      {edu.year}
                    </span>
                    <span className="inline-block bg-slate-100 text-slate-800 font-bold px-1.5 py-0.5 rounded text-[10px] mt-1">
                      Percentage: {edu.percentage}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Projects */}
          <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-sans border-b border-slate-200 pb-1">
              Projects
            </h3>
            <div className="mt-3 space-y-4">
              {projects.map((proj) => (
                <div key={proj.id} className="text-left">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h4 className="font-bold text-slate-900 font-sans text-sm uppercase">
                      {proj.title}
                    </h4>
                    <span className="text-[10px] bg-primary/10 text-primary font-bold px-1.5 py-0.5 rounded font-mono">
                      {proj.technologies.join(' | ')}
                    </span>
                  </div>
                  <p className="text-slate-500 text-[11px] italic font-semibold font-sans mt-0.5">
                    {proj.tagline}
                  </p>
                  <p className="mt-1 text-slate-700 text-xs font-serif leading-relaxed">
                    {proj.description}
                  </p>
                  <ul className="list-disc pl-4 mt-1.5 text-[11px] text-slate-600 space-y-0.5 font-sans">
                    {proj.features.map((feat, fIdx) => (
                      <li key={fIdx}>{feat}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-sans border-b border-slate-200 pb-1">
              Certifications & Hackathons
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-x-6 gap-y-2 text-xs">
              <ul className="list-disc pl-4 text-slate-700 space-y-1 w-full font-sans">
                {certifications.map((cert, idx) => (
                  <li key={idx}>
                    <span className="font-semibold text-slate-900">{cert.name}</span> — Issued by {cert.organization} ({cert.date})
                  </li>
                ))}
                {achievements.filter(ach => ach.type === 'hackathon').map((hack, idx) => (
                  <li key={idx}>
                    <span className="font-semibold text-slate-900">{hack.title}</span> ({hack.event}) — Participation in intensive 30-hour team sprint ({hack.year}).
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="mt-6">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider font-sans border-b border-slate-200 pb-1">
              Skills Summary
            </h3>
            <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2 text-xs font-sans text-slate-700">
              <div>
                <span className="font-bold text-slate-900">Programming Languages: </span>
                {skills.filter(s => s.category === 'programming').map(s => s.name).join(', ')}
              </div>
              <div>
                <span className="font-bold text-slate-900">Web Technologies: </span>
                {skills.filter(s => s.category === 'web').map(s => s.name).join(', ')}
              </div>
              <div>
                <span className="font-bold text-slate-900">Databases: </span>
                {skills.filter(s => s.category === 'database').map(s => s.name).join(', ')}
              </div>
              <div>
                <span className="font-bold text-slate-900">Soft Skills: </span>
                {skills.filter(s => s.category === 'soft').map(s => s.name).join(', ')}
              </div>
            </div>
          </div>

          {/* Signoff / Footer in Resume */}
          <div className="mt-8 text-center text-[10px] text-slate-400 border-t pt-4 border-slate-100 font-sans">
            I hereby declare that all details provided in this curriculum vitae are true and accurate to the best of my knowledge.
          </div>

        </div>
      </div>
    </div>
  );
}
