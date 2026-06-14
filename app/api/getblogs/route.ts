//http://localhost:3000/api/getblogs?slug=how-to-learn-javascript

import { NextResponse, NextRequest } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';

export async function GET(request:NextRequest) {
  // 1. Extract the 'slug' from the URL query string
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get('slug');

  // If no slug is provided in the URL, return an error immediately
  if (!slug) {
    return NextResponse.json({ error: "Slug is required" }, { status: 400 });
  }

  try {
    // 1. Build the absolute path to your file
    // This is safer than using ../../ which can break in production
    const filePath = path.join(process.cwd(), 'blogData', `${slug}.json`);

    // 2. Read the file using the promise-based API
    const data = await fs.readFile(filePath, 'utf-8');

    // 3. Parse and return the JSON
    return NextResponse.json(JSON.parse(data));
    
  } catch (error) {
    console.error("Failed to read blog data:", error);
    return NextResponse.json({ error: "File not found" }, { status: 404 });
  }
}