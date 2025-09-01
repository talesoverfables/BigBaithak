import React, { useState, useEffect } from 'react';

// Dark Mode Hook
const useDarkMode = () => {
  const [isDark, setIsDark] = useState(true); // Default to dark mode

  useEffect(() => {
    const savedMode = localStorage.getItem('darkMode');
    if (savedMode !== null) {
      setIsDark(JSON.parse(savedMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(isDark));
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  return [isDark, setIsDark];
};

// Dark Mode Toggle Component
const DarkModeToggle = ({ isDark, toggleDark }) => (
  <button
    onClick={toggleDark}
    className="p-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-heritage-gold hover:bg-white/20 transition-all duration-300 focus-ring"
    aria-label="Toggle dark mode"
  >
    {isDark ? (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
      </svg>
    ) : (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
        <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
      </svg>
    )}
  </button>
);

// Enhanced Decorative Elements
const FloatingOrb = ({ className = "", delay = "0s" }) => (
  <div 
    className={`absolute w-32 h-32 rounded-full bg-gradient-to-br from-heritage-gold/10 to-raga-coral/10 backdrop-blur-sm border border-white/5 ${className}`}
    style={{
      animation: `float 6s ease-in-out infinite`,
      animationDelay: delay
    }}
  />
);

const GeometricPattern = ({ className = "" }) => (
  <div className={`absolute ${className}`}>
    <svg width="200" height="200" viewBox="0 0 200 200" className="text-heritage-gold opacity-5">
      <defs>
        <pattern id="geometric" patternUnits="userSpaceOnUse" width="40" height="40">
          <circle cx="20" cy="20" r="2" fill="currentColor"/>
          <path d="M0 20 L20 0 L40 20 L20 40 Z" stroke="currentColor" strokeWidth="0.5" fill="none"/>
        </pattern>
      </defs>
      <rect width="200" height="200" fill="url(#geometric)"/>
    </svg>
  </div>
);

const WavePattern = ({ className = "" }) => (
  <div className={`absolute ${className}`}>
    <svg width="800" height="100" viewBox="0 0 800 100" className="text-heritage-gold opacity-8">
      <path 
        d="M0 50 Q200 20 400 50 T800 50" 
        stroke="currentColor" 
        strokeWidth="1" 
        fill="none"
        opacity="0.1"
      />
      <path 
        d="M0 60 Q200 30 400 60 T800 60" 
        stroke="currentColor" 
        strokeWidth="0.5" 
        fill="none"
        opacity="0.06"
      />
    </svg>
  </div>
);

// Component Primitives
const Container = ({ children, className = "" }) => (
  <div className={`max-w-7xl mx-auto px-4 md:px-6 ${className}`}>
    {children}
  </div>
);

const SectionTitle = ({ title, subtitle, className = "" }) => (
  <div className={`text-center mb-16 ${className}`}>
    <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-4 text-off-white dark:text-off-white leading-tight tracking-wide">
      {title}
    </h2>
    {subtitle && (
      <p className="text-lg md:text-xl text-off-white/80 dark:text-off-white/80 max-w-3xl mx-auto leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

const Card = ({ children, className = "", hover = true }) => (
  <div className={`
    bg-white/5 dark:bg-white/5 bg-opacity-80 border border-white/10 dark:border-white/10 rounded-2xl p-6 md:p-8 
    backdrop-blur-sm shadow-plum
    ${hover ? 'hover:translate-y-[-2px] transition-all duration-300' : ''}
    ${className}
    dark:bg-white/5 dark:border-white/10
    light:bg-neutral-ink/8 light:border-neutral-ink/15 light:shadow-lg
  `}>
    {children}
  </div>
);

const Button = ({ children, variant = "primary", size = "md", className = "", ...props }) => {
  const baseClasses = "font-medium rounded-xl transition-all duration-300 focus-ring relative overflow-hidden";
  
  const variants = {
    primary: "bg-raga-coral hover:bg-raga-coral/90 text-white dark:text-white shadow-lg hover:shadow-xl border border-raga-coral/20",
    secondary: "bg-heritage-gold hover:bg-heritage-gold/90 text-primary-deep-indigo dark:text-primary-deep-indigo shadow-lg hover:shadow-xl border border-heritage-gold/20",
    ghost: "bg-white/10 backdrop-blur-sm border border-white/20 text-off-white hover:bg-white/20 hover:border-white/30 dark:bg-white/10 dark:border-white/20 dark:text-off-white dark:hover:bg-white/20 light:bg-neutral-ink/10 light:border-neutral-ink/20 light:text-neutral-ink light:hover:bg-neutral-ink/20"
  };
  
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg"
  };

  return (
    <button 
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {variant === "primary" && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 translate-x-[-100%] hover:translate-x-[100%] transition-transform duration-700"></div>
      )}
    </button>
  );
};

// Decorative SVG Motifs
const MandalaCorner = ({ className = "" }) => (
  <div className={`absolute opacity-20 ${className}`} aria-hidden="true">
    <svg 
      width="120" 
      height="120" 
      viewBox="0 0 120 120" 
      className="text-heritage-gold"
      role="img"
      aria-label="Subtle mandala and instrument line art evoking Indian classical music"
    >
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <circle cx="60" cy="60" r="20"/>
        <circle cx="60" cy="60" r="40"/>
        <circle cx="60" cy="60" r="55"/>
        <path d="M60 5 L70 25 L60 60 L50 25 Z"/>
        <path d="M115 60 L95 70 L60 60 L95 50 Z"/>
        <path d="M60 115 L50 95 L60 60 L70 95 Z"/>
        <path d="M5 60 L25 50 L60 60 L25 70 Z"/>
      </g>
    </svg>
  </div>
);

const LandingSkeleton = () => {
  const [isDark, setIsDark] = useDarkMode();

  return (
    <div className={`${isDark ? 'dark' : ''} min-h-screen transition-colors duration-300`}>
      <div className="bg-primary-deep-indigo dark:bg-primary-deep-indigo text-off-white dark:text-off-white min-h-screen">
        {/* Enhanced Background Elements */}
        <div className="fixed inset-0 bg-raga-dawn dark:bg-raga-dawn"></div>
        <div className="fixed inset-0 mandala-pattern"></div>
        <div className="fixed inset-0 grain-overlay"></div>
        <div className="fixed inset-0 fabric-texture"></div>
        
        {/* Floating Creative Elements */}
        <FloatingOrb className="top-20 left-10" delay="0s" />
        <FloatingOrb className="top-40 right-20" delay="2s" />
        <FloatingOrb className="bottom-40 left-20" delay="4s" />
        <FloatingOrb className="bottom-20 right-10" delay="1s" />
        
        {/* Geometric Patterns */}
        <GeometricPattern className="top-0 left-1/4 opacity-30" />
        <GeometricPattern className="bottom-0 right-1/4 opacity-30 transform rotate-45" />
        
        {/* Wave Patterns */}
        <WavePattern className="top-1/3 left-0 opacity-60" />
        <WavePattern className="bottom-1/3 right-0 opacity-60 transform rotate-180" />
        
        {/* Enhanced Decorative Corner Motifs */}
        <MandalaCorner className="top-0 left-0 hidden md:block" />
        <MandalaCorner className="top-0 right-0 hidden md:block transform rotate-90" />
        <MandalaCorner className="bottom-0 left-0 hidden md:block transform rotate-270" />
        <MandalaCorner className="bottom-0 right-0 hidden md:block transform rotate-180" />

        {/* Navigation */}
        <nav className="sticky top-0 z-50 backdrop-blur-md bg-primary-deep-indigo/80 dark:bg-primary-deep-indigo/80 border-b border-white/10">
          <Container>
            <div className="flex items-center justify-between py-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-heritage-gold rounded-lg"></div>
                <span className="text-xl font-serif font-bold">BigBaithak</span>
              </div>
              
              <div className="hidden md:flex items-center space-x-8">
                <a href="#" className="text-off-white/80 hover:text-heritage-gold transition-colors focus-ring">Discover</a>
                <a href="#" className="text-off-white/80 hover:text-heritage-gold transition-colors focus-ring">Vision</a>
                <a href="#" className="text-off-white/80 hover:text-heritage-gold transition-colors focus-ring">Community</a>
                <a href="#" className="text-off-white/80 hover:text-heritage-gold transition-colors focus-ring">Join</a>
              </div>
              
              <div className="flex items-center space-x-4">
                <DarkModeToggle isDark={isDark} toggleDark={() => setIsDark(!isDark)} />
                <Button variant="ghost" size="sm">Sign In</Button>
                <Button variant="secondary" size="sm">Join Now</Button>
              </div>
            </div>
          </Container>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center py-20 overflow-hidden">
          {/* Enhanced Background Elements for Hero */}
          <div className="absolute inset-0 hero-mandala animate-gentle-wave"></div>
          <div className="absolute inset-0 warm-gradient-wash"></div>
          <div className="absolute inset-0 fabric-texture"></div>
          <div className="absolute top-0 right-0 w-32 h-96 sitar-silhouette opacity-30 animate-float"></div>
          <div className="absolute bottom-0 left-0 w-24 h-20 tabla-silhouette opacity-30 animate-float" style={{animationDelay: '3s'}}></div>
          
          {/* Additional Creative Elements */}
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-heritage-gold rounded-full animate-pulse-glow"></div>
          <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-heritage-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/6 w-1.5 h-1.5 bg-heritage-gold rounded-full animate-pulse-glow" style={{animationDelay: '2s'}}></div>
          
          <Container>
            <div className="text-center max-w-4xl mx-auto animate-fade-in-up relative z-10">
              <div className="text-heritage-gold dark:text-heritage-gold text-lg md:text-xl font-medium mb-4 tracking-wide">
                India's Classical Arts, One Home
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight tracking-wide text-off-white dark:text-off-white">
                Bringing Indian Classical Music to the Digital Era
              </h1>
              <p className="text-xl md:text-2xl text-off-white/90 dark:text-off-white/90 mb-8 leading-relaxed max-w-3xl mx-auto">
                Discover, connect, and celebrate timeless traditions — artists, audiences, and organizers together on a single platform.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
                <Button variant="ghost" size="lg" className="hover:scale-105 transition-transform">Join the Movement</Button>
                <Button variant="ghost" size="lg" className="hover:scale-105 transition-transform">Explore Events</Button>
              </div>
              <p className="text-sm text-off-white/70 dark:text-off-white/70 italic">
                Free listings for community concerts and baithaks.
              </p>
            </div>
          </Container>
        </section>

      {/* Problem/Solution Section */}
      <section className="relative py-20 md:py-28">
        {/* Subtle background elements */}
        <div className="absolute inset-0 warm-gradient-wash opacity-60"></div>
        <div className="absolute inset-0 fabric-texture"></div>
        <div className="absolute top-10 right-10 w-48 h-5 flute-silhouette opacity-20 transform -rotate-12"></div>
        <div className="absolute bottom-10 left-10 w-24 h-20 tabla-silhouette opacity-20"></div>
        
        <Container>
          <SectionTitle 
            title="The Challenge"
            subtitle="Talent is abundant, but discoverability isn't."
          />
          
          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            <Card className="text-center backdrop-blur-sm">
              <div className="w-16 h-16 bg-heritage-gold/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-heritage-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">For Artists</h3>
              <p className="text-off-white/80 leading-relaxed">
                Showcase your artistry, grow your audience, and unlock new opportunities.
              </p>
            </Card>
            
            <Card className="text-center backdrop-blur-sm">
              <div className="w-16 h-16 bg-raga-coral/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-raga-coral" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">For Audiences</h3>
              <p className="text-off-white/80 leading-relaxed">
                Never miss a mehfil. Find concerts, workshops, and new voices near you.
              </p>
            </Card>
            
            <Card className="text-center backdrop-blur-sm">
              <div className="w-16 h-16 bg-raag-mint/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <svg className="w-8 h-8 text-raag-mint" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
              </div>
              <h3 className="text-xl font-serif font-bold mb-4">For Organizers</h3>
              <p className="text-off-white/80 leading-relaxed">
                Promote baithaks without the hassle. Reach the right listeners faster.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Features - 5 Pillars */}
      <section className="relative py-20 md:py-28 bg-primary-royal-plum/30 temple-arch">
        {/* Background Elements for Features */}
        <div className="absolute inset-0 warm-gradient-wash"></div>
        <div className="absolute inset-0 fabric-texture"></div>
        <div className="absolute top-10 left-10 w-48 h-5 flute-silhouette opacity-20 transform rotate-12"></div>
        <div className="absolute bottom-10 right-10 w-24 h-20 tabla-silhouette opacity-20"></div>
        
        <Container>
          <SectionTitle 
            title="What You'll Find on BigBaithak"
          />
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 relative z-10">
            <Card>
              <h3 className="text-xl font-serif font-bold mb-4 text-heritage-gold">Discovery Hub</h3>
              <p className="text-off-white/80 leading-relaxed mb-4">
                A complete, community-first listing of classical events — from intimate baithaks to major festivals.
              </p>
              <div className="flex items-center text-heritage-gold text-sm font-medium">
                Learn More →
              </div>
            </Card>
            
            <Card>
              <h3 className="text-xl font-serif font-bold mb-4 text-heritage-gold">Marketing & Promotion</h3>
              <p className="text-off-white/80 leading-relaxed mb-4">
                No marketing degree required. Beautiful pages, smart sharing, and insights that actually help.
              </p>
              <div className="flex items-center text-heritage-gold text-sm font-medium">
                Learn More →
              </div>
            </Card>
            
            <Card>
              <h3 className="text-xl font-serif font-bold mb-4 text-heritage-gold">Monetization Enabler</h3>
              <p className="text-off-white/80 leading-relaxed mb-4">
                Workshops, ticketing, and supporter subscriptions built for emerging artists.
              </p>
              <div className="flex items-center text-heritage-gold text-sm font-medium">
                Learn More →
              </div>
            </Card>
            
            <Card>
              <h3 className="text-xl font-serif font-bold mb-4 text-heritage-gold">Collaboration Ecosystem</h3>
              <p className="text-off-white/80 leading-relaxed mb-4">
                Connect with accompanists, gurus, venues, and collaborators with ease.
              </p>
              <div className="flex items-center text-heritage-gold text-sm font-medium">
                Learn More →
              </div>
            </Card>
            
            <Card className="md:col-span-2 lg:col-span-1">
              <h3 className="text-xl font-serif font-bold mb-4 text-heritage-gold">Cultural Archive</h3>
              <p className="text-off-white/80 leading-relaxed mb-4">
                Celebrate diverse traditions — Hindustani, Carnatic, folk, and more — curated with care.
              </p>
              <div className="flex items-center text-heritage-gold text-sm font-medium">
                Learn More →
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* Vision & Impact - Stats */}
      <section className="relative py-20 md:py-28">
        {/* Starry night effect for Vision section */}
        <div className="absolute inset-0 starry-sparkle"></div>
        <div className="absolute inset-0 fabric-texture"></div>
        <div className="absolute top-0 left-0 w-32 h-96 sitar-silhouette opacity-20 transform -rotate-12"></div>
        
        <Container>
          <SectionTitle 
            title="Our Vision"
            subtitle="An inclusive, accessible space that strengthens India's classical music ecosystem — online and offline."
          />
          
          <div className="grid md:grid-cols-3 gap-8 mt-16 relative z-10">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-bold text-heritage-gold mb-2">1,000+</div>
              <div className="text-off-white/80">Artists</div>
              <div className="text-sm text-off-white/60 mt-1">Showcasing talent across generations</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-bold text-heritage-gold mb-2">500+</div>
              <div className="text-off-white/80">Events</div>
              <div className="text-sm text-off-white/60 mt-1">Local baithaks to grand sabhas</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-serif font-bold text-heritage-gold mb-2">Infinite</div>
              <div className="text-off-white/80">Possibilities</div>
              <div className="text-sm text-off-white/60 mt-1">Community, learning, and growth</div>
            </div>
          </div>
        </Container>
      </section>

      {/* Audience Segments */}
      <section className="relative py-20 md:py-28 bg-primary-royal-plum/20">
        {/* Warm atmosphere for Audience section */}
        <div className="absolute inset-0 warm-gradient-wash"></div>
        <div className="absolute inset-0 fabric-texture"></div>
        <div className="absolute inset-0 starry-sparkle opacity-30"></div>
        <div className="absolute top-0 right-20 w-24 h-20 tabla-silhouette opacity-15"></div>
        <div className="absolute bottom-0 left-20 w-32 h-96 sitar-silhouette opacity-15 transform rotate-12"></div>
        
        <Container>
          <SectionTitle 
            title="Made for Everyone in the Mehfil"
          />
          
          <div className="grid lg:grid-cols-3 gap-8 relative z-10">
            <Card className="text-center lg:text-left backdrop-blur-sm">
              <div className="w-20 h-20 bg-mehfil-sunset rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <svg className="w-10 h-10 text-deep-indigo" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Artists</h3>
              <p className="text-off-white/80 leading-relaxed mb-6">
                Digital presence without the overwhelm.
              </p>
              <Button variant="ghost">Explore Artist Tools</Button>
            </Card>
            
            <Card className="text-center lg:text-left backdrop-blur-sm">
              <div className="w-20 h-20 bg-mehfil-sunset rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <svg className="w-10 h-10 text-deep-indigo" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Audiences</h3>
              <p className="text-off-white/80 leading-relaxed mb-6">
                Find concerts, learn, and support your favorites.
              </p>
              <Button variant="ghost">Discover Events</Button>
            </Card>
            
            <Card className="text-center lg:text-left backdrop-blur-sm">
              <div className="w-20 h-20 bg-mehfil-sunset rounded-2xl flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <svg className="w-10 h-10 text-deep-indigo" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"/>
                </svg>
              </div>
              <h3 className="text-2xl font-serif font-bold mb-4">Organizers</h3>
              <p className="text-off-white/80 leading-relaxed mb-6">
                Promotion tools that respect your time and budget.
              </p>
              <Button variant="ghost">Start Organizing</Button>
            </Card>
          </div>
        </Container>
      </section>

      {/* Community/Collaboration */}
      <section className="relative py-20 md:py-28 temple-arch">
        {/* Musical staff and warm elements for Community */}
        <div className="absolute inset-0 musical-staff"></div>
        <div className="absolute inset-0 warm-gradient-wash"></div>
        <div className="absolute inset-0 fabric-texture"></div>
        <div className="absolute top-20 right-0 w-48 h-5 flute-silhouette opacity-25 transform rotate-6"></div>
        <div className="absolute bottom-20 left-0 w-48 h-5 flute-silhouette opacity-25 transform -rotate-6"></div>
        
        <Container>
          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold mb-6 leading-tight text-off-white dark:text-off-white">
                Grow Together
              </h2>
              <p className="text-lg text-off-white/80 dark:text-off-white/80 leading-relaxed mb-8">
                Forums, mentorships, and project spaces that bring artists, organizers, and rasikas closer.
              </p>
              <Button variant="ghost" size="lg">Join the Community</Button>
            </div>
            
            <div className="bg-white/5 rounded-2xl p-8 border border-white/10 backdrop-blur-sm hover:bg-white/10 transition-all duration-300">
              <div className="aspect-square bg-gradient-to-br from-heritage-gold/20 to-raga-coral/20 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <div className="text-6xl text-heritage-gold animate-pulse-glow">♪</div>
                <div className="absolute inset-0 starry-sparkle opacity-60 rounded-2xl"></div>
                {/* Additional decorative elements */}
                <div className="absolute top-2 right-2 w-1 h-1 bg-heritage-gold rounded-full animate-pulse-glow"></div>
                <div className="absolute bottom-3 left-3 w-0.5 h-0.5 bg-heritage-gold rounded-full animate-pulse-glow" style={{animationDelay: '1s'}}></div>
                <div className="absolute top-1/2 right-4 w-0.5 h-0.5 bg-heritage-gold rounded-full animate-pulse-glow" style={{animationDelay: '2s'}}></div>
              </div>
            </div>
          </div>
        </Container>
      </section>

        {/* Final CTA */}
        <section className="relative py-20 md:py-28 bg-mehfil-sunset">
          <Container>
            <div className="text-center max-w-4xl mx-auto">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6 leading-tight text-white dark:text-white">
                Be Part of the Movement
              </h2>
              <p className="text-xl md:text-2xl text-white/90 dark:text-white/90 mb-8 leading-relaxed">
                Join the platform shaping the future of Indian classical music.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="secondary" size="lg" className="text-lg px-12 py-4">
                  Sign Up Today
                </Button>
                <button className="text-lg px-12 py-4 bg-transparent border border-white/30 text-white hover:bg-white/20 font-medium rounded-xl transition-all duration-300 focus-ring">
                  List an Event
                </button>
              </div>
            </div>
          </Container>
        </section>      {/* Footer */}
      <footer className="relative py-16 bg-primary-deep-indigo border-t border-white/10">
        <Container>
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-heritage-gold rounded-lg"></div>
                <span className="text-xl font-serif font-bold">BigBaithak</span>
              </div>
              <p className="text-off-white/60 leading-relaxed">
                India's Classical Arts, One Home
              </p>
            </div>
            
            <div>
              <h4 className="font-serif font-bold mb-4">Platform</h4>
              <div className="space-y-2">
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Discover Events</a>
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Artist Profiles</a>
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Community</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif font-bold mb-4">Resources</h4>
              <div className="space-y-2">
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">About</a>
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Contact</a>
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Privacy</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-serif font-bold mb-4">Connect</h4>
              <div className="space-y-2">
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Newsletter</a>
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Social</a>
                <a href="#" className="block text-off-white/60 hover:text-heritage-gold transition-colors">Support</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 text-center">
            <div className="text-off-white/60 text-sm">
              © 2025 mybaithak.com — Celebrating Indian Classical Music.
            </div>
          </div>
        </Container>
      </footer>
    </div>
  </div>
);
};

export default LandingSkeleton;

