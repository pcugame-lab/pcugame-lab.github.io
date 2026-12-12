import { memberIdFromPath } from "./lib/activity-members.mjs";
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1, "비어 있지 않은 문자열이 필요합니다.");
const internalPath = text.regex(
  /^\/(?:[a-z0-9-]+\/)*$/,
  "내부 경로는 / 또는 /research/ 같은 형식이어야 합니다.",
);

const seoSchema = z.strictObject({
  title: text,
  description: text,
});

const heroLineSchema = z.strictObject({
  word: text,
  suffix: z.string().trim().default(""),
  annotation: z.string().trim().default(""),
});

const pageHeroSchema = z.strictObject({
  lines: z.array(heroLineSchema).min(1),
  metaPrimary: text,
  metaSecondary: text,
  description: text,
});

const principleSchema = z.strictObject({
  title: text,
  label: text,
  description: text,
});

const factSchema = z.strictObject({
  label: text,
  value: text,
});

const site = defineCollection({
  loader: glob({ pattern: "global.md", base: "./src/content/site" }),
  schema: z.strictObject({
    site: z.strictObject({
      name: text,
      shortName: text,
      title: text,
      description: text,
      url: z.url(),
      github: z.url(),
      navigation: z
        .array(
          z.strictObject({
            href: internalPath,
            label: text,
            index: text,
          }),
        )
        .min(1)
        .refine(
          (items) => new Set(items.map(({ href }) => href)).size === items.length,
          "내비게이션 경로를 중복해서 지정할 수 없습니다.",
        ),
    }),
    header: z.strictObject({
      brandLines: z.array(text).length(2),
      brandAriaLabel: text,
      desktopNavAriaLabel: text,
      menuLabel: text,
      menuOpenAriaLabel: text,
      mobileNavAriaLabel: text,
    }),
    footer: z.strictObject({
      titleLines: z.array(text).length(2),
      navigationLabel: text,
      connectLabel: text,
      githubLabel: text,
      departmentLabel: text,
      departmentUrl: z.url(),
      contacts: z
        .array(
          z.strictObject({
            label: text,
            email: z.email(),
          }),
        )
        .min(1),
      locationNote: text,
      copyrightTemplate: text.refine(
        (value) => value.includes("{year}") && value.includes("{shortName}"),
        "저작권 문구에는 {year}와 {shortName}이 모두 필요합니다.",
      ),
      tagline: text,
      backToTopLabel: text,
      backToTopAriaLabel: text,
    }),
    accessibility: z.strictObject({
      skipLinkLabel: text,
      memberInterestsLabel: text,
      projectKeywordsLabel: text,
      researchKeywordsLabel: text,
      participantsLabel: text,
      projectVisualSuffix: text,
      emailCopiedLabel: text,
    }),
    wordmark: z.array(text).min(1),
    lab: z.strictObject({
      statement: text,
      principles: z.array(principleSchema).length(3),
      facts: z.array(factSchema).length(3),
      join: z.strictObject({
        title: text,
        description: text,
        items: z.array(factSchema).min(1),
        primaryAction: z.strictObject({
          label: text,
          href: text,
        }),
        secondaryAction: z.strictObject({
          label: text,
          href: text,
        }).optional(),
      }),
    }),
  }),
});

const homePageSchema = z.strictObject({
  page: z.literal("home"),
  hero: z.strictObject({
    lines: z.array(heroLineSchema).length(3),
    metaPrimary: text,
    metaSecondary: text,
    description: text,
    aboutLinkLabel: text,
  }),
  method: z.strictObject({
    title: text,
  }),
  activity: z.strictObject({
    title: text,
    researchLabel: text,
    projectLabel: text,
    researchLinkLabel: text,
    projectsLinkLabel: text,
    detailLabel: text,
    emptyLabel: text,
  }),
  news: z.strictObject({
    title: text,
    items: z.array(
      z.strictObject({
        date: text,
        category: text,
        title: text,
        href: text.optional(),
      }),
    ),
  }),
  people: z.strictObject({
    title: text,
    description: text,
    countTemplate: text.refine(
      (value) => value.includes("{count}"),
      "구성원 수 문구에는 {count}가 필요합니다.",
    ),
    linkLabel: text,
  }),
});

const editorialIndex = text.regex(/^\d{2}$/, "순서 번호는 두 자리 숫자여야 합니다.");

