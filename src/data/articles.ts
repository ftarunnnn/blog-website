export interface Article {
  id: string;
  title: string;
  description: string;
  content: string; // contains H2 elements for the Table of Contents
  image: string;
  category: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  readTime: string;
  date: string;
  isTrending?: boolean;
  isFeatured?: boolean;
}

export const articles: Article[] = [
  {
    id: "restoring-focus-in-distracted-age",
    title: "Restoring Focus: The Subtle Art of Editorial Slow Living",
    description: "In an era dominated by micro-content and infinite scrolls, we explore the resurgence of deep reading and why long-form essays are returning to cultural prominence.",
    image: "https://images.unsplash.com/photo-1506880018603-83d5b814b5a6?auto=format&fit=crop&w=1200&q=80",
    category: "Culture",
    author: {
      name: "Evelyn Thorne",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      role: "Senior Cultural Editor"
    },
    readTime: "8 min read",
    date: "Aug 5, 2026",
    isFeatured: true,
    content: `
      <p class="lead">The modern attention span is under constant siege. Notification banners, algorithmic feeds, and sensory overload have transformed how we consume written words. Yet, beneath the digital noise, a quiet revolution is taking place.</p>
      
      <h2>The Crisis of the Infinite Scroll</h2>
      <p>For the past decade, digital platforms have prioritized engagement over substance. The result has been the fragmentation of human thought. Readers are increasingly finding themselves exhausted by clickbait headers and short-lived controversies, leading to a profound desire for slow, high-quality narratives.</p>
      <p>This fatigue is not merely psychological; it is neurological. Continuous multitasking and short-form intake train our brains to anticipate constant feedback loops, eroding our capacity for deep, analytical comprehension.</p>

      <h2>The Case for Slow Journalism</h2>
      <p>Slow journalism represents a deliberate counter-movement. Much like the slow food movement refutes fast food, slow writing honors context, meticulous research, and narrative craftsmanship. It demands that we step away from immediate reactions and instead consider the broader, historical contexts of current events.</p>
      <blockquote>"Writing slowly is not a limitation; it is an act of resistance. It allows for the depth that instant opinions can never provide."</blockquote>
      <p>By engaging with articles that take longer to read, we actively rebuild our attention span. Studies suggest that immersive, uninterrupted reading lowers stress, fosters deep empathy, and boosts analytical critical thinking skills.</p>

      <h2>Designing for Intention and Space</h2>
      <p>Creating a slow reading experience is as much about layout as it is about syntax. Platforms must eschew flashing ads and pop-ups in favor of editorial whitespace, readable typography, and structured content. When we allow words space to breathe, we afford readers the mental clarity required to absorb them.</p>
      <p>Typography plays a critical role here. Serif typefaces like Playfair Display and Cormorant Garamond are not just aesthetically pleasing; they establish an environment of intellectual gravity and tradition, guiding the eye gently along long passages of text.</p>

      <h2>Embracing the Renaissance of Long-form</h2>
      <p>As we look to the future, the popularity of independent newsletters and high-end digital journals shows that audiences are willing to pay for quality. The demand for substance over sensationalism is growing, proving that when articles are crafted with intention, readers will give them their full attention.</p>
    `
  },
  {
    id: "future-of-human-centric-design",
    title: "Designing for Humans: The Ethics of Calm Technology",
    description: "Technology should fit into our lives, not demand our constant attention. We discuss the key principles of calm design and human-centric experiences.",
    image: "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80",
    category: "Design",
    author: {
      name: "Marcus Vance",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      role: "Lead Design Strategist"
    },
    readTime: "6 min read",
    date: "Aug 3, 2026",
    isTrending: true,
    content: `
      <p class="lead">Technology should require the minimum amount of our attention and should deliver the maximum amount of utility. This core principle, coined as 'Calm Technology', is more relevant today than ever before.</p>
      
      <h2>What is Calm Technology?</h2>
      <p>Calm technology is design that respects human attention limits. In the modern workspace, devices constantly compete for our eyes and ears. Calm design principles dictate that technology should remain in the periphery of our attention most of the time, moving to the center only when absolutely necessary.</p>
      
      <h2>The Core Principles</h2>
      <p>Designing calm tech requires adhering to several rules. First, information should be accessible without forcing active concentration. Second, the tech must create feelings of safety and empowerment rather than anxiety and reliance. Finally, it should leverage the periphery of human senses, such as subtle haptic or ambient light signals.</p>

      <h2>Designing the Invisible Interface</h2>
      <p>The ultimate goal is invisible design. This doesn't mean screens disappear, but that the friction of interaction vanishes. When interfaces anticipate user needs and blend seamlessly into the physical environment, we can focus on human connection rather than configuring settings.</p>
    `
  },
  {
    id: "minimalist-workspaces-productivity",
    title: "Architectures of Work: Minimalist Spaces and Creative Output",
    description: "Does a clean desk really lead to a clean mind? A look into the architectural and psychological impacts of physical environments on creativity.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
    category: "Design",
    author: {
      name: "Sarah Chen",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      role: "Space & Workspace Researcher"
    },
    readTime: "5 min read",
    date: "Aug 1, 2026",
    isTrending: true,
    content: `
      <p class="lead">Our physical surroundings shape our thoughts. We examine the aesthetic of minimalism in modern offices and how it correlates with deep intellectual productivity.</p>
      
      <h2>Cognitive Load and Clutter</h2>
      <p>Scientific research has repeatedly shown that visual clutter competes for our brain's processing capacity. By simplifying our physical workspace, we reduce the extraneous cognitive load, freeing up mental resources for complex problem-solving and creative synthesis.</p>

      <h2>The Geometry of Focus</h2>
      <p>High ceilings, natural lighting, and stone surfaces promote a sense of openness. Modern studios are transitioning away from dark cubicles toward open, light-filled rooms that draw inspiration from gallery layouts. This architectural style inspires expansive thinking.</p>
    `
  },
  {
    id: "generative-ai-creative-partner",
    title: "AI as a Muse: The Hybrid Future of Creative Writing",
    description: "Beyond automation, generative models are acting as collaborative partners. Authors share their workflows on co-writing with artificial intelligence.",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
    category: "Tech",
    author: {
      name: "Julian Alvarez",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      role: "Technology Critic"
    },
    readTime: "7 min read",
    date: "Jul 28, 2026",
    isTrending: true,
    content: `
      <p class="lead">Artificial intelligence is changing the craft of writing. Far from replacing the human author, generative models are establishing themselves as invaluable tools for brainstorming, refining prose, and breaking through writer's block.</p>

      <h2>Co-authoring with Algorithms</h2>
      <p>Writers are using large language models to construct character archetypes, brainstorm plot twists, and draft descriptions of fictional worlds. The relationship is conversational, acting as a sounding board that responds instantly with various creative routes.</p>

      <h2>The Question of Authenticity</h2>
      <p>If an algorithm refines a sentence, is the final prose still human? This philosophical challenge is redefining the boundaries of intellectual property and original authorship, prompting writers to focus on editing, curation, and voice as their primary value.</p>
    `
  },
  {
    id: "economics-of-independent-publishing",
    title: "The Creator Economy: The Economics of Niche Publishing",
    description: "An analysis of how modern subscription models and direct-to-reader platforms have enabled a new class of sustainable independent writers.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    category: "Business",
    author: {
      name: "Clara Jenkins",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
      role: "Financial Journalist"
    },
    readTime: "9 min read",
    date: "Jul 24, 2026",
    content: `
      <p class="lead">Monetizing digital writing has long been difficult, relying on cheap click-driven advertising. However, direct-to-reader subscription platforms are proving that quality can be a viable business model.</p>

      <h2>The Power of 1,000 True Fans</h2>
      <p>Kevin Kelly's famous thesis has found its perfect application in modern newsletter platforms. Writers do not need millions of casual views to make a living; they need a few thousand dedicated patrons willing to fund high-level research and criticism.</p>

      <h2>Sustainable Independence</h2>
      <p>This subscription model gives writers the independence to focus on topics that matter to their audience rather than churning out SEO-optimized fluff. The result is a richer, more diverse intellectual landscape that values reader trust above all else.</p>
    `
  },
  {
    id: "the-psychology-of-analog-mediums",
    title: "Why Paper Persists: The Tactile Appeal of Analog Media",
    description: "Despite the efficiency of digital screens, physical magazines and notebooks continue to thrive. We investigate the psychology behind tactile interactions.",
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80",
    category: "Culture",
    author: {
      name: "Evelyn Thorne",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      role: "Senior Cultural Editor"
    },
    readTime: "6 min read",
    date: "Jul 18, 2026",
    content: `
      <p class="lead">The death of print has been predicted for decades, yet analog print design remains a mark of quality. We explore why the physical touch of paper is irreplaceable.</p>

      <h2>The Tactile Memory of Reading</h2>
      <p>Our brains associate physical markers with information. The thickness of a page, the feel of the paper texture, and the layout structure provide spatial landmarks that help us retain and recall narrative paths. Digital scrolling lacks these tactile coordinates, which makes reading recall poorer.</p>

      <h2>Digital Detox and the Screen Fatigue</h2>
      <p>As screens take over every hour of our professional lives, picking up a physical book or magazine is an escape. It represents a clean boundary, a physical environment free from incoming text threads, updates, and battery levels.</p>
    `
  }
];

export const categories = ["All", "Design", "Tech", "Culture", "Business"];
