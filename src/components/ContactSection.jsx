import React from 'react';

const ContactSection = () => {
  return (
    <>
      
{/* Hero Section: Intentional Asymmetry */}
<section className="mb-24 md:mb-32">
<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
<div className="lg:col-span-8">
<span className="font-label text-secondary uppercase tracking-[0.2em] text-sm mb-4 block">Availability: Q4 2024</span>
<h1 className="font-headline text-6xl md:text-8xl font-bold tracking-tighter leading-[0.9] text-on-surface mb-8">
                        Let's Build <br/>
<span className="text-primary italic">Something</span> Together.
                    </h1>
<p className="font-body text-xl text-on-surface-variant max-w-xl leading-relaxed">
                        Currently seeking high-impact collaborations. Whether it's a zero-to-one startup or scaling a complex enterprise architecture, I'm ready to ship.
                    </p>
</div>
<div className="lg:col-span-4 hidden lg:flex justify-end">
<div className="relative w-48 h-48 rounded-full border border-outline-variant/30 flex items-center justify-center animate-spin-slow">
<svg className="absolute w-full h-full p-4" viewBox="0 0 100 100">
<path d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" id="circlePath"></path>
<text className="text-[8px] font-label fill-on-surface-variant uppercase tracking-widest">
<textPath xlinkHref="#circlePath">
                                    Engineering Precision • Aesthetic Excellence • Scalable Code •
                                </textPath>
</text>
</svg>
<span className="material-symbols-outlined text-4xl text-primary">terminal</span>
</div>
</div>
</div>
</section>
{/* Main Content: Bento Grid Contact Layout */}
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
{/* Contact Form Block */}
<div className="lg:col-span-7 bg-surface-container-low rounded-xl p-8 md:p-12 relative overflow-hidden group">
<div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full -mr-16 -mt-16"></div>
<h2 className="font-headline text-3xl font-bold mb-10 text-on-surface">Transmission</h2>
<form className="space-y-8">
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="space-y-2 group/input">
<label className="font-label text-sm text-on-surface-variant group-focus-within/input:text-secondary transition-colors">Project Name / Identity</label>
<input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 font-body text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/30 custom-ease" placeholder="John Doe" type="text"/>
</div>
<div className="space-y-2 group/input">
<label className="font-label text-sm text-on-surface-variant group-focus-within/input:text-secondary transition-colors">Digital Address</label>
<input className="w-full bg-surface-container-lowest border-none rounded-lg p-4 font-body text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/30 custom-ease" placeholder="hello@example.com" type="email"/>
</div>
</div>
<div className="space-y-2 group/input">
<label className="font-label text-sm text-on-surface-variant group-focus-within/input:text-secondary transition-colors">The Brief</label>
<textarea className="w-full bg-surface-container-lowest border-none rounded-lg p-4 font-body text-on-surface focus:ring-2 focus:ring-primary/20 placeholder:text-on-surface-variant/30 resize-none custom-ease" placeholder="Describe the architectural challenge..." rows="5"></textarea>
</div>
<div className="pt-4">
<button className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-primary to-primary-dim px-8 py-4 rounded-full text-on-primary-fixed font-headline font-bold text-lg kinetic-shadow custom-ease hover:scale-105 active:scale-95" type="submit">
                            Initiate Sequence
                            <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">send</span>
</button>
</div>
</form>
</div>
{/* Sidebar Info Blocks */}
<div className="lg:col-span-5 flex flex-col gap-8">
{/* Direct Contact Card */}
<div className="bg-surface-container rounded-xl p-8 kinetic-shadow border border-outline-variant/10 group hover:border-primary/30 transition-colors custom-ease">
<h3 className="font-label text-xs uppercase tracking-widest text-on-surface-variant mb-6">Direct Line</h3>
<div className="flex items-center justify-between gap-4 p-4 bg-surface-container-lowest rounded-lg">
<div className="truncate">
<span className="font-headline text-lg font-bold text-on-surface">hello@codeandcraft.dev</span>
</div>
<button className="bg-surface-container-high p-2 rounded-lg text-primary hover:text-secondary hover:bg-surface-bright transition-all" title="Copy Email">
<span className="material-symbols-outlined text-xl">content_copy</span>
</button>
</div>
</div>
{/* Social/Platform Bento */}
<div className="grid grid-cols-2 gap-4">
<a className="bg-surface-container rounded-xl p-8 group hover:bg-surface-container-high custom-ease transition-all border border-transparent hover:border-outline-variant/50" href="#">
<span className="material-symbols-outlined text-3xl text-secondary mb-4">terminal</span>
<div className="font-headline font-bold text-lg">GitHub</div>
<div className="font-label text-xs text-on-surface-variant">Source &amp; Repos</div>
</a>
<a className="bg-surface-container rounded-xl p-8 group hover:bg-surface-container-high custom-ease transition-all border border-transparent hover:border-outline-variant/50" href="#">
<span className="material-symbols-outlined text-3xl text-primary mb-4">work</span>
<div className="font-headline font-bold text-lg">LinkedIn</div>
<div className="font-label text-xs text-on-surface-variant">Professional Network</div>
</a>
</div>
{/* Status Card */}
<div className="glass-card rounded-xl p-8 border border-outline-variant/20 relative overflow-hidden">
<div className="flex items-start gap-4">
<div className="w-3 h-3 rounded-full bg-secondary animate-pulse mt-1.5"></div>
<div>
<p className="font-body text-on-surface leading-relaxed mb-4">
                                Currently focusing on <span className="text-tertiary">Rust WASM</span> and <span className="text-secondary">Distributed Systems</span> projects. Open to architectural consulting.
                            </p>
<div className="flex gap-2">
<span className="px-2 py-1 rounded bg-surface-container-highest text-[10px] font-label uppercase text-on-surface-variant tracking-wider">Berlin, DE</span>
<span className="px-2 py-1 rounded bg-surface-container-highest text-[10px] font-label uppercase text-on-surface-variant tracking-wider">Remote OK</span>
</div>
</div>
</div>
<div className="absolute -bottom-12 -right-12 opacity-5">
<span className="material-symbols-outlined text-[160px]" style={{ fontVariationSettings: "'FILL' 1" }}>language</span>
</div>
</div>
</div>
</div>
{/* Secondary CTA: Social Proof */}
<section className="mt-32 pt-20 border-t border-outline-variant/10">
<div className="text-center max-w-full mx-auto">
<h3 className="font-headline text-2xl font-bold mb-4">Not ready for a briefing?</h3>
<p className="font-body text-on-surface-variant mb-8">Follow the build logs and design explorations on my creative social channels.</p>
<div className="flex justify-center gap-6">
<a className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container hover:text-secondary transition-all" href="#">
<span className="material-symbols-outlined">share</span>
</a>
<a className="w-12 h-12 flex items-center justify-center rounded-full bg-surface-container hover:text-primary transition-all" href="#">
<span className="material-symbols-outlined">code</span>
</a>
</div>
</div>
</section>

    </>
  );
};

export default ContactSection;
