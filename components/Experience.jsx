"use client";
import { useEffect } from "react";
import { initAzurine } from "@/lib/azurine";

// Mounts all scroll, canvas and interaction behaviour once the markup is on the page.
export default function Experience() {
  useEffect(() => initAzurine(), []);
  return null;
}
