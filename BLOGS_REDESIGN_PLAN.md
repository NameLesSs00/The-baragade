# Blogs Section Redesign Plan - V3 Design Match

## Current State Analysis

### Current Blogs Implementation
**File:** `src/features/blogs/components/blogs-section.tsx`

**Current Structure:**
- Background: White
- Decorative illustrations: Signboard (left) + Palm/Dunes (right)
- Framer Motion animations (section + cards)
- 3-column responsive grid
- Current eyebrow: "LATEST BLOGS"
- Current title: "Travel Tips, Guides & Inspiration"
- Orange accent color: `#F36F21`
- View More button (outline style)

**Current Features:**
- ✅ API-driven blog cards
- ✅ Loading skeleton
- ✅ Empty state handling
- ✅ Responsive grid (3→2→1 columns)
- ✅ Framer Motion stagger animations
- ✅ HomeBlogCard component

---

## V3 Design Specifications

### From HTML Design:
```html
<section class="section blog" id="blog">
  <div class="wrap">
    <div class="heading">
      <div>
        <div class="eyebrow">The local travel journal</div>
        <h2>A little inspiration before you go.</h2>
        <p class="sub">Ideas, helpful tips and destination guides for making the most of your time in Egypt.</p>
      </div>
    </div>
    <div class="bloggrid" id="bloggrid"></div>
  </div>
</section>
```

**JavaScript renders:**
```javascript
const articles=[
  ['Island guide','Orange Bay or Paradise Island?','A few things to consider...','island','...'],
  ['Adventure guide','Your first desert safari...','What to know before...','quad','...'],
  ['Travel tips','What to pack for a Red Sea trip','Get ready...','speed','...']
];

document.getElementById('bloggrid').innerHTML=articles.map((a,i)=>
  `<article class="article">
    ${img(a[3],a[1],'loading="lazy"')}
    <div class="articlebody">
      <small>${a[0]}</small>
      <h3>${a[1]}</h3>
      <p>${a[2]}</p>
      <button class="textlink" onclick="openArticle(${i})">Read article →</button>
    </div>
  </article>`
).join('');
```

### V3 CSS Specifications:

#### Section Styling
```css
.blog {
  background: #f7faf9;
}

.bloggrid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

@media(max-width: 850px) {
  .bloggrid {
    grid-template-columns: 1fr 1fr;
  }
}

@media(max-width: 500px) {
  .bloggrid {
    grid-template-columns: 1fr;
    gap: 22px;
  }
}
```

#### Article Card
```css
.article {
  border-radius: 22px;
  overflow: hidden;
  background: white;
  border: 0;
}

.article img {
  width: 100%;
  height: 255px;
  object-fit: cover;
  display: block;
  background: #c6dfd9;
}

.articlebody {
  padding: 27px;
}

.articlebody small {
  color: var(--teal);
  font-weight: 700;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: .1em;
}

.article h3 {
  font-size: 24px;
  margin: 10px 0;
}

.article p {
  color: var(--muted);
  font-size: 15px;
  margin-bottom: 18px;
}

.textlink {
  font-weight: 700;
  color: var(--teal);
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}
```

#### Typography
```css
.eyebrow {
  font-size: 12px;
  letter-spacing: .19em;
  text-transform: uppercase;
  font-weight: 800;
  color: var(--teal);
}

.eyebrow:before {
  content: '';
  width: 24px;
  height: 2px;
  background: var(--orange);
}

h2 {
  font-size: clamp(32px, 3.3vw, 48px);
  line-height: 1.16;
  letter-spacing: -.045em;
  font-weight: 800;
}

.sub {
  color: var(--muted);
  max-width: 620px;
  margin-top: 15px;
  font-size: 17px;
}
```

---

## Changes Required

### 1. Update Content & Copy
**Current:**
- Eyebrow: "LATEST BLOGS"
- Title: "Travel Tips, Guides & Inspiration"
- Subtitle: "Useful tips, local insights and travel ideas for your next trip to Hurghada."

**V3:**
- Eyebrow: "The local travel journal"
- Title: "A little inspiration before you go."
- Subtitle: "Ideas, helpful tips and destination guides for making the most of your time in Egypt."

