import {useEffect, useState} from 'react';
import {ALL_POSTS, type BlogPost} from './data/posts';
import {GUIDE_STEPS} from './data/guides';
import {Navbar} from './components/Navbar';
import {HeroSection} from './components/HeroSection';
import {FeaturesSection} from './components/FeaturesSection';
import {TemplateGallerySection} from './components/TemplateGallerySection';
import {UserGuideSection} from './components/UserGuideSection';
import {PricingSection} from './components/PricingSection';
import {BlogSection} from './components/BlogSection';
import {DownloadSupportFooter} from './components/DownloadSupportFooter';
import {MarkdownPostModal} from './components/MarkdownPostModal';
import {SearchModal} from './components/SearchModal';
import {FloatingContactButtons} from './components/FloatingContactButtons';
import {ZaloQrModal} from './components/ZaloQrModal';

export default function App() {
  const [activeGuideId, setActiveGuideId] = useState<string>(
    GUIDE_STEPS[0]?.id ?? '',
  );
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [postHighlightQuery, setPostHighlightQuery] = useState<string | undefined>(
    undefined,
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isZaloOpen, setIsZaloOpen] = useState(false);
  const [selectedPlanNotice, setSelectedPlanNotice] = useState<string | null>(
    null,
  );

  // Global Ctrl+K / Cmd+K shortcut for internal Markdown search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenPost = (post: BlogPost, highlight?: string) => {
    setActivePost(post);
    setPostHighlightQuery(highlight);
  };

  const handleOpenPostBySlug = (slug: string) => {
    const found = ALL_POSTS.find((p) => p.frontmatter.slug === slug);
    if (found) {
      handleOpenPost(found);
    }
  };

  const handleSelectGuideAndScroll = (guideId: string) => {
    setActiveGuideId(guideId);
    const el = document.getElementById('huong-dan');
    el?.scrollIntoView({behavior: 'smooth'});
  };

  const handleSelectPlan = (planLabel: string) => {
    setSelectedPlanNotice(planLabel);
    const el = document.getElementById('tai-ve');
    el?.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#1A1815]">
      <Navbar />

      <main>
        <HeroSection onOpenSearch={() => setIsSearchOpen(true)} />
        <FeaturesSection />
        <TemplateGallerySection />
        <UserGuideSection
          activeGuideId={activeGuideId}
          onSelectGuide={setActiveGuideId}
          onOpenPostBySlug={handleOpenPostBySlug}
        />
        <PricingSection onSelectPlan={handleSelectPlan} />
        <BlogSection
          onOpenPost={handleOpenPost}
          onSelectGuideFromSearch={handleSelectGuideAndScroll}
        />
        <DownloadSupportFooter
          selectedPlanNotice={selectedPlanNotice}
          onOpenZalo={() => setIsZaloOpen(true)}
        />
      </main>

      <MarkdownPostModal
        post={activePost}
        highlightQuery={postHighlightQuery}
        onClose={() => {
          setActivePost(null);
          setPostHighlightQuery(undefined);
        }}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectPost={handleOpenPost}
        onSelectGuide={handleSelectGuideAndScroll}
      />

      <FloatingContactButtons />

      <ZaloQrModal
        isOpen={isZaloOpen}
        onClose={() => setIsZaloOpen(false)}
      />
    </div>
  );
}
