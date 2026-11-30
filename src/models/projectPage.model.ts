import mongoose, { Schema } from "mongoose";

import {
  localizedTextSchema,
  imageSchema,
  buttonSchema,
  sectionSettings,
  seoSchema,
} from "../shared/index.ts";

/* =========================================================
   01. HERO
========================================================= */

const breadcrumbItemSchema = new Schema(
  {
    label: {
      type: localizedTextSchema,
      default: () => ({}),
    },
    href: {
      type: String,
      default: "",
      trim: true,
    },
  },
  { _id: false },
);

const heroSectionSchema = new Schema(
  {
    ...sectionSettings,

    eyebrow: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    backgroundImage: {
      type: imageSchema,
      default: () => ({}),
    },

    mobileImage: {
      type: imageSchema,
      default: () => ({}),
    },

    primaryButton: {
      type: buttonSchema,
      default: () => ({}),
    },

    overlayOpacity: {
      type: Number,
      default: 40,
      min: 0,
      max: 100,
    },

    breadcrumbs: {
      type: [breadcrumbItemSchema],
      default: undefined,
    },
  },
  {
    _id: false,
  },
);

/* =========================================================
   PROJECT CATEGORY / FILTER
========================================================= */

const projectFilterSchema = new Schema(
  {
    key: {
      type: String,
      required: true,
      trim: true,
    },

    label: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: true,
  },
);

/* =========================================================
   PROJECT CARD
========================================================= */

const projectCardSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      trim: true,
    },

    title: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    location: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    category: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    completionYear: {
      type: localizedTextSchema,
      default: null,
    },

    shortDescription: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    image: {
      type: imageSchema,
      default: () => ({}),
    },

    // Optional set of additional photos. When non-empty, the card's image
    // opens a scrollable lightbox gallery instead of (or in addition to)
    // linking to a detail page.
    gallery: {
      type: [imageSchema],
      default: [],
    },

    href: {
      type: String,
      default: "",
      trim: true,
    },

    featured: {
      type: Boolean,
      default: false,
    },

    hasInnerPage: {
      type: Boolean,
      default: false,
    },

    status: {
      type: String,
      enum: ["completed", "ongoing"],
      default: "ongoing",
    },

    position: {
      type: String,
      enum: [
        "top-left",
        "top-right",
        "middle-left",
        "middle-right",
        "bottom-left",
        "bottom-right",
      ],
      default: "top-left",
    },

    isVisible: {
      type: Boolean,
      default: true,
    },

    order: {
      type: Number,
      default: 9999,
    },

    kitchens: {
      type: Number,
      default: 0,
    },

    // Only meaningful when this card is grouped under the "Private" tab
    // (i.e. category resolves to "Villa") — picks which Private sub-tab
    // ("Bespoke" or "B2C Kitchens") the card appears under.
    privateGroup: {
      type: String,
      enum: ["bespoke", "b2c-kitchens"],
      default: "b2c-kitchens",
    },
  },
  {
    _id: true,
  },
);

/* =========================================================
   02. ALL PROJECTS
========================================================= */

const projectsSectionSchema = new Schema(
  {
    ...sectionSettings,

    eyebrow: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    filters: {
      type: [projectFilterSchema],
      default: [],
    },

    projects: {
      type: [projectCardSchema],
      default: [],
    },

    loadMoreButton: {
      type: buttonSchema,
      default: () => ({}),
    },

    enableFilters: {
      type: Boolean,
      default: true,
    },

    enableLoadMore: {
      type: Boolean,
      default: false,
    },
  },
  {
    _id: false,
  },
);

/* =========================================================
   03. CLIENT TESTIMONIALS
========================================================= */