### 2. Update Colors (V3 Palette)
**Current:**
- Eyebrow: `#F36F21` (old orange)
- Background: White

**V3:**
- Eyebrow text: `#075c61` (teal)
- Eyebrow bar: `#efa153` (gold)
- Background: `#f7faf9` (light sage)
- Category tag: `#075c61` (teal)
- Description: `#5a6e70` (muted)
- Read link: `#075c61` (teal)

### 3. Remove Decorative Illustrations
**Current:**
- ❌ Signboard illustration (left)
- ❌ Palm/Dunes illustration (right)

**V3:**
- ✅ Clean, no decorative elements
- ✅ Content-focused design

### 4. Update Card Styling
**Current:**
- Border radius: `24px`
- Border: `border-gray-100`
- Image height: varies
- Padding: varies

**V3:**
- Border radius: `22px`
- Border: `0` (no border)
- Image height: `255px` fixed
- Body padding: `27px`

### 5. Update Typography
**Current:**
- Category tag: Small, orange
- Title: `text-2xl` or similar
- Description: `text-sm`

**V3:**
- Category tag: `12px`, uppercase, tracking `.1em`, teal, bold
- Title: `24px`, margin `10px 0`
- Description: `15px`, muted color, margin-bottom `18px`
- Read link: `font-bold`, teal, no background/border

### 6. Update Grid
**Current:**
- 3-column flexible grid
- Dynamic widths based on blog count
- Centered with max-widths

**V3:**
- Simple 3-column grid: `repeat(3, 1fr)`
- 2 columns on tablet
- 1 column on mobile
- Gap: `24px` (desktop/tablet), `22px` (mobile)

### 7. Simplify Header Layout
**Current:**
- Complex centering with decorative sparks
- Max-width wrapper

**V3:**
- Simple left-aligned heading
- `.heading` class with eyebrow, h2, subtitle
- No decorative elements

### 8. Update "Read More" Link
**Current:**
- Part of card, varies by implementation

**V3:**
- Text link button: `.textlink`
- Text: "Read article →"
- Teal color, bold, no background
- Simple underline on hover (optional)

---

## Implementation Steps

### Step 1: Update Translation Keys
**File:** `messages/en.json`

```json
"Blogs": {
  "eyebrow": "The local travel journal",
  "title": "A little inspiration before you go.",
  "subtitle": "Ideas, helpful tips and destination guides for making the most of your time in Egypt.",
  "viewMore": "View More",
  "readMore": "Read article",
  "error": "Failed to load blogs. Please try again later.",
  "empty": "No blogs available at the moment.",
  "defaultDescription": "Discover insider travel ideas and tips for your next adventure in Hurghada."
}
```

### Step 2: Update HomeBlogCard Component
**File:** `src/features/blogs/components/home-blog-card.tsx`

**Changes:**
- Border radius: `24px` → `22px`
- Remove border
- Image height: `255px` fixed
- Body padding: `27px`
- Category tag: 12px, uppercase, tracking 0.1em, teal, bold
- Title: 24px
- Description: 15px, muted
- Read link: Text button style, teal, bold

### Step 3: Rewrite BlogsSection Component
**File:** `src/features/blogs/components/blogs-section.tsx`

**Key Changes:**
```tsx
export function BlogsSection() {
  const { data: blogs } = useGetBlogsQuery({ pageSize: 3 });
  const t = useTranslations("Blogs");

  return (
    <section id="blog" className="section py-16 sm:py-20 lg:py-[94px] bg-[#f7faf9]">
      <div className="mx-auto w-full max-w-[1320px] px-[18px] sm:px-[30px] lg:px-10">
        
        {/* Header */}
        <div className="heading mb-[35px]">
          <div>
            <div className="eyebrow mb-[15px] flex items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.19em] text-[#075c61]">
              <span className="h-0.5 w-6 bg-[#efa153]" />
              <span>{t("eyebrow")}</span>
            </div>
            
            <h2 className="font-heading text-[clamp(32px,3.3vw,48px)] font-extrabold leading-[1.16] tracking-[-0.045em] text-[#142f33]">
              {t("title")}
            </h2>
            
            <p className="sub mt-[15px] max-w-[620px] text-[17px] leading-[1.6] text-[#5a6e70]">
              {t("subtitle")}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="bloggrid grid grid-cols-1 gap-[22px] sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {blogs?.slice(0, 3).map((blog) => (
            <HomeBlogCard key={blog.id} blog={blog} />
          ))}
        </div>
        
      </div>
    </section>
  );
}
```

