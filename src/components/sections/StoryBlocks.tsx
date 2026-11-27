"use client";

import Story, { type StoryItem } from "./Story";
import { Journey3D, Services3D, Walk3D } from "../Scenes";

/** The home/about life story, with a 3D scene for each chapter. */
export function JourneyStory() {
  return <Story visual={(a) => <Journey3D active={a} />} />;
}

/** A project's walk-through, shown on a 3D laptop (and a phone for the mobile step). */
export function WalkStory({ items }: { items: StoryItem[] }) {
  const phoneAt = items.findIndex((i) => i.fit === "contain");
  return <Story items={items} visual={(a) => <Walk3D images={items.map((i) => i.image)} active={a} phoneAt={phoneAt} />} />;
}

/** Services, one scroll stop each, with a matching 3D scene. */
export function ServicesStory({ items }: { items: StoryItem[] }) {
  return <Story items={items} visual={(a) => <Services3D active={a} />} />;
}
