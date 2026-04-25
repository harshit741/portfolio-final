import React from 'react';

const ProjectsSection = () => {
  return (
    <>
      
{/* Hero Section: Featured Projects Slideshow */}
<section className="w-full px-8 mb-20">
<div className="relative group overflow-hidden rounded-xl bg-surface-container-low aspect-[21/9] flex items-center shadow-2xl">
<div className="absolute inset-0 opacity-40">
<img alt="Cybersecurity dashboard interface" className="w-full h-full object-cover" data-alt="High tech dark cybersecurity dashboard visualization" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBNmAHC_VuaJHeuVysPwIdm7f5gagwxkS0qZhTsTjtbRrtMulFSOlnhu1sct7PoA1Rau0FEkbNugqGF_sijzDmzgvCCIUnttsPCCdfuOUgc5hMd2SRblnac6xYYJv44RBwiD96y6sElRsFKYqofDyGlK8vsB0bQaIQOOqlyCg_lrhocPq4NaJGlmBRC_havYmv0YsbM2QatgJjut2ogCifjGDMjyiSUNEwL4mTyCLrLzJ4mRI7ylhTgMqebvHNdae8Dnf4j4CbFhUxF"/>
<div className="absolute inset-0 bg-gradient-to-r from-surface via-surface/40 to-transparent"></div>
</div>
<div className="relative z-10 px-12 max-w-full">
<span className="inline-block px-3 py-1 bg-secondary/10 text-secondary border border-secondary/20 rounded-full font-label text-xs font-bold mb-4">Featured Project</span>
<h1 className="text-5xl md:text-7xl font-headline font-black text-on-surface tracking-tighter leading-none mb-6">
                        NEURAL<br/><span className="text-primary">ARCHITECT</span>
</h1>
<p className="text-lg text-on-surface-variant leading-relaxed mb-8">
                        An AI-driven design system generator that bridges the gap between Figma variables and production-ready Tailwind CSS.
                    </p>
<div className="flex gap-4">
<button className="bg-primary text-on-primary px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-primary-dim transition-colors">
                            View Case Study <span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
<button className="border border-outline-variant text-on-surface px-8 py-3 rounded-full font-bold hover:bg-on-surface/5 transition-colors">
                            Live Demo
                        </button>
</div>
</div>
{/* Carousel Controls */}
<div className="absolute bottom-8 right-12 flex gap-4">
<button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all duration-300">
<span className="material-symbols-outlined">chevron_left</span>
</button>
<button className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all duration-300">
<span className="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</section>
{/* Project Filtering & Grid */}
<section className="w-full px-8">
<div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
<div>
<h2 className="text-4xl font-headline font-bold tracking-tight text-on-surface mb-2">Build Log</h2>
<p className="text-on-surface-variant font-body">Exploring the intersection of performance and aesthetics.</p>
</div>
<div className="flex p-1 bg-surface-container-high rounded-full font-label text-sm font-semibold">
<button className="px-6 py-2 rounded-full bg-primary text-on-primary shadow-lg transition-all duration-300">All Work</button>
<button className="px-6 py-2 rounded-full text-on-surface-variant hover:text-on-surface transition-colors">Web</button>
<button className="px-6 py-2 rounded-full text-on-surface-variant hover:text-on-surface transition-colors">Mobile</button>
<button className="px-6 py-2 rounded-full text-on-surface-variant hover:text-on-surface transition-colors">Backend</button>
</div>
</div>
{/* Bento Grid of Projects */}
<div className="grid grid-cols-1 md:grid-cols-12 gap-6">
{/* Large Card */}
<div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-low transition-all duration-500 hover:bg-surface-container-highest">
<div className="aspect-video overflow-hidden">
<img alt="Abstract 3D data visualization" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Cyber blue 3D data visualization network" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlk_kbvgpKZDNonMAyKWSaKvPWNkZS6M4C7e9cWNLrzxvFRPf2H6fBQQVfEc81nDF0EiYeiJbfPprivG0vPxxG5uPoRZvNsAMv2Ac_IVnJfzxaPasiTEu8Glcyo1-znQho09BoA_2k9Ir0yE27oEMR3-NT6qhELvUq5wuw_sez6ewNPzuQFO4FO8eKwJ-1A6UcUbveb9U9cznNwHZSa_VWkehJ4Xu244NjBCC-GPPbs4u_gmuf43lbraoBum3E95PWmXkBezTY0HCn"/>
</div>
<div className="p-8">
<div className="flex justify-between items-start mb-4">
<div>
<h3 className="text-2xl font-headline font-bold text-on-surface">Vortex Engine</h3>
<p className="text-secondary font-label text-sm font-bold uppercase tracking-widest mt-1">Web Platform • Realtime WebGL</p>
</div>
<div className="flex gap-2">
<span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-mono">React</span>
<span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-md text-xs font-mono">Three.js</span>
</div>
</div>
<p className="text-on-surface-variant leading-relaxed max-w-xl">
                            A high-performance rendering engine built for the browser, enabling 60fps data visualizations with over 1M active nodes.
                        </p>
</div>
{/* Hover Detail Overlay (Simplified for CSS-only interaction) */}
<div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
<div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-on-primary">
<span className="material-symbols-outlined">north_east</span>
</div>
</div>
</div>
{/* Small Card */}
<div className="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container-low transition-all duration-500 hover:bg-surface-container-highest">
<div className="aspect-square overflow-hidden">
<img alt="Clean code on dark screen" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Monospaced code snippet on a dark editor" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAPyeS5W33e9u76oUnY3ovP1L7WUhZxP_H1TYE4fcUzOO87sWvaE6TkMFsDS5BT4JrGeAO7PSeeID_V-0zupYgtq6WZrJaQ28TMgvuiBjQuClPzGd0Z0m4-yiVYb-rq0fpPrNOw5XBp0X1P7AEBd67bjvNJdAnH3Oe1bt5hEmFN35F4b6mklZo_NG2SrdBW0Bg7qTISRCUT4dhTP4HnAVhjc4VWjtOXSUVMiJaC7tZILOrESVOtrwJwvn_u6N3gkURdud6Qac96UYIv"/>
</div>
<div className="p-6">
<h3 className="text-xl font-headline font-bold text-on-surface">Core CLI</h3>
<p className="text-secondary font-label text-xs font-bold uppercase tracking-widest mt-1 mb-4">Backend • Go</p>
<p className="text-on-surface-variant text-sm leading-relaxed">
                            A lightning-fast command line interface for managing distributed microservices via Kubernetes.
                        </p>
</div>
<div className="absolute inset-x-0 bottom-0 h-1 bg-secondary opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
</div>
{/* Medium Card 1 */}
<div className="md:col-span-4 group relative overflow-hidden rounded-xl bg-surface-container-low transition-all duration-500 hover:bg-surface-container-highest">
<div className="aspect-[4/3] overflow-hidden">
<img alt="Mobile app interface design" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Modern glassmorphism mobile app UI design" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIurpCXabS3uEIYT9R7zp4HouIbOwaqaDQOzcveIQjYPkqhH9TTBuMd2dHHlPbT5DtGbrqKG9cX0V1YV7HyPeyScpZG_Upy2oecJ4NZHvXyp_DMbglSucP4Eh1OnsM6DW9lt3qUDj7gzSyc2HJUBV5pEFG2DtPQ15iwLRSv0_pEdLuUeccKVivQKCkXUsW_VqOIWd2mPzbh4V7Ptxncv0_I3Uq83b4xTTnI_n8Ul77VrmkB-G-t3rKvdCC2zGGK4ipBMCiTLP5_H_A"/>
</div>
<div className="p-6">
<h3 className="text-xl font-headline font-bold text-on-surface">Zenith Mobile</h3>
<p className="text-secondary font-label text-xs font-bold uppercase tracking-widest mt-1 mb-4">Mobile • Flutter</p>
<p className="text-on-surface-variant text-sm leading-relaxed">
                            Wellness tracking app with smooth 120Hz animations and offline-first architecture.
                        </p>
</div>
</div>
{/* Medium Card 2 */}
<div className="md:col-span-8 group relative overflow-hidden rounded-xl bg-surface-container-low transition-all duration-500 hover:bg-surface-container-highest">
<div className="grid grid-cols-1 md:grid-cols-2 h-full">
<div className="p-8 flex flex-col justify-center">
<h3 className="text-2xl font-headline font-bold text-on-surface">Vault Protocol</h3>
<p className="text-secondary font-label text-sm font-bold uppercase tracking-widest mt-1 mb-6">Security • Node.js</p>
<p className="text-on-surface-variant leading-relaxed mb-6">
                                End-to-end encrypted file sharing system utilizing decentralized storage nodes and Zero-Knowledge Proofs.
                            </p>
<div className="flex gap-3">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>dataset</span>
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>key</span>
</div>
</div>
<div className="overflow-hidden relative">
<img alt="Server room blue lights" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Dark data center server racks blue lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSUWoR96-IT5CrNnes3AV4T64Gv4NyQ7d4l10a7d0ZJhFgOEnQE84qPJ3xGuVgepc7wGmK0RFgtwV6vW70pysFDo3-72CNPmV_lwevNKDLbx89zdJBLCCe4Y1Lan0d_k9zoKUlMoWIoYqi0L5CZAtFEdMDV8ytccth3Q7gBjdZPGX7XDH51I8qgM1iENHw6tI0mbYxzjSWiFUoLTD3RvYkDD1PlA_rxtsxtKobUNlByud4snXjus9RvVJlJiNiiGuY9OpFMXmYV1s3"/>
<div className="absolute inset-0 bg-gradient-to-l from-transparent to-surface-container-low"></div>
</div>
</div>
</div>
</div>
</section>
{/* CTA Section */}
<section className="w-full px-8 mt-32 text-center">
<div className="bg-surface-container-high rounded-3xl p-16 relative overflow-hidden">
{/* Background Glow */}
<div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/20 blur-[120px]"></div>
<h2 className="text-4xl md:text-5xl font-headline font-black text-on-surface mb-6">Have a project in mind?</h2>
<p className="text-on-surface-variant max-w-lg mx-auto mb-10 text-lg">
                    I'm currently available for freelance work and full-time opportunities. Let's build something extraordinary.
                </p>
<div className="flex flex-col md:flex-row gap-4 justify-center">
<button className="bg-primary text-on-primary px-10 py-4 rounded-full font-bold text-lg hover:bg-primary-dim transition-all active:scale-95">Get In Touch</button>
<button className="border border-outline-variant text-on-surface px-10 py-4 rounded-full font-bold text-lg hover:bg-on-surface/5 transition-all">View Github</button>
</div>
</div>
</section>

    </>
  );
};

export default ProjectsSection;