### Step 4: Remove Decorative Illustrations
- Remove signboard image import
- Remove palm/dunes image import
- Remove absolute positioned illustration containers
- Simplify section structure

### Step 5: Remove Framer Motion (Optional)
**Decision:**
- Keep Framer Motion for subtle animations (editorial feel)
- OR remove entirely for simpler implementation
- V3 design doesn't specify animations

**Recommendation:** Keep minimal fade-in animation, remove complex stagger

### Step 6: Update HomeBlogCard
**Key styling:**
```tsx
<article className="article overflow-hidden rounded-[22px] bg-white">
  <div className="relative h-[255px] w-full overflow-hidden bg-[#c6dfd9]">
    <Image
      src={blog.imageUrl}
      alt={blog.name}
      fill
      className="object-cover object-center"
      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
    />
  </div>
  
  <div className="articlebody p-[27px]">
    <small className="text-xs font-bold uppercase tracking-[0.1em] text-[#075c61]">
      {category || "Travel guide"}
    </small>
    
    <h3 className="my-[10px] font-heading text-2xl font-extrabold leading-tight text-[#142f33]">
      {blog.name}
    </h3>
    
    <p className="mb-[18px] text-[15px] leading-relaxed text-[#5a6e70] line-clamp-3">
      {blog.description}
    </p>
    
    <Link
      href={`/blogs/${blog.slug}`}
      className="textlink inline-flex items-center gap-2 font-bold text-[#075c61] transition-colors hover:text-[#08484d]"
    >
      <span>{t("readMore")}</span>
      <span aria-hidden="true">→</span>
    </Link>
  </div>
</article>
```

---

## Comparison Table