const aboutPageSchema = z.strictObject({
  page: z.literal("about"),
  seo: seoSchema,
  hero: pageHeroSchema,
  principles: z.strictObject({
    title: text,
  }),
  process: z.strictObject({
    title: text,
    description: text,
    steps: z.array(z.strictObject({
      index: editorialIndex,
      label: text,
      title: text,
      summary: text,
    })).length(3),
  }),
  pillars: z.strictObject({
    title: text,
    items: z.array(z.strictObject({
      index: editorialIndex,
      title: text,
      summary: text,
    })).length(3),
  }),
  gallery: z.strictObject({
    title: text,
    description: text.optional(),
    items: z.array(z.strictObject({
      src: text.regex(/^\/images\//, "이미지 경로는 /images/... 형식이어야 합니다."),
      alt: text,
      caption: text.optional(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
    })),
  }).optional(),
});

const contactPageSchema = z.strictObject({
  page: z.literal("contact"),
  seo: seoSchema,
  hero: pageHeroSchema,
  overview: z.strictObject({
    title: text,
    description: text,
    items: z.array(factSchema).min(1),
    contacts: z.array(z.strictObject({
      label: text,
      email: z.email(),
    })).min(1),
    actions: z.array(z.strictObject({
      label: text,
      href: text,
    })).min(1),
  }),
  recruitment: z.strictObject({
    title: text,
    description: text,
    seekingTitle: text,
    seeking: z.array(text).min(1),
    stepsTitle: text,
    steps: z.array(z.strictObject({
      step: text.regex(/^\d{2}$/, "단계 번호는 두 자리 숫자여야 합니다."),
      title: text,
      description: text,
    })).length(3),
  }),
  location: z.strictObject({
    title: text,
    place: text,
    address: text,
    mapTitle: text,
    embedUrl: z.url({ protocol: /^https$/ }),
    links: z.array(z.strictObject({
      label: text,
      href: z.url({ protocol: /^https$/ }),
    })).min(1),
  }),
  faq: z.strictObject({
    title: text,
    items: z.array(z.strictObject({
      question: text,
      answer: text,
    })).min(1),
  }).optional(),
});

const activityCountTemplate = text.refine(
  (value) => value.includes("{count}"),
  "활동 건수 문구에는 {count}가 필요합니다.",
);

const researchPageSchema = z.strictObject({
  page: z.literal("research"),
  seo: seoSchema,
  hero: pageHeroSchema,
  emptyLabel: text,
  countTemplate: activityCountTemplate,
  ongoingTemplate: activityCountTemplate,
  detail: z.strictObject({
    breadcrumbLabel: text,
    yearLabel: text,
    statusLabel: text,
    nextLabel: text,
    nextAriaPrefix: text,
  }),
});

const projectsPageSchema = researchPageSchema.extend({ page: z.literal("projects") });

const peoplePageSchema = z.strictObject({
  page: z.literal("people"),
  seo: seoSchema,
  hero: pageHeroSchema,
  organizationTitle: text,
  yearSelectorAriaLabel: text,
  yearCountSuffix: text,
  statusYearSuffix: text,
  statusCountSuffix: text,
  facultyLabel: text,
  leadershipLabel: text,
  membersLabel: text,
  emptyLabel: text,
  profile: z.strictObject({
    historyLabel: text,
    researchLabel: text,
    projectsLabel: text,
    backLabel: text,
  }),
  memberLinks: z.strictObject({
    github: text,
    website: text,
    email: text,
  }),
});

const notFoundPageSchema = z.strictObject({
  page: z.literal("404"),
  seoTitle: text,
  eyebrow: text,
  titleLines: z.array(text).length(2),
  description: text,
  homeLinkLabel: text,
});

const pages = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/pages" }),
  schema: z.discriminatedUnion("page", [
    homePageSchema,
    aboutPageSchema,
    researchPageSchema,
    projectsPageSchema,
    peoplePageSchema,
    contactPageSchema,
    notFoundPageSchema,
  ]),
});

const activitySchema = z.strictObject({
  title: text,
  titleEn: text,
  summary: text,
  members: z.array(text).min(1, "참여자는 한 명 이상 필요합니다."),
  year: text.regex(/^\d{4}$/, "연도는 네 자리 숫자여야 합니다."),
  phase: z.enum(["Ongoing", "Exploration", "Archive"]),
  tags: z.array(text).min(1),
  links: z
    .array(
      z.strictObject({
        label: text,
        href: z.url(),
        kind: z.enum(["demo", "paper", "repo", "docs"]).optional(),
      }),
    )
    .optional(),
  visual: z.enum(["orbit", "grid", "wave"]),
  cover: z.strictObject({
    src: text.regex(/^\/images\//, "표지 이미지 경로는 /images/... 형식이어야 합니다."),
    alt: text,
    width: z.number().int().positive(),
    height: z.number().int().positive(),
  }).optional(),
  featured: z.boolean().default(false),
});

const research = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/research" }),
  schema: activitySchema.extend({
    // Older submissions can still contain these retired fields.
    code: z.unknown().optional(),
    order: z.unknown().optional(),
  }),
});
const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: activitySchema.extend({
    code: text.regex(/^P—\d{2}$/, "프로젝트 코드는 P—01 형식이어야 합니다."),
    order: z.number().int().nonnegative().optional(),
  }),
});

const members = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/members", generateId: ({ entry }) => memberIdFromPath(entry) }),
  schema: z.strictObject({
    name: text,
    nameEn: text,
    monogram: text.max(4).optional(),
    photo: text.regex(/^\//, "사진 경로는 /images/... 형식이어야 합니다.").optional(),
    interests: z.array(text),
    positions: z
      .array(
        z.strictObject({
          year: z.number().int().min(2000).max(2100),
          order: z.number().int().nonnegative().optional(),
          role: text,
          group: z.enum(["Undergraduate", "Graduate", "Faculty"]),
          level: z.enum(["leadership", "member"]).default("member"),
        }),
      )
      .min(1)
      .refine(
        (positions) =>
          new Set(positions.map(({ year }) => year)).size === positions.length,
        "한 구성원에게 같은 연도의 역할을 두 번 지정할 수 없습니다.",
      ),
    github: z.url().optional(),
    website: z.url().optional(),
    email: z.email().optional(),
  }),
});

export const collections = { site, pages, research, projects, members };
