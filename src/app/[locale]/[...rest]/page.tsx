import { notFound } from "next/navigation";

/** Sends every unknown path to the localized 404 page. */
export default function CatchAllPage() {
  notFound();
}