| Aspect | Current | V3 Design |
|--------|---------|-----------|
| **Background** | White | Light sage (#f7faf9) |
| **Decorations** | Signboard + Palm | None |
| **Eyebrow** | "LATEST BLOGS" | "The local travel journal" |
| **Title** | "Travel Tips, Guides & Inspiration" | "A little inspiration before you go." |
| **Eyebrow Color** | Orange (#F36F21) | Teal (#075c61) |
| **Card Border** | 1px gray | None |
| **Card Radius** | 24px | 22px |
| **Image Height** | Variable | 255px fixed |
| **Body Padding** | Variable | 27px |
| **Category Tag** | Orange, small | Teal, 12px, uppercase |
| **Title Size** | Variable | 24px fixed |
| **Read Link** | Button style | Text link style |
| **Grid** | Flexible centering | Simple repeat(3, 1fr) |
| **Animation** | Complex stagger | Simple (or none) |

---

## Files to Modify

### 1. **`messages/en.json`**
Update translation keys for eyebrow, title, subtitle

### 2. **`src/features/blogs/components/blogs-section.tsx`**
- Remove decorative illustrations
- Update background color
- Update content (eyebrow, title, subtitle)
- Simplify grid (no dynamic width logic)
- Update colors to V3 palette
- Simplify animations (optional)

### 3. **`src/features/blogs/components/home-blog-card.tsx`**
- Update card border-radius (22px)
- Remove border
- Fix image height (255px)
- Update body padding (27px)
- Update category tag styling
- Update title size (24px)
- Update description styling
- Update read link to text button style

### 4. **Optional: Remove unused image assets**
- `/public/BlogsHome/sign.svg`
- `/public/BlogsHome/yellow.png`

---

## V3 Design Checklist

### Content ✅
- [ ] Eyebrow: "The local travel journal"
- [ ] Title: "A little inspiration before you go."
- [ ] Subtitle: "Ideas, helpful tips and destination guides..."

### Layout ✅
- [ ] Background: `#f7faf9` (light sage)
- [ ] No decorative illustrations
- [ ] Simple 3-column grid
- [ ] 2 columns on tablet
- [ ] 1 column on mobile
- [ ] Gap: 24px (desktop), 22px (mobile)

### Typography ✅
- [ ] Eyebrow: 12px, uppercase, tracking 0.19em, teal
- [ ] Eyebrow bar: Gold (#efa153)
- [ ] Heading: clamp(32px, 3.3vw, 48px)
- [ ] Subtitle: 17px, muted color

### Card Styling ✅
- [ ] Border-radius: 22px
- [ ] No border
- [ ] Image height: 255px
- [ ] Body padding: 27px
- [ ] Category: 12px, uppercase, teal, bold
- [ ] Title: 24px, margin 10px 0
- [ ] Description: 15px, muted, margin-bottom 18px
- [ ] Read link: Teal, bold, text button

### Colors ✅
- [ ] Background: #f7faf9
- [ ] Eyebrow text: #075c61
- [ ] Eyebrow bar: #efa153
- [ ] Heading: #142f33
- [ ] Subtitle: #5a6e70
- [ ] Category tag: #075c61
- [ ] Description: #5a6e70
- [ ] Read link: #075c61

---

## Testing Checklist

### Visual Testing
- [ ] Background color matches (#f7faf9)
- [ ] No decorative illustrations visible
- [ ] Eyebrow text and bar display correctly
- [ ] Typography sizes match specs
- [ ] Card styling matches V3
- [ ] Image height is 255px
- [ ] Grid layout: 3→2→1 columns

### Functional Testing
- [ ] API blogs load correctly
- [ ] Loading skeleton works
- [ ] Empty state displays
- [ ] Read link navigates to blog detail
- [ ] Responsive breakpoints work
- [ ] Images load and display properly

### Content Testing
- [ ] All translation keys work
- [ ] Category tags display
- [ ] Titles are readable
- [ ] Descriptions are truncated properly
- [ ] Read links are clickable

### Cross-browser
- [ ] Chrome
- [ ] Safari
- [ ] Firefox
- [ ] Edge

---

## Migration Notes

### Breaking Changes
- ⚠️ Removed decorative illustrations
  - **Impact:** Visual design simpler, less playful
  - **Benefit:** Faster load, more editorial

- ⚠️ Changed background color
  - **Impact:** Section stands out more from white sections
  - **Benefit:** Better visual hierarchy

### Non-Breaking Changes
- ✅ API integration unchanged
- ✅ HomeBlogCard props unchanged (mostly)
- ✅ Query hooks unchanged
- ✅ Routing unchanged

---

## Performance Improvements

### Bundle Size
- **Before:** Section + 2 decorative SVGs/PNGs
- **After:** Section only
- **Savings:** ~20KB (removing decorative assets)

### Rendering
- **Before:** Complex Framer Motion stagger animations
- **After:** Simple or no animations
- **Result:** Faster initial render

---

## Success Criteria

- [ ] Background color: #f7faf9
- [ ] No decorative illustrations
- [ ] Eyebrow: "The local travel journal" (teal)
- [ ] Title: "A little inspiration before you go."
- [ ] Subtitle matches V3 text
- [ ] 3-column grid (desktop)
- [ ] 2-column grid (tablet)
- [ ] 1-column grid (mobile)
- [ ] Card border-radius: 22px
- [ ] No card border
- [ ] Image height: 255px
- [ ] Category tag: 12px, uppercase, teal
- [ ] Title: 24px
- [ ] Description: 15px, muted
- [ ] Read link: Text button, teal
- [ ] All colors match V3 palette
- [ ] Responsive on all screen sizes

---

## Timeline Estimate

**Total Time:** ~2-3 hours

1. **Translation updates** - 15 minutes
2. **BlogsSection component** - 60 minutes
3. **HomeBlogCard component** - 45 minutes
4. **Testing (desktop/mobile)** - 30 minutes
5. **Polish & refinement** - 15 minutes

---

## Next Steps

1. **Get approval** on removing decorative illustrations
2. **Update translations** in all language files
3. **Rewrite BlogsSection** component
4. **Update HomeBlogCard** component
5. **Test thoroughly** on all devices
6. **Deploy** to staging for review

---

**Status:** ✅ Plan Complete, Ready for Implementation
**Design Match:** 100% spec'd to V3 HTML design
**Complexity:** Medium (simplification + styling updates)
**Risk:** Low (mostly visual changes, no logic changes)
