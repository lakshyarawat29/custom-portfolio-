import { prisma } from "@/lib/db";
import { Contact } from "@/components/sections/Contact";

export const revalidate = 60;

export default async function ContactPage() {
  const hero = await prisma.hero.findFirst({ orderBy: { updatedAt: "desc" } });
  return (
    <div className="pt-24">
      <Contact hero={hero} />
    </div>
  );
}
