import React from 'react';

const CareerSection = () => {
  return (
    <>
      
{/* Hero Section */}
<header className="w-full px-8 mb-24">
<h1 className="font-headline font-black text-6xl md:text-8xl tracking-tighter leading-[0.9] text-on-surface mb-6">
                ARCHITECTING <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-tertiary">GROWTH</span>
</h1>
<p className="font-body text-xl text-on-surface-variant max-w-full leading-relaxed">
                A non-linear journey through the stack, building robust digital infrastructure and scaling products from concept to production.
            </p>
</header>
{/* Timeline Section */}
<section className="w-full px-8 relative">
{/* Central Line */}
<div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px timeline-line opacity-30 transform -translate-x-1/2"></div>
{/* Experience List */}
<div className="space-y-32">
{/* Senior Milestone */}
<div className="relative flex flex-col md:flex-row items-start md:items-center">
<div className="md:w-1/2 md:pr-20 mb-8 md:mb-0 text-left md:text-right order-2 md:order-1">
<div className="inline-block px-3 py-1 bg-secondary-container/30 text-secondary font-label text-xs font-bold rounded-full mb-4">
                            2022 — PRESENT
                        </div>
<h3 className="font-headline text-3xl font-bold text-on-surface mb-2">Lead Systems Architect</h3>
<p className="font-headline text-xl text-primary font-medium mb-4">InnovateX Labs</p>
<p className="font-body text-on-surface-variant leading-relaxed mb-6">
                            Spearheading the transition to micro-frontend architecture and managing a team of 12 engineers. Orchestrating high-availability cloud infrastructure.
                        </p>
<div className="flex flex-wrap gap-2 md:justify-end">
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">cloud</span> Kubernetes
                            </span>
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">terminal</span> Go
                            </span>
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">database</span> Redis
                            </span>
</div>
</div>
{/* Marker */}
<div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-secondary border-4 border-surface ring-8 ring-secondary/10 transform -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(0,210,253,0.4)]"></div>
<div className="md:w-1/2 md:pl-20 order-3">
<div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-secondary/50 group hover:bg-surface-container transition-colors duration-500">
<h4 className="font-label text-sm font-bold text-secondary uppercase tracking-widest mb-4">Core Impact</h4>
<ul className="space-y-3 font-body text-sm text-on-surface-variant">
<li className="flex gap-3"><span className="text-secondary">•</span> Reduced infrastructure costs by 40% through intelligent resource scaling.</li>
<li className="flex gap-3"><span className="text-secondary">•</span> Implemented Zero-Downtime deployments across 5 global regions.</li>
<li className="flex gap-3"><span className="text-secondary">•</span> Engineered a proprietary real-time data sync engine used by 2M+ users.</li>
</ul>
</div>
</div>
</div>
{/* Mid-Level Milestone */}
<div className="relative flex flex-col md:flex-row items-start md:items-center">
<div className="md:w-1/2 md:pr-20 order-3 md:order-1">
<div className="bg-surface-container-low p-8 rounded-xl border-r-4 border-primary/50 group hover:bg-surface-container transition-colors duration-500">
<h4 className="font-label text-sm font-bold text-primary uppercase tracking-widest mb-4">Core Impact</h4>
<ul className="space-y-3 font-body text-sm text-on-surface-variant">
<li className="flex gap-3"><span className="text-primary">•</span> Architected a multi-tenant SaaS platform from the ground up.</li>
<li className="flex gap-3"><span className="text-primary">•</span> Improved API response times by 65% via strategic caching strategies.</li>
<li className="flex gap-3"><span className="text-primary">•</span> Mentored 4 junior developers who were later promoted to mid-level.</li>
</ul>
</div>
</div>
{/* Marker */}
<div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-primary border-4 border-surface ring-8 ring-primary/10 transform -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(177,161,255,0.4)]"></div>
<div className="md:w-1/2 md:pl-20 mb-8 md:mb-0 order-2">
<div className="inline-block px-3 py-1 bg-primary-container/30 text-primary font-label text-xs font-bold rounded-full mb-4">
                            2019 — 2022
                        </div>
