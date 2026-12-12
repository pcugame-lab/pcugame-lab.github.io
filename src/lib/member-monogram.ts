import type { CollectionEntry } from "astro:content";

/** Placeholder letters for a member without a photo: the `monogram` field, else the first letter of the name. */
export function getMemberMonogram(member: CollectionEntry<"members">): string {
  return member.data.monogram ?? Array.from(member.data.name)[0] ?? "";
}
