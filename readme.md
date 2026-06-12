# Kalyan Dhara Trust - NGO Website

A modern, responsive, and fully-featured website for Kalyan Dhara Trust built with Next.js, React, and Tailwind CSS. This website showcases the organization's programs, mission, team, and donation capabilities with a professional design and smooth animations.

## Features

- **Multi-page Website**: Home, About, Programs, Gallery, Blog, Contact, Donations, Live Cases
- **Dropdown Navigation**: Easy-to-use dropdowns for About Us and Programs in header and footer
- **Dark/Light Mode**: Theme toggle with localStorage persistence
- **Responsive Design**: Mobile-first approach with breakpoints for all screen sizes
- **Smooth Animations**: Fade-in effects, scroll animations, and interactive transitions
- **Program Detail Pages**: Dedicated pages for each program with mission, objectives, and related programs sidebar
- **Contact Form**: Ready for email integration with Resend
- **Donation Integration**: Multiple payment methods (Razorpay, G-Pay, Bank Transfer)
- **FAQ Section**: Frequently asked questions on the contact page
- **Gallery with Lightbox**: Image albums with modal viewing
- **Blog & Live Cases**: Content sections for updates and urgent causes
- **Floating Actions**: WhatsApp button and scroll-to-top functionality
- **SEO Optimized**: Proper meta tags and semantic HTML

## Project Structure

```
├── app/
│   ├── layout.tsx                 # Root layout with theme provider
│   ├── page.tsx                   # Home page
│   ├── globals.css                # Global styles and design tokens
│   ├── about/
│   │   ├── page.tsx               # Main about page with all programs
│   │   ├── our-mission/page.tsx   # Mission details
│   │   ├── our-team/page.tsx      # Team members
│   │   └── documents/page.tsx     # Organization documents
│   ├── programs/
│   │   ├── page.tsx               # Programs listing
│   │   └── [id]/page.tsx          # Program detail pages
│   ├── gallery/page.tsx           # Photo gallery
│   ├── blog/page.tsx              # Blog section
│   ├── live-cases/page.tsx        # Urgent cases
│   ├── contact/page.tsx           # Contact form + FAQ
│   ├── donate/page.tsx            # Donation options
│   ├── RootLayoutClient.tsx       # Client-side layout wrapper
│   └── not-found.tsx              # 404 page
├── components/
│   ├── header.tsx                 # Navigation header with dropdowns
│   ├── footer.tsx                 # Footer with dropdown links
│   ├── floating-icons.tsx         # WhatsApp & scroll-to-top
│   ├── home/
│   │   ├── hero-section.tsx       # Hero carousel
│   │   ├── value-proposition.tsx  # Core values cards
│   │   ├── programs-preview.tsx   # Featured programs
│   │   └── cta-section.tsx        # Call-to-action sections
│   ├── about/
│   │   ├── team-member.tsx        # Team member card component
│   │   └── testimonial-card.tsx   # Testimonial component
│   └── ui/                        # shadcn/ui components
├── providers/
│   └── theme-provider.tsx         # Dark/light mode theme provider
├── public/
│   └── images/                    # Project images and assets
└── scripts/                       # Database migration scripts (future)
```

## Getting Started

### Installation

1. Clone or download the project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Customization Guide

### 1. Update Organization Details

Edit `components/header.tsx` and `components/footer.tsx` to change contact information:
- Phone number
- Email address
- Social media links
- Organization name

### 2. Modify Program Information

Each program is defined in `app/programs/[id]/page.tsx`. Update the `programs` array with:
```typescript
{
  id: 'program-slug',
  title: 'Program Name',
  category: 'Category',
  description: 'Short description',
  image: '/path/to/image.jpg',
  mission: 'Mission statement',
  objectives: ['Objective 1', 'Objective 2'],
  impact: 'Impact description',
}
```

### 3. Update Team Members

Edit `app/about/our-team/page.tsx` to add/modify team members:
```typescript
{
  name: 'Name',
  role: 'Job Title',
  image: '/path/to/image.png',
  bio: 'Short biography',
}
```

