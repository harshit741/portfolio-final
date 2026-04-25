import React from 'react';

const SkillsSection = () => {
  return (
    <>
      
{/* Hero Section for Stack */}
<header className="mb-20">
<h1 className="font-headline text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] mb-6">
                Technical <br/>
<span className="text-secondary">Ecosystem.</span>
</h1>
<p className="max-w-full text-on-surface-variant text-lg leading-relaxed">
                A modular approach to full-stack engineering. Focused on scalable architectures, type-safety, and high-performance cloud infrastructure.
            </p>
</header>
{/* Bento Grid Layout for Tech Stack */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6">
{/* Language & Core Mastery (Large Block) */}
<div className="md:col-span-8 bg-surface-container-low p-8 rounded-xl relative overflow-hidden group">
<div className="relative z-10">
<h2 className="font-headline text-2xl font-bold mb-8 flex items-center gap-2">
<span className="material-symbols-outlined text-primary" data-icon="terminal">terminal</span>
                        Core Development
                    </h2>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
{/* Skill Item */}
<div className="space-y-3">
<div className="flex justify-between items-end">
<span className="font-label font-bold text-on-surface">React &amp; Next.js</span>
<span className="text-xs font-label text-secondary">Expert</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[95%]"></div>
</div>
<p className="text-xs text-on-surface-variant font-body">SSR, CSR, and high-fidelity UI components.</p>
</div>
{/* Skill Item */}
<div className="space-y-3">
<div className="flex justify-between items-end">
<span className="font-label font-bold text-on-surface">Node.js / TypeScript</span>
<span className="text-xs font-label text-secondary">Expert</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[90%]"></div>
</div>
<p className="text-xs text-on-surface-variant font-body">Type-safe APIs and distributed services.</p>
</div>
{/* Skill Item */}
<div className="space-y-3">
<div className="flex justify-between items-end">
<span className="font-label font-bold text-on-surface">Python / Django</span>
<span className="text-xs font-label text-primary">Advanced</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-primary w-[82%]"></div>
</div>
<p className="text-xs text-on-surface-variant font-body">Data processing and rapid prototyping.</p>
</div>
{/* Skill Item */}
<div className="space-y-3">
<div className="flex justify-between items-end">
<span className="font-label font-bold text-on-surface">Go (Golang)</span>
<span className="text-xs font-label text-tertiary">Mid-Senior</span>
</div>
<div className="h-1.5 w-full bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-tertiary w-[65%]"></div>
</div>
<p className="text-xs text-on-surface-variant font-body">Concurrent microservices and CLI tools.</p>
</div>
</div>
</div>
{/* Background Decorative Gradient */}
<div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 blur-[120px] rounded-full -mr-20 -mt-20"></div>
</div>
{/* Cloud & Infrastructure (Narrow Block) */}
<div className="md:col-span-4 bg-surface-container p-8 rounded-xl border-t-2 border-transparent hover:border-secondary transition-all duration-300">
<h2 className="font-headline text-2xl font-bold mb-8 flex items-center gap-2">
<span className="material-symbols-outlined text-secondary" data-icon="cloud">cloud</span>
                    DevOps
                </h2>
<div className="space-y-8">
<div className="flex items-center gap-4">
<div className="w-12 h-12 flex items-center justify-center bg-surface-container-high rounded-lg">
<span className="material-symbols-outlined text-on-surface" data-icon="settings_ethernet">settings_ethernet</span>
</div>
<div className="flex-1">
<span className="block font-label font-bold text-sm">AWS (EC2, S3, Lambda)</span>
<div className="h-1 mt-2 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[85%]"></div>
</div>
</div>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 flex items-center justify-center bg-surface-container-high rounded-lg">
<span className="material-symbols-outlined text-on-surface" data-icon="dock">dock</span>
</div>
<div className="flex-1">
<span className="block font-label font-bold text-sm">Docker &amp; Kubernetes</span>
<div className="h-1 mt-2 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[78%]"></div>
</div>
</div>
</div>
<div className="flex items-center gap-4">
<div className="w-12 h-12 flex items-center justify-center bg-surface-container-high rounded-lg">
<span className="material-symbols-outlined text-on-surface" data-icon="alt_route">alt_route</span>
</div>
<div className="flex-1">
<span className="block font-label font-bold text-sm">Terraform (IaC)</span>
<div className="h-1 mt-2 bg-surface-container-highest rounded-full overflow-hidden">
<div className="h-full bg-secondary w-[70%]"></div>
</div>
</div>
</div>
</div>
</div>
{/* Database Architectures (Floating Glass Block) */}
<div className="md:col-span-4 glass-card p-8 rounded-xl">
<h2 className="font-headline text-2xl font-bold mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-tertiary" data-icon="database">database</span>
                    Data Layer
                </h2>
<ul className="space-y-4">
<li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
<span className="font-body text-on-surface">PostgreSQL</span>
<span className="text-[10px] px-2 py-0.5 bg-surface-container-highest rounded text-tertiary-fixed-dim">95%</span>
</li>
<li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
<span className="font-body text-on-surface">Redis</span>
<span className="text-[10px] px-2 py-0.5 bg-surface-container-highest rounded text-tertiary-fixed-dim">90%</span>
</li>
<li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
<span className="font-body text-on-surface">MongoDB</span>
<span className="text-[10px] px-2 py-0.5 bg-surface-container-highest rounded text-tertiary-fixed-dim">80%</span>
</li>
<li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
<span className="font-body text-on-surface">Elasticsearch</span>
<span className="text-[10px] px-2 py-0.5 bg-surface-container-highest rounded text-tertiary-fixed-dim">65%</span>
</li>
</ul>
</div>
{/* Design & Prototyping (Asymmetric Large Block) */}
<div className="md:col-span-8 bg-surface-container-high p-8 rounded-xl flex flex-col md:flex-row gap-10">
<div className="flex-1">
<h2 className="font-headline text-2xl font-bold mb-6 flex items-center gap-2">
<span className="material-symbols-outlined text-primary" data-icon="palette">palette</span>
                        Design Engineering
                    </h2>
<p className="text-on-surface-variant mb-6 text-sm">Bridging the gap between high-end visual design and technical implementation.</p>
<div className="flex flex-wrap gap-2">
<span className="px-4 py-2 bg-background rounded-full text-xs font-label text-on-surface border border-outline-variant/20">Figma Mastery</span>
<span className="px-4 py-2 bg-background rounded-full text-xs font-label text-on-surface border border-outline-variant/20">Tailwind CSS</span>
<span className="px-4 py-2 bg-background rounded-full text-xs font-label text-on-surface border border-outline-variant/20">Framermotion</span>
<span className="px-4 py-2 bg-background rounded-full text-xs font-label text-on-surface border border-outline-variant/20">Three.js</span>
<span className="px-4 py-2 bg-background rounded-full text-xs font-label text-on-surface border border-outline-variant/20">WebGL</span>
</div>
</div>
<div className="w-full md:w-48 bg-surface-container-highest rounded-lg flex items-center justify-center p-4">
<div className="text-center">
<div className="text-4xl font-headline font-black text-primary mb-1">UI/UX</div>
<div className="text-[10px] font-label tracking-widest uppercase text-on-surface-variant">Architecture</div>
</div>
</div>
</div>
</div>
{/* Code Snippet Section */}
<section className="mt-24 space-y-8">
<h3 className="font-headline text-3xl font-bold">The Signature Approach</h3>
<div className="bg-surface-container-highest/60 backdrop-blur-xl rounded-xl p-8 border border-outline-variant/10 shadow-2xl">
<div className="flex gap-2 mb-6">
<div className="w-3 h-3 rounded-full bg-error/40"></div>
<div className="w-3 h-3 rounded-full bg-secondary/40"></div>
<div className="w-3 h-3 rounded-full bg-primary/40"></div>
</div>
<code className="block font-mono text-sm leading-relaxed space-y-2">
<div className="text-on-surface-variant"><span className="text-tertiary">async function</span> <span className="text-secondary">initializeArchitect</span>() {"{"}</div>
<div className="pl-4 text-on-surface-variant"> <span className="text-tertiary">const</span> stack = <span className="text-primary-container">await</span> fetchStack(<span className="text-secondary">'full-stack'</span>);</div>
<div className="pl-4 text-on-surface-variant"> <span className="text-primary-container">return</span> stack.<span className="text-secondary">map</span>(skill =&gt; ({"{"}</div>
<div className="pl-8 text-on-surface-variant"> ...skill,</div>
<div className="pl-8 text-on-surface-variant"> performance: <span className="text-secondary">'optimized'</span>,</div>
<div className="pl-8 text-on-surface-variant"> scalability: <span className="text-secondary">'infinite'</span></div>
<div className="pl-4 text-on-surface-variant"> {"}"}{")"}{")"}{";"}                </div>
<div className="text-on-surface-variant">{"}"}</div>
</code>
</div>
</section>

    </>
  );
};

export default SkillsSection;
