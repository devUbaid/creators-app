import type { Metadata } from "next";
import { BookingsHome } from "@/features/bookings/BookingsHome";

export const metadata: Metadata = {
  title: "Bookings · Creators.app",
  description: "Answer 1:1 call requests from fans and brands, and see your upcoming calls.",
};

export default function BookingsPage() {
  return <BookingsHome />;
}
