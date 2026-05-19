export interface NoteSection {
  heading: string
  paragraphs: Array<string>
  bullets?: Array<string>
}

export interface NoteEntry {
  slug: string
  title: string
  excerpt: string
  tag: string
  sections: NoteSection[]
}

export const notes: NoteEntry[] = [
  {
    slug: 'performance-matters',
    title: 'Why performance matters in modern apps',
    excerpt:
      'A short guide on how render speed, bundle size, and caching decisions impact user experience and retention.',
    tag: 'Performance',
    sections: [
      {
        heading: 'Why speed is a strategic requirement',
        paragraphs: [
          'Modern users expect interfaces to feel instant. According to Google, 53% of mobile site visits are abandoned if a page takes longer than three seconds to load, and every 100ms of delay can reduce conversion rates by up to 7%. Performance is not only a technical concern—it directly impacts engagement, revenue, and trust.',
          'Fast apps are perceived as higher quality and more credible. Research from the Nielsen Norman Group notes that users form an opinion of a page in 50 milliseconds. That means the first paint, responsiveness, and perceived speed are core elements of product success.',
        ],
      },
      {
        heading: 'The right metrics to optimize',
        paragraphs: [
          'Focus on meaningful metrics rather than raw asset size. Largest Contentful Paint (LCP), First Input Delay (FID), and Cumulative Layout Shift (CLS) are the three metrics Google uses for Core Web Vitals, and they reveal the actual experience users feel on the page.',
          'A strong performance profile means shipping smaller bundles, prioritizing critical rendering paths, and delaying nonessential work. The most effective optimizations are often those that push useful content to the screen faster.',
        ],
      },
      {
        heading: 'Practical performance techniques',
        paragraphs: [
          'In a modern stack, the easiest wins come from optimizing assets and reducing JavaScript overhead. Use code splitting, tree shaking, and lazy loading for routes and noncritical components. Preload essential fonts and prioritize above-the-fold images with responsive `srcset` and modern formats like WebP.',
        ],
        bullets: [
          'Serve images in modern formats and use `loading="lazy"` for offscreen media.',
          'Use HTTP caching, service workers, and CDN edge delivery for static assets.',
          'Minimize unused JavaScript and remove blocking CSS from the critical path.',
          'Prefer progressive hydration or incremental rendering for large page shells.',
        ],
      },
      {
        heading: 'Make performance part of the workflow',
        paragraphs: [
          'A performant app requires ongoing measurement. Integrate Lighthouse, WebPageTest, and field metrics into the release pipeline to catch regressions early. When optimization becomes part of the development process, teams avoid the “rewrite later” trap and keep user experience consistent.',
          'As one performance principle states, "Speed is a feature." By building speed into architecture, design, and testing, you create products that feel polished and reliable from day one.',
        ],
      },
    ],
  },
  {
    slug: 'design-systems-scalable-interfaces',
    title: 'Design systems for scalable interfaces',
    excerpt:
      'How reusable components and consistent spacing reduce maintenance costs and keep products aligned.',
    tag: 'Design',
    sections: [
      {
        heading: 'Why design systems matter',
        paragraphs: [
          'Design systems are the connective tissue between product, design, and engineering. They create a shared language that ensures consistency across pages, features, and platforms. Teams that adopt a design system ship faster and maintain higher quality because they reuse proven patterns instead of recreating them each time.',
        ],
      },
      {
        heading: 'Core principles of a scalable system',
        paragraphs: [
          'A strong system begins with tokens, components, and documentation. Tokens capture color, typography, spacing, and motion. Components define behavior, accessibility, and responsiveness. Documentation explains when and how to use each pattern, which reduces friction for new team members and keeps the experience coherent.',
        ],
        bullets: [
          'Define visual tokens for color, font sizes, spacing, and elevation.',
          'Build components with clear APIs, sensible defaults, and accessible markup.',
          'Document usage examples, dos and don’ts, and responsive behavior.',
          'Version the system so teams can upgrade safely without breaking existing UI.',
        ],
      },
      {
        heading: 'Practical benefits for teams',
        paragraphs: [
          'When design systems are used consistently, the product feels more polished and less fragmented. Teams spend less time debating padding or button style, and more time solving actual user problems. As Brad Frost observes, “A design system is more than a pattern library; it is a living, evolving system of design principles and practices.”',
        ],
      },
    ],
  },
  {
    slug: 'building-accessible-forms',
    title: 'Building accessible forms',
    excerpt:
      'Best practices for form labels, validation feedback, keyboard navigation, and screen reader support.',
    tag: 'Accessibility',
    sections: [
      {
        heading: 'Form accessibility is non-negotiable',
        paragraphs: [
          'Forms are the primary conversion points for websites and apps. When they are inaccessible, users with disabilities cannot complete purchases, sign up, or submit requests. The W3C argues that forms should provide clear labels, instructions, and error handling so every user can interact successfully.',
        ],
      },
      {
        heading: 'Designing forms for everyone',
        paragraphs: [
          'The strongest accessible forms combine visual clarity with semantic HTML. Use `<label>` elements tied to inputs, provide descriptive helper text, and avoid relying solely on color to communicate state. Keyboard users should be able to navigate logically through fields, and screen reader users need explicit cues for required fields and validation errors.',
        ],
        bullets: [
          'Always pair inputs with labels, and use fieldsets/legends for grouped controls.',
          'Provide inline error messages and keep focus on the invalid field when submission fails.',
          'Use ARIA attributes only when native HTML cannot express the relationship clearly.',
          'Test with keyboard navigation and a screen reader to verify the experience end-to-end.',
        ],
      },
      {
        heading: 'A concise accessibility checklist',
        paragraphs: [
          'A useful checklist helps teams ship accessible forms reliably. Start with semantic HTML, add clear affordances, and validate the experience with real users. Simple improvements often have the biggest impact, such as placing labels above fields, exposing error details, and preserving user input after validation fails.',
        ],
      },
    ],
  },
]
