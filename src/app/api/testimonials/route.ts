import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "src", "data", "reviews.json");

export async function GET() {
  const data = await fs.readFile(filePath, "utf-8");
  const reviews = JSON.parse(data);
  return NextResponse.json(reviews);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { name, rating, text } = body;

  if (!name || !rating || !text) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const data = await fs.readFile(filePath, "utf-8");
  const reviews = JSON.parse(data);

  const newReview = {
    id: String(Date.now()),
    name,
    location: "Kelantan",
    rating,
    text,
    date: new Date().toLocaleDateString("ms-MY", {
      month: "long",
      year: "numeric",
    }),
  };

  reviews.unshift(newReview);
  await fs.writeFile(filePath, JSON.stringify(reviews, null, 2));

  return NextResponse.json(newReview, { status: 201 });
}
