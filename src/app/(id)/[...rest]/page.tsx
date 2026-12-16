import { notFound } from "next/navigation";

// Catch-all inside the (id) route group: unmatched URLs render the group's
// 404 page, so both root layouts (id + en) stay valid without a shared one.
export default function CatchAllNotFound() {
  notFound();
}