### 4. Add Blog Posts

Edit `app/blog/page.tsx` and update the posts array:
```typescript
{
  id: 'post-slug',
  title: 'Post Title',
  category: 'Category',
  author: 'Author Name',
  date: 'YYYY-MM-DD',
  image: '/path/to/image.jpg',
  excerpt: 'Short excerpt',
  content: 'Full content',
}
```

### 5. Update Gallery Albums

Edit `app/gallery/page.tsx` to change album names and images:
```typescript
{
  name: 'Album Name',
  images: [
    { src: '/image1.jpg', alt: 'Description' },
    // Add more images
  ],
}
```

### 6. Add Live Cases

Edit `app/live-cases/page.tsx` to add urgent fundraising cases:
```typescript
{
  id: 'case-id',
  title: 'Case Title',
  description: 'Description',
  image: '/path/to/image.jpg',
  targetAmount: 50000,
  raisedAmount: 25000,
  status: 'In Progress',
}
```

### 7. Update Colors & Theme

Edit `app/globals.css` to customize the color scheme. Key design tokens:
- `--primary`: Brand green (#3eb249)
- `--secondary`: Brand blue (#293070)
- `--background`: Light/dark background
- `--foreground`: Text color
- `--card`: Card background

### 8. Add New Pages

Create new route folders in the `app/` directory:
```
app/new-page/
├── page.tsx
└── layout.tsx (optional)
```

## Technologies Used

- **Framework**: Next.js 16
- **UI Library**: React 19.2
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **Theme Management**: next-themes
- **Icons**: Lucide React
- **Email**: Resend (ready for integration)

## Email Integration Setup

To enable email sending for contact forms and donations:

1. Sign up at [Resend](https://resend.com)
2. Get your API key
3. Add to environment variables:
   ```
   RESEND_API_KEY=your_api_key
   ```
4. Update API routes in `app/api/send-email/route.ts` (create if doesn't exist)

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Set environment variables in Vercel dashboard
4. Deploy with one click

### Deploy to Other Platforms

The project is compatible with:
- Netlify
- AWS Amplify
- Firebase Hosting
- Any Node.js hosting platform

## FAQ Section

The contact page includes an FAQ accordion with common questions. Edit `app/contact/page.tsx` to customize FAQs:
```typescript
{
  question: 'Question text',
  answer: 'Answer text',
}
```

## Mobile Responsiveness

The website is fully responsive with:
- Mobile menu with animated dropdowns
- Touch-friendly buttons and links
- Optimized images for different screen sizes
- Responsive grid layouts

## Accessibility

- Semantic HTML structure
- ARIA labels for interactive elements
- Screen reader friendly
- Keyboard navigation support
- Proper color contrast ratios

## Performance Optimization

- Image optimization with Next.js Image component
- Code splitting for faster page loads
- CSS purging with Tailwind
- Lazy loading for images and components

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## File Size & Performance

- Optimized bundle size with tree-shaking
- Fast page load times with Vercel CDN
- Automatic image optimization
- Minified CSS and JavaScript

## Future Enhancements

- Database integration for dynamic content
- Admin dashboard for content management
- Payment gateway integration (Razorpay/Stripe)
- Email automation with Resend
- Analytics tracking
- Newsletter subscription system

## Troubleshooting

### Dark Mode Not Working
- Clear browser cache and localStorage
- Ensure `RootLayoutClient.tsx` is properly imported in `layout.tsx`

### Dropdown Menus Not Showing
- Check z-index conflicts in `app/globals.css`
- Ensure parent containers don't have `overflow: hidden`

### Images Not Loading
- Verify image paths in the `public/` directory
- Check file extensions (JPG vs PNG)
- Use Next.js `Image` component for optimization

## Support & Contributions

For issues or feature requests, please contact the development team. This is a custom-built solution for Kalyan Dhara Trust.

## License

This website is proprietary to Kalyan Dhara Trust. All rights reserved.

---

**Last Updated**: January 2026
**Built with ❤️ for Kalyan Dhara Trust**
