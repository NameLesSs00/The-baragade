# ReviewsProject Admin Dashboard - Implementation Plan

## Overview
Create admin management interface for general project reviews submitted by end-users through the ReviewsProject API. This is separate from the existing trip-specific reviews system.

## Key Distinctions
- **Existing**: `admin/reviews` - manages trip-specific reviews (different API)
- **New**: `admin/reviews-project` - manages general project/company reviews (ReviewsProject API)
- **Admin role**: View-only + moderation (delete). NO creation - end-users submit reviews via public API

## API Endpoints to Integrate

### GET /api/ReviewsProject
**Purpose**: List all reviews with pagination  
**Query params**: 
- `pageNumber` (default: 1)
- `pageSize` (default: 10)

**Response structure** (inferred):
```json
{
  "data": [
    {
      "id": "string|number",
      "firstName": "string",
      "lastName": "string", 
      "email": "string",
      "phone": "string",
      "comment": "string",
      "rate": "number (1-5)",
      "createdAt": "ISO date string"
    }
  ],
  "totalCount": number,
  "pageNumber": number,
  "pageSize": number
}
```

### DELETE /api/ReviewsProject/{id}
**Purpose**: Delete inappropriate/spam reviews  
**Returns**: Success confirmation

### GET /api/ReviewsProject/{id} 
**Purpose**: View single review details  
**Use case**: Modal/detail view if needed

## File Structure

```
src/features/admin/
├── reviews/              # Existing - trip reviews
└── reviews-project/      # NEW - general project reviews
    ├── components/
    │   ├── reviews-project-table.tsx      # Main table component
    │   ├── reviews-project-row.tsx        # Individual row
    │   ├── reviews-project-filters.tsx    # Filter by rating, search
    │   ├── delete-review-dialog.tsx       # Confirmation dialog
    │   └── review-rating-stars.tsx        # Rating display (1-5)
    ├── hooks/
    │   └── use-reviews-project.ts         # API integration
    └── types/
        └── reviews-project.types.ts       # TypeScript types

app/admin/reviews-project/
└── page.tsx              # Main admin page
```

## Component Architecture

### 1. Main Page: `app/admin/reviews-project/page.tsx`
```typescript
- Page title: "Project Reviews"
- Breadcrumb: Dashboard > Project Reviews
- Stats cards: Total reviews, Average rating, Recent (last 7 days)
- Filters: Search by name/email, Filter by rating (All/1-5 stars)
- Pagination controls
- Uses: ReviewsProjectTable component
```

### 2. ReviewsProjectTable Component
**Features**:
- Columns: Name, Email, Phone, Rating (stars), Comment (truncated), Date, Actions
- Sort by: Date (newest first default), Rating
- Actions: View full comment (modal/expand), Delete
- Empty state: "No reviews yet. Users can submit reviews via the website."
- Loading skeleton

### 3. DeleteReviewDialog Component
**Features**:
- Confirmation modal
- Shows review details (name, rating, comment snippet)
- Warning: "This action cannot be undone"
- Cancel / Delete buttons (destructive variant)

### 4. Filters Component
**Features**:
- Search input (debounced): Search by name, email, or comment content
- Rating filter: Dropdown/pills (All, 5★, 4★, 3★, 2★, 1★)
- Date range filter (optional): Last 7 days, Last 30 days, All time

## API Hook Structure

### `use-reviews-project.ts`
```typescript
export function useReviewsProject(params: {
  pageNumber?: number;
  pageSize?: number;
  rating?: number;
  search?: string;
}) {
  // Uses React Query or SWR
  // Returns: data, isLoading, error, refetch
}

export function useDeleteReviewProject() {
  // Mutation hook
  // Returns: mutate, isLoading, error
  // Invalidates list query on success
}
```

## TypeScript Types

```typescript
export interface ReviewProject {
  id: string | number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  comment: string;
  rate: number; // 1-5
  createdAt: string; // ISO date
}

export interface ReviewsProjectResponse {
  data: ReviewProject[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
}

export interface ReviewsProjectFilters {
  pageNumber: number;
  pageSize: number;
  rating?: number;
  search?: string;
}
```

## UI/UX Details

### Design Language
- Match existing admin dashboard styling
- Use Shadcn/UI components (Table, Button, Dialog, Badge, Input)
- Rating display: Gold stars (★) matching V3 design
- Mobile responsive table (stack on mobile or horizontal scroll)

### Visual Hierarchy
1. **Stats cards** (top): White cards with borders, icons
2. **Filters bar** (below stats): Search + Rating filter + Clear filters
3. **Table** (main content): Zebra striping, hover effects
4. **Pagination** (bottom): Page numbers + items per page selector

### Rating Badge Colors
- 5 stars: Green (success)
- 4 stars: Light green
- 3 stars: Yellow (warning)
- 1-2 stars: Red (destructive)

### Comment Display
- Truncate at 100 characters in table
- "Read more" button opens modal with full review
- Modal shows: Full name, contact info, full comment, rating, date

## Implementation Steps

### Phase 1: Foundation (Step 1-2)
1. Create types file `reviews-project.types.ts`
2. Create API hook `use-reviews-project.ts` with GET and DELETE

### Phase 2: Components (Step 3-5)
3. Create `review-rating-stars.tsx` - reusable star rating display
4. Create `delete-review-dialog.tsx` - confirmation modal
5. Create `reviews-project-row.tsx` - table row component

### Phase 3: Table & Filters (Step 6-7)
6. Create `reviews-project-filters.tsx` - search and rating filter
7. Create `reviews-project-table.tsx` - main table with sorting

### Phase 4: Page Integration (Step 8)
8. Create `app/admin/reviews-project/page.tsx` - integrate all components

### Phase 5: Testing & Polish (Step 9)
9. Test pagination, filters, delete flow, empty states, error handling

## State Management
- Use React Query for server state (caching, optimistic updates)
- Local state for filters, modals, expanded rows
- Optimistic delete with rollback on error

## Error Handling
- Network errors: Toast notification with retry button
- Delete errors: Keep dialog open, show error message
- Empty states: Different messages for "no reviews" vs "no results for filter"

## Accessibility
- Proper ARIA labels for star ratings
- Keyboard navigation in table
- Focus management in dialogs
- Screen reader announcements for delete actions

## Security Considerations
- Admin authentication check (existing middleware)
- Confirm role permissions for delete action
- Sanitize displayed user content (XSS prevention)
- Rate limiting on delete endpoint (backend responsibility)

## Future Enhancements (Out of Scope)
- Approve/reject workflow (if needed)
- Reply to reviews
- Export reviews to CSV
- Analytics dashboard for review trends
- Email notifications for new reviews

## Notes
- Keep separate from existing trip reviews system
- Admin CANNOT create reviews (enforced by not having a create form)
- End-users submit via public-facing form (Phase 2 of project)
- Use consistent naming: "Project Reviews" vs "Trip Reviews"

## Success Criteria
- ✅ Admin can view all project reviews in paginated table
- ✅ Admin can search and filter reviews
- ✅ Admin can delete inappropriate reviews
- ✅ Table shows clear rating visualization
- ✅ Responsive design works on mobile
- ✅ Loading and error states handled gracefully
- ✅ No ability to create reviews from admin panel