<h3 className="font-headline text-3xl font-bold text-on-surface mb-2">Senior Full Stack Developer</h3>
<p className="font-headline text-xl text-secondary font-medium mb-4">TechCorp Solutions</p>
<p className="font-body text-on-surface-variant leading-relaxed mb-6">
                            Full-cycle development of enterprise-grade web applications. Focused on reactive UIs and robust Node.js backend services.
                        </p>
<div className="flex flex-wrap gap-2">
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">view_quilt</span> React.js
                            </span>
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">settings_ethernet</span> Node.js
                            </span>
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">layers</span> TypeScript
                            </span>
</div>
</div>
</div>
{/* Junior Milestone */}
<div className="relative flex flex-col md:flex-row items-start md:items-center">
<div className="md:w-1/2 md:pr-20 mb-8 md:mb-0 text-left md:text-right order-2 md:order-1">
<div className="inline-block px-3 py-1 bg-surface-container-highest/50 text-on-surface-variant font-label text-xs font-bold rounded-full mb-4">
                            2017 — 2019
                        </div>
<h3 className="font-headline text-3xl font-bold text-on-surface mb-2">Junior Web Developer</h3>
<p className="font-headline text-xl text-tertiary font-medium mb-4">Startup Collective</p>
<p className="font-body text-on-surface-variant leading-relaxed mb-6">
                            Building modular UI components and integrating REST APIs. Learning the craft of clean code and agile methodologies.
                        </p>
<div className="flex flex-wrap gap-2 md:justify-end">
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">code</span> Vue.js
                            </span>
<span className="flex items-center gap-1 px-3 py-1 bg-surface-container-high rounded-full border border-outline-variant/20 text-xs font-label">
<span className="material-symbols-outlined text-[16px]">database</span> MySQL
                            </span>
</div>
</div>
{/* Marker */}
<div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-tertiary border-4 border-surface ring-8 ring-tertiary/10 transform -translate-x-1/2 z-10 shadow-[0_0_20px_rgba(204,122,255,0.4)]"></div>
<div className="md:w-1/2 md:pl-20 order-3">
<div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-tertiary/50 group hover:bg-surface-container transition-colors duration-500">
<h4 className="font-label text-sm font-bold text-tertiary uppercase tracking-widest mb-4">Key Learning</h4>
<p className="font-body text-sm text-on-surface-variant italic">
                                "The foundation of a great engineer isn't knowing every framework, but understanding how data flows and how users feel."
                            </p>
</div>
</div>
</div>
</div>
</section>
{/* Skill Stats Bento */}
<section className="w-full px-8 mt-48">
<h2 className="font-headline text-4xl font-black mb-12 tracking-tight">Growth Metrics</h2>
<div className="grid grid-cols-1 md:grid-cols-4 gap-6">
<div className="md:col-span-2 bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all">
<div className="text-primary mb-4"><span className="material-symbols-outlined text-4xl" data-weight="fill">deployed_code</span></div>
<div className="text-4xl font-headline font-black mb-1">50+</div>
<div className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Production Apps Launched</div>
</div>
<div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all">
<div className="text-secondary mb-4"><span className="material-symbols-outlined text-4xl">groups</span></div>
<div className="text-4xl font-headline font-black mb-1">100%</div>
<div className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Stakeholder Satisfaction</div>
</div>
<div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10 hover:border-tertiary/30 transition-all">
<div className="text-tertiary mb-4"><span className="material-symbols-outlined text-4xl">speed</span></div>
<div className="text-4xl font-headline font-black mb-1">10ms</div>
<div className="text-on-surface-variant font-label text-sm uppercase tracking-wider">Target Latency Achieved</div>
</div>
</div>
</section>

    </>
  );
};

export default CareerSection;
