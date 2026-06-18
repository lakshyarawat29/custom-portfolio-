import { PrismaClient, SkillCategory } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, passwordHash, name: "Admin", role: "ADMIN" },
  });
  console.log(`✓ admin user ready: ${email}`);

  const heroCount = await prisma.hero.count();
  if (heroCount === 0) {
    await prisma.hero.create({
      data: {
        title: "Lakshya Rawat",
        subtitle: "Full-stack developer & systems tinkerer",
        description:
          "I build fast, beautiful software at the intersection of design and infrastructure. Currently exploring real-time systems, AI tooling, and the boundaries of the web.",
        githubLink: "https://github.com/",
        linkedinLink: "https://linkedin.com/in/",
        resumeLink: "/resume.pdf",
      },
    });
    console.log("✓ hero seeded");
  }

  const projectCount = await prisma.project.count();
  if (projectCount === 0) {
    await prisma.project.createMany({
      data: [
        {
          title: "Nebula",
          description:
            "A real-time collaborative editor with operational-transform conflict resolution and presence indicators.",
          stack: ["Next.js", "TypeScript", "WebSockets", "Postgres"],
          githubUrl: "https://github.com/",
          liveUrl: "https://example.com",
          featured: true,
        },
        {
          title: "Helio",
          description:
            "An LLM-powered code review tool that surfaces architectural smells and produces actionable patches.",
          stack: ["Python", "FastAPI", "Anthropic API", "Pinecone"],
          githubUrl: "https://github.com/",
          featured: true,
        },
        {
          title: "Driftwood",
          description:
            "A minimal static site generator with a focus on typography and reading flow.",
          stack: ["Rust", "MDX"],
          githubUrl: "https://github.com/",
          featured: false,
        },
      ],
    });
    console.log("✓ projects seeded");
  }

  const skillCount = await prisma.skill.count();
  if (skillCount === 0) {
    await prisma.skill.createMany({
      data: [
        { name: "TypeScript", category: SkillCategory.Frontend, level: 92 },
        { name: "React", category: SkillCategory.Frontend, level: 90 },
        { name: "Next.js", category: SkillCategory.Frontend, level: 88 },
        { name: "Three.js", category: SkillCategory.Frontend, level: 70 },
        { name: "Node.js", category: SkillCategory.Backend, level: 88 },
        { name: "Postgres", category: SkillCategory.Backend, level: 82 },
        { name: "Go", category: SkillCategory.Backend, level: 70 },
        { name: "Python", category: SkillCategory.Backend, level: 85 },
        { name: "AWS", category: SkillCategory.Cloud, level: 78 },
        { name: "Docker", category: SkillCategory.Cloud, level: 80 },
        { name: "Vercel", category: SkillCategory.Cloud, level: 90 },
        { name: "LLMs", category: SkillCategory.AI, level: 78 },
        { name: "Embeddings", category: SkillCategory.AI, level: 72 },
        { name: "PyTorch", category: SkillCategory.AI, level: 60 },
      ],
    });
    console.log("✓ skills seeded");
  }

  const xpCount = await prisma.experience.count();
  if (xpCount === 0) {
    await prisma.experience.createMany({
      data: [
        {
          company: "Acme Labs",
          role: "Senior Software Engineer",
          description:
            "Led the platform team rebuilding the realtime data pipeline; cut p99 latency from 800ms to 120ms.",
          startDate: new Date("2023-06-01"),
        },
        {
          company: "Stardust",
          role: "Software Engineer",
          description:
            "Shipped the design-system v2 and the company's public API. Owned the migration from REST to GraphQL.",
          startDate: new Date("2021-01-15"),
          endDate: new Date("2023-05-30"),
        },
        {
          company: "Hyperion",
          role: "Software Engineering Intern",
          description:
            "Built internal tooling for the data-science org and shipped a Slack bot used by 400+ employees.",
          startDate: new Date("2020-06-01"),
          endDate: new Date("2020-08-30"),
        },
      ],
    });
    console.log("✓ experience seeded");
  }

  const achCount = await prisma.achievement.count();
  if (achCount === 0) {
    await prisma.achievement.createMany({
      data: [
        {
          title: "Hack the North — Winner",
          description: "First place out of 280 teams for a real-time collaborative whiteboard.",
          year: 2023,
        },
        {
          title: "AWS Solutions Architect",
          description: "Certified Solutions Architect Associate.",
          year: 2022,
        },
        {
          title: "Open-source maintainer",
          description: "Maintainer of a popular React state-management library (4k+ stars).",
          year: 2024,
        },
      ],
    });
    console.log("✓ achievements seeded");
  }
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
