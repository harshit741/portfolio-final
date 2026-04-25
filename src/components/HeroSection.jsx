import React from 'react';

const HeroSection = () => {
  return (
    <>
      
{/* Hero Section */}
<section className="min-h-screen flex flex-col justify-center px-6 lg:px-16 pt-32 pb-20 overflow-hidden relative">
{/* Background Kinetic Elements */}
<div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
<div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none"></div>
<div className="w-full flex flex-col lg:flex-row items-center gap-12">
<div className="w-full lg:w-7/12 flex flex-col items-start gap-8">
<div className="flex flex-col gap-2">
<div className="flex items-center gap-3 px-4 py-1.5 rounded-full bg-surface-container-high text-secondary font-label text-sm font-semibold tracking-wide border border-outline-variant/20 w-fit">
<span className="flex h-2 w-2 rounded-full bg-secondary animate-pulse"></span>
            AVAILABLE FOR NEW CHALLENGES
          </div>
<div className="mt-4">
<span className="text-4xl md:text-5xl font-headline font-black text-on-background tracking-tight">Harshit</span>
<span className="block text-tertiary font-label font-bold uppercase tracking-[0.2em] text-xs mt-1">Full Stack Developer / Systems Architect</span>
</div>
</div>
<div className="text-on-surface-variant font-label font-bold uppercase tracking-[0.3em] text-sm mb-2">Developer · Builder · Tinkerer</div>
<h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-black tracking-tighter leading-[0.9] text-on-background">Building <span className="text-primary text-glow-primary">Robust</span> Systems, One Line of <span className="italic font-light opacity-80">Code</span> at a Time.</h1>
<p className="text-xl md:text-2xl font-body text-on-surface-variant leading-relaxed">I like building things that live on the internet — mostly backends, APIs, and the kind of systems nobody sees but everything depends on.<br/><br/><span className="text-lg opacity-80">Currently obsessed with distributed systems, verification APIs, and making things unreasonably fast.</span></p>
<div className="flex flex-wrap gap-6 mt-4">
<button className="bg-gradient-to-r from-primary to-primary-dim px-8 py-4 rounded-full text-lg font-label font-bold text-on-primary-fixed shadow-lg hover:shadow-primary/20 transition-all active:scale-95">See what I've built ↓</button>
<button className="group relative px-8 py-4 rounded-full text-lg font-label font-bold text-on-surface overflow-hidden border border-primary/30 hover:border-primary transition-colors active:scale-95">
<span className="relative z-10">More about me</span>
<div className="absolute inset-0 bg-primary/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
</button>
</div>
</div>
{/* Right Column - Code Snippet */}
<div className="w-full lg:w-5/12 hidden lg:block">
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
</div>
</div>
</section>
{/* Marquee / Tech Stack Section (Subtle Separation) */}
<section className="py-12 bg-surface overflow-hidden border-y border-outline-variant/5">
<div className="flex whitespace-nowrap gap-16 animate-infinite-scroll opacity-40 hover:opacity-100 transition-opacity">
<div className="flex items-center gap-4 text-2xl font-headline font-bold text-on-surface-variant tracking-widest uppercase">
<span className="material-symbols-outlined text-primary" data-weight="fill">terminal</span> FULL STACK DEVELOPMENT
        </div>
<div className="flex items-center gap-4 text-2xl font-headline font-bold text-on-surface-variant tracking-widest uppercase">
<span className="material-symbols-outlined text-secondary" data-weight="fill">token</span> SYSTEM ARCHITECTURE
        </div>
<div className="flex items-center gap-4 text-2xl font-headline font-bold text-on-surface-variant tracking-widest uppercase">
<span className="material-symbols-outlined text-tertiary" data-weight="fill">developer_mode_tv</span> UI/UX ENGINEERING
        </div>
<div className="flex items-center gap-4 text-2xl font-headline font-bold text-on-surface-variant tracking-widest uppercase">
<span className="material-symbols-outlined text-primary" data-weight="fill">database</span> DATA MODELING
        </div>
{/* Duplicate for loop effect */}
<div className="flex items-center gap-4 text-2xl font-headline font-bold text-on-surface-variant tracking-widest uppercase">
<span className="material-symbols-outlined text-primary" data-weight="fill">terminal</span> FULL STACK DEVELOPMENT
        </div>
<div className="flex items-center gap-4 text-2xl font-headline font-bold text-on-surface-variant tracking-widest uppercase">
<span className="material-symbols-outlined text-secondary" data-weight="fill">token</span> SYSTEM ARCHITECTURE
        </div>
</div>
</section>
{/* About Me / Experience Section */}
<section className="py-32 px-6 lg:px-16">
<div className="w-full flex flex-col lg:flex-row gap-12">
<div className="w-full lg:w-5/12 order-2 lg:order-1">
<div className="relative inline-block">
<div className="absolute -top-4 -left-4 w-24 h-24 border-t-2 border-l-2 border-primary/30"></div>
<img alt="Developer portrait" className="rounded-xl grayscale hover:grayscale-0 transition-all duration-500 w-full aspect-[4/5] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDN5FcD8D32tiwe0VFbYNj043Cp_orBnk4Kx6026Zj0Zz6vNK2m85DysEjazV_LsW6ZNcfE7_uh6OkIQDEOJDL6CU4lbYTb-U3aSPazzIeYR9IHwwcc-qXPy0m7xv9RaAOPRSNyp4FTwavOY57F7dtpTjD-S-Y3T_jQ8LdQ83GCD8ntwttLhyn8QlqJARtveBfIHHBgXiylt8RDVnMXit8_3PLff23xige6knj1v-iRCYSwKVfg12Ku1lZQnvmhPJ3NG3b24zit_HF6"/>
<div className="absolute -bottom-6 -right-6 p-6 bg-primary rounded-xl text-on-primary-fixed font-headline font-black text-4xl">
              10+
              <span className="block text-sm font-label font-bold uppercase tracking-tighter opacity-80">Years EXP</span>
</div>
</div>
</div>
<div className="w-full lg:w-7/12 order-1 lg:order-2 flex flex-col justify-center space-y-10">
<div>
<h2 className="text-5xl font-headline font-bold leading-tight">I bridge the gap between complex logic and <span className="text-tertiary">human experience.</span></h2>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-body text-on-surface-variant">
<p className="leading-relaxed">
              My approach is architectural. I don't just write code; I design systems that are scalable, maintainable, and inherently intuitive. Every pixel is intentional, and every function is optimized for peak performance.
            </p>
<p className="leading-relaxed">
              Based in the intersection of design and data, I've spent a decade refining my craft across fintech, deep-tech startups, and creative agencies, bringing a unique editorial eye to technical challenges.
            </p>
</div>
<div className="flex gap-12 pt-4">
<div>
<div className="text-3xl font-headline font-bold text-primary">50+</div>
<div className="text-sm font-label text-on-surface-variant uppercase tracking-widest">Projects Shipped</div>
</div>
<div>
<div className="text-3xl font-headline font-bold text-secondary">15k</div>
<div className="text-sm font-label text-on-surface-variant uppercase tracking-widest">Commits Made</div>
</div>
<div>
<div className="text-3xl font-headline font-bold text-tertiary">100%</div>
<div className="text-sm font-label text-on-surface-variant uppercase tracking-widest">Client Success</div>
</div>
</div>
</div>
</div>
</section>

    </>
  );
};

export default HeroSection;
