import type { Metadata } from "next";
import { BookingsHome } from "@/features/bookings/BookingsHome";

export const metadata: Metadata = { title: "Bookings · Creators.app" };

export default function BookingsPage() {
  return <BookingsHome />;
}