const testimonialItemSchema = new Schema(
  {
    // Shown on the website as "personName - clientName"
    personName: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    clientName: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    designation: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    testimonial: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    image: {
      type: imageSchema,
      default: () => ({}),
    },

    videoUrl: {
      type: String,
      default: "",
      trim: true,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: true,
  },
);

const testimonialsSectionSchema = new Schema(
  {
    ...sectionSettings,

    eyebrow: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    testimonials: {
      type: [testimonialItemSchema],
      default: [],
    },

    autoplay: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: false,
  },
);

/* =========================================================
   04. BEFORE & AFTER
========================================================= */

const beforeAfterItemSchema = new Schema(
  {
    title: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    beforeImage: {
      type: imageSchema,
      default: () => ({}),
    },

    afterImage: {
      type: imageSchema,
      default: () => ({}),
    },

    projectHref: {
      type: String,
      default: "",
      trim: true,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: true,
  },
);

const beforeAfterSectionSchema = new Schema(
  {
    ...sectionSettings,

    eyebrow: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    items: {
      type: [beforeAfterItemSchema],
      default: [],
    },

    autoplay: {
      type: Boolean,
      default: false,
    },

    showNavigation: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: false,
  },
);

/* =========================================================
   05. PARTNERSHIP
========================================================= */

const partnershipStepSchema = new Schema(
  {
    icon: {
      type: String,
      default: "",
    },

    title: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },
  },
  {
    _id: true,
  },
);

const partnershipSectionSchema = new Schema(
  {
    ...sectionSettings,

    eyebrow: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    image: {
      type: imageSchema,
      default: () => ({}),
    },

    steps: {
      type: [partnershipStepSchema],
      default: [],
    },

    button: {
      type: buttonSchema,
      default: () => ({}),
    },
  },
  {
    _id: false,
  },
);

/* =========================================================
   06. STATS
========================================================= */

const statItemSchema = new Schema(
  {
    value: {
      type: String,
      default: "",
      trim: true,
    },

    label: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  { _id: true },
);

const statsSectionSchema = new Schema(
  {
    ...sectionSettings,

    category: {
      type: String,
      enum: ["commercial", "retail"],
      required: true,
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    stats: {
      type: [statItemSchema],
      default: [],
    },
  },
  { _id: true },
);

/* =========================================================
   07. LOGOS
========================================================= */

const logoItemSchema = new Schema(
  {
    name: {
      type: String,
      default: "",
      trim: true,
    },

    logo: {
      type: imageSchema,
      default: () => ({}),
    },

    href: {
      type: String,
      default: "",
      trim: true,
    },

    openInNewTab: {
      type: Boolean,
      default: true,
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  { _id: true },
);

const logosSectionSchema = new Schema(
  {
    ...sectionSettings,

    category: {
      type: String,
      enum: ["commercial", "retail"],
      required: true,
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    logos: {
      type: [logoItemSchema],
      default: [],
    },
  },
  { _id: true },
);

/* =========================================================
   08. FAQ
========================================================= */

const faqItemSchema = new Schema(
  {
    question: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    answer: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    isVisible: {
      type: Boolean,
      default: true,
    },
  },
  {
    _id: true,
  },
);

const faqSectionSchema = new Schema(
  {
    ...sectionSettings,

    eyebrow: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    heading: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    description: {
      type: localizedTextSchema,
      default: () => ({}),
    },

    faqs: {
      type: [faqItemSchema],
      default: [],
    },
  },
  {
    _id: false,
  },
);

/* =========================================================
   MAIN PROJECT PAGE
========================================================= */

const projectPageSchema = new Schema(
  {
    pageName: {
      type: String,
      default: "Projects",
      trim: true,
    },

    slug: {
      type: String,
      default: "projects",
      unique: true,
      index: true,
      trim: true,
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },

    sections: {
      hero: {
        type: heroSectionSchema,
        default: () => ({}),
      },

      projects: {
        type: projectsSectionSchema,
        default: () => ({}),
      },

      testimonials: {
        type: testimonialsSectionSchema,
        default: () => ({}),
      },

      beforeAfter: {
        type: beforeAfterSectionSchema,
        default: () => ({}),
      },

      partnership: {
        type: partnershipSectionSchema,
        default: () => ({}),
      },

      stats: {
        type: [statsSectionSchema],
        default: [],
      },

      logos: {
        type: [logosSectionSchema],
        default: [],
      },

      faq: {
        type: faqSectionSchema,
        default: () => ({}),
      },
    },

    seo: {
      type: seoSchema,
      default: () => ({}),
    },

    publishedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

const ProjectPage = mongoose.model("ProjectPage", projectPageSchema);

export default ProjectPage;
