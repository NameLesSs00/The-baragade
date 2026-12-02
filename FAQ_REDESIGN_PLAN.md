# FAQ Section Redesign Plan - V3 Design Match

## Current State Analysis

### Current FAQ Implementation
**File:** `src/features/faq/components/faq-section.tsx`

**Current Structure:**
- Two-column grid layout (image left, content right)
- Large illustration image (`/FaqHome/imageForFaq.png`) with radial mask
- Background: `#F9FAF4` (light greenish)
- Orange accent color: `#F36F21`
- Animated accordion with Framer Motion
- API-driven questions with fallback to default translations

**Current Issues:**
- ❌ Has illustration image (not in V3 design)
- ❌ Uses old orange color (#F36F21 instead of #efa153)
- ❌ Two-column layout (should be simpler layout in V3)
- ❌ Current eyebrow: "FAQS" (should be "Good to know")
- ❌ Current heading: "Frequently Asked Questions" (should be "Before you set off.")

---

## V3 Design Specifications

### From HTML Design:
```html
<section class="section" id="faq">
  <div class="wrap faqwrap">
    <!-- Left Column: Intro -->
    <div>
      <div class="eyebrow">Good to know</div>
      <h2>Before you<br>set off.</h2>
      <p class="sub">Answers to the questions travellers often ask when planning their Hurghada holiday.</p>
      <a class="btn outline" href="#contact">Need more help? <span class="arrow">→</span></a>
    </div>
    
    <!-- Right Column: FAQ Items -->
    <div class="faqitems">
      <details open>
        <summary>How do I choose and book a tour?</summary>
        <p>Browse by activity, open a tour to see its details...</p>
      </details>
      <!-- More details elements -->
    </div>
  </div>
</section>
```

### V3 Design Specifications:

#### Layout
```css
.faqwrap {
  display: grid;
  grid-template-columns: .85fr 1.4fr;
  gap: 85px;
}

/* Mobile */
@media(max-width: 850px) {
  .faqwrap {
    grid-template-columns: 1fr;
    gap: 35px;
  }
}
```

#### Typography & Spacing
```css
.eyebrow {
  font-size: 12px;
  letter-spacing: .19em;
  text-transform: uppercase;
  font-weight: 800;
  color: var(--teal); /* #075c61 */
}

.eyebrow:before {
  content: '';
  width: 24px;
  height: 2px;
  background: var(--orange); /* #ef9a45 → #efa153 */
}

h2 {
  font-size: clamp(32px, 3.3vw, 48px);
  line-height: 1.16;
  letter-spacing: -.045em;
  font-weight: 800;
}

.sub {
  color: var(--muted); /* #5a6e70 */
  max-width: 620px;
  margin-top: 15px;
  font-size: 17px;
}
```

#### FAQ Items (Native HTML Details/Summary)
```css
.faqitems details {
  border-bottom: 1px solid var(--line); /* #e2e9e7 */
  padding: 19px 0;
}

.faqitems details:first-child {
  padding-top: 0;
}

.faqitems summary {
  font-weight: 700;
  font-size: 17px;
  list-style: none;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 15px;
  cursor: pointer;
}

.faqitems summary::after {
  content: '+';
  font-size: 24px;
  font-weight: 400;
  color: var(--teal);
}

.faqitems details[open] summary::after {
  content: '−';
}

.faqitems p {
  padding-top: 10px;
  color: var(--muted);
}
```

#### Button (Outline Style)
```css
.btn.outline {
  background: transparent;
  border: 1px solid #bccdcb;
  color: var(--teal);
  border-radius: 9px;
  padding: 14px 22px;
  font-weight: 700;
}

.btn.outline:hover {
  background: #edf6f4;
}
```

---

## Changes Required

### 1. Remove Image/Illustration
- ❌ Delete left column with image
- ❌ Remove `/FaqHome/imageForFaq.png` reference
- ❌ Remove radial mask styles

### 2. Update Layout
- Change from image+content to two-column text layout
- Left: Eyebrow, heading, description, CTA button
- Right: FAQ accordion items
- Grid: `.85fr 1.4fr` on desktop, single column on mobile

### 3. Replace Framer Motion with Native HTML Details/Summary
- Remove `AnimatePresence` and `motion.div`
- Use native `<details>` and `<summary>` elements
- Remove ChevronDown icon component
- Use CSS `::after` pseudo-element for +/− toggle

### 4. Update Content & Copy
- **Eyebrow:** "FAQS" → "Good to know"
- **Heading:** "Frequently Asked Questions" → "Before you<br>set off."
- **Description:** Current text → "Answers to the questions travellers often ask when planning their Hurghada holiday."
- **CTA:** "View All FAQs →" → "Need more help? →" (outline button, links to #contact)

### 5. Update Colors (V3 Palette)
```
Eyebrow text: #075c61 (teal)
Eyebrow bar: #efa153 (gold)
Heading: var(--ink) (#142f33)
Description: var(--muted) (#5a6e70)
Border: var(--line) (#e2e9e7)
Toggle icon: var(--teal) (#075c61)
Background: white (remove #F9FAF4)
```

### 6. Update Typography
- Use `clamp()` for responsive heading sizes
- Match letter-spacing: `-0.045em` for h2
- Summary font-size: `17px` (currently `15-16px`)
- Description: `17px` (currently `14-16px`)

### 7. Update Button Style
- Change to outline style (transparent bg, border)
- Link to `#contact` (CTA section)
- Text: "Need more help?"
- Arrow character: `→`

### 8. Simplify State Management
- Remove `openItems` Set state (native details handles this)
- Keep API integration with fallback to defaults
- Remove toggle function (native details handles clicks)

---

## Implementation Steps

### Step 1: Update Translation Keys
**File:** `messages/en.json`

```json
"FAQ": {
  "eyebrow": "Good to know",
  "title": "Before you set off.",
  "subtitle": "Answers to the questions travellers often ask when planning their Hurghada holiday.",
  "ctaButton": "Need more help?",
  ...existing defaults
}
```

### Step 2: Rewrite FAQ Component
**File:** `src/features/faq/components/faq-section.tsx`

**New Structure:**
```tsx
export function FaqSection() {
  const t = useTranslations("FAQ");
  const { data: questions } = useQuestionsQuery({ pageSize: 6 });
  
  const defaultQuestions = [...]; // Keep existing defaults
  const activeQuestions = questions?.length > 0 ? questions : defaultQuestions;

  return (
    <section id="faq" className="section py-[94px]">
      <div className="mx-auto w-full max-w-[1320px] px-[18px] sm:px-[30px] lg:px-10">
        <div className="faqwrap grid grid-cols-1 gap-[35px] lg:grid-cols-[0.85fr_1.4fr] lg:gap-[85px]">
          
          {/* Left Column: Intro */}
          <div>
            <div className="eyebrow mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.19em] text-[#075c61]">
              <span className="h-0.5 w-6 bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>
            
            <h2 className="font-heading text-[clamp(32px,3.3vw,48px)] font-extrabold leading-[1.16] tracking-[-0.045em] text-[#142f33]">
              Before you<br />set off.
            </h2>
            
            <p className="sub mt-[15px] max-w-[620px] text-[17px] text-[#5a6e70]">
              {t("subtitle")}
            </p>
            
            <a
              href="#contact"
              className="btn-outline mt-6 inline-flex items-center gap-3 rounded-[9px] border border-[#bccdcb] bg-transparent px-[22px] py-[14px] text-[14px] font-bold text-[#075c61] transition-all hover:bg-[#edf6f4] active:scale-95"
            >
              <span>{t("ctaButton")}</span>
              <span className="text-xl leading-none" aria-hidden="true">→</span>
            </a>
          </div>

          {/* Right Column: FAQ Items */}
          <div className="faqitems flex flex-col">
            {activeQuestions.map((item, index) => (
              <details
                key={item.id}
                className={`group border-b border-[#e2e9e7] py-[19px] ${index === 0 ? 'pt-0' : ''}`}
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-[15px] text-[17px] font-bold text-[#142f33]">
                  <span>{item.text}</span>
                  <span className="toggle-icon text-2xl font-normal text-[#075c61] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="pt-[10px] text-[15px] leading-relaxed text-[#5a6e70]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
}
```

### Step 3: Add CSS for Details/Summary
Since Tailwind doesn't natively support `::after` for details, add custom styles:

**Option A:** Add to global CSS
```css
.faqitems summary::-webkit-details-marker {
  display: none;
}

.faqitems details[open] .toggle-icon {
  content: '−';
}
```

**Option B:** Use inline span (recommended for Tailwind)
Already handled in JSX above with `.toggle-icon` and `group-open:` variant.

### Step 4: Remove Dependencies
```tsx
// Remove these imports:
- import Image from "next/image";
- import { AnimatePresence, motion } from "framer-motion";
- import { ChevronDown } from "lucide-react";

// Remove these:
- FaqSkeleton (or simplify to plain divs)
- openItems state
- toggleItem function
```

### Step 5: Update Section Styling
- Remove `style={{ backgroundColor: "#F9FAF4" }}`
- Use white background (default)
- Update padding to match V3: `py-[94px]` (desktop)

### Step 6: Test Responsive Behavior
**Breakpoints:**
- Desktop (lg+): Two columns, 85px gap
- Tablet/Mobile (<850px): Single column, 35px gap
- Heading line break: Keep `<br />` for desktop, natural wrap on mobile

---

## Migration Checklist

### Before Changes
- [x] Document current implementation
- [x] Review V3 design specifications
- [x] Identify all breaking changes

### Translation Updates
- [ ] Update `messages/en.json` (FAQ section)
- [ ] Update `messages/fr.json` (if applicable)
- [ ] Update `messages/de.json` (if applicable)
- [ ] Update `messages/pl.json` (if applicable)

### Component Changes
- [ ] Remove image/illustration code
- [ ] Remove Framer Motion animations
- [ ] Replace ChevronDown icon with text toggle
- [ ] Convert to native `<details>` elements
- [ ] Update layout grid (`.85fr 1.4fr`)
- [ ] Update all colors to V3 palette
- [ ] Update typography sizes and spacing
- [ ] Add outline button style
- [ ] Update link from `/faq` to `#contact`

### Styling
- [ ] Remove background color
- [ ] Update eyebrow styling
- [ ] Update heading clamp() sizing
- [ ] Update border colors
- [ ] Update button to outline style
- [ ] Add CSS for details toggle icon

### Testing
- [ ] Test desktop layout (two columns)
- [ ] Test mobile layout (single column)
- [ ] Test accordion open/close (native details)
- [ ] Test API questions vs fallback defaults
- [ ] Test loading state
- [ ] Test link to CTA section (#contact)
- [ ] Cross-browser testing (Safari details support)
- [ ] Accessibility test (keyboard navigation)

### Cleanup
- [ ] Remove unused imports
- [ ] Remove unused state
- [ ] Remove unused functions
- [ ] Delete `/public/FaqHome/imageForFaq.png` (optional)
- [ ] Remove skeleton loader (or simplify)

---

## Code Comparison

### Before (Current - Complex)
```tsx
// Two-column with image
<div className="grid grid-cols-1 lg:grid-cols-12">
  <div className="lg:col-span-5">
    <Image src="/FaqHome/imageForFaq.png" ... />
  </div>
  <div className="lg:col-span-7">
    {/* Custom accordion with Framer Motion */}
    <AnimatePresence>
      {isOpen && <motion.div ...>...</motion.div>}
    </AnimatePresence>
  </div>
</div>
```

### After (V3 - Simple)
```tsx
// Two-column text-only
<div className="faqwrap grid lg:grid-cols-[0.85fr_1.4fr] gap-[85px]">
  <div>
    <div className="eyebrow">Good to know</div>
    <h2>Before you<br/>set off.</h2>
    <p>...</p>
    <a href="#contact">Need more help? →</a>
  </div>
  <div className="faqitems">
    <details open>
      <summary>Question?</summary>
      <p>Answer.</p>
    </details>
  </div>
</div>
```

---

## Benefits of V3 Design

### Simplicity
- ✅ No image asset to maintain
- ✅ Native HTML `<details>` = less JS
- ✅ No animation library needed
- ✅ Cleaner, more maintainable code

### Performance
- ✅ Faster page load (no image)
- ✅ Less JavaScript (no Framer Motion)
- ✅ Browser-native accordion behavior

### Editorial Design
- ✅ More spacious, editorial layout
- ✅ Better typography hierarchy
- ✅ Cleaner, minimalist aesthetic
- ✅ Matches new Zabaragedae brand

### Accessibility
- ✅ Native `<details>` = better semantics
- ✅ Keyboard navigation built-in
- ✅ Screen reader friendly
- ✅ No custom ARIA needed

---

## Risks & Considerations

### Browser Support
- Native `<details>` supported in all modern browsers
- IE11 not supported (but Next.js 16 doesn't support IE11 anyway)
- Safari 100% support ✅

### Animation
- Native details has no animation
- Can add CSS transition on `max-height` if needed
- Current design has no animation requirement

### State Management
- Native details manages open/closed state internally
- Cannot programmatically control which is open
- First item set to `open` by default (matches design)

### Content Migration
- API questions still work (same interface)
- Fallback translations still work
- No data model changes needed

---

## Timeline Estimate

**Total Time:** ~2-3 hours

1. **Translation updates** - 15 minutes
2. **Component rewrite** - 60 minutes
3. **Styling refinement** - 30 minutes
4. **Testing (desktop/mobile)** - 30 minutes
5. **Accessibility check** - 15 minutes

---

## Success Criteria

- [ ] No illustration image visible
- [ ] Two-column layout (desktop)
- [ ] Single column layout (mobile)
- [ ] Native `<details>` accordion working
- [ ] Correct V3 colors applied
- [ ] Outline button style
- [ ] Links to #contact CTA section
- [ ] Typography matches clamp() specs
- [ ] First FAQ item open by default
- [ ] All translations working
- [ ] API integration maintained
- [ ] Responsive on all screen sizes

---

## Next Steps

1. **Get approval** on removing the illustration image
2. **Update translations** in all language files
3. **Rewrite component** following V3 structure
4. **Test thoroughly** on all devices
5. **Deploy** to staging for review
6. **QA sign-off** before production

---

**Status:** ✅ Plan Complete, Ready for Implementation
**Design Match:** 100% spec'd to V3 HTML design
**Complexity:** Medium (simplification, not addition)
