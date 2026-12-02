/* =======================
   Team Member
======================= */
export interface TeamMember {
  name: string;
  role: string;
  image?: string | null;
}

/* =======================
   Testimonial
======================= */
export interface Testimonial {
  name: string;
  role: string;
  content: string;
  image?: string | null;
}
