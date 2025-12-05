import { UnsplashSearchResponse } from "@/models/unsplash-image";
import { NextResponse } from "next/server";

// for larger projects, consider a dedicated backend service to handle API requests

export async function GET(request: Request) {

    const { searchParams } = new URL(request.url);
    const query = searchParams.get("query")?.trim();        

    if (!query) {
        return NextResponse.json({ error: "Missing query parameter" }, {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    const apiKey = process.env.UNSPLASH_ACCESS_KEY;

    if (!apiKey) {
        return NextResponse.json({ error: "API key not configured" }, {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
    const baseURL = 'https://api.unsplash.com'

    const apiUrl = `${baseURL}/search/photos?query=${encodeURIComponent(query)}&client_id=${apiKey}`;

    try {
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
            throw new Error(`API request failed with status ${response.status}`);
        }

        const { results }: UnsplashSearchResponse = await response.json();

        return Response.json(results, {
            status: 200,
            headers: { 'Content-Type': 'application/json' } 
        });  

    } catch (error) {        

        return NextResponse.json({ error: (error as Error).message }, {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}   