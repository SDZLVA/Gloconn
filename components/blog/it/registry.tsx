import { MarrakechAgadirWinterSun2026It } from "@/components/blog/it/MarrakechAgadirWinterSun2026It";

/** Milestone 95 — Italian post slug → its body. The header photo is the English post's photo. Add new Italian posts here and in lib/blog/it/posts.ts. */
export const IT_POSTS: Record<string, { Body: (props: { today: string }) => React.ReactNode }> = {
  "marrakech-agadir-winter-sun-december-2026": { Body: MarrakechAgadirWinterSun2026It },
};
