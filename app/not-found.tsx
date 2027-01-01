import type { Metadata } from "next";
import NotFoundContent from "./(components)/NotFoundContent/NotFoundContent";
import "./not-found.css";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page you are looking for does not exist.",
};

export default function NotFound() {
  return <NotFoundContent />;
}
