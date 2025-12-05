import { UnsplashImage } from '@/models/unsplash-image';
import React from 'react'
import Image from 'next/image';
import Link from 'next/link';
import { Alert } from '@/components/bootstrap';

export const metadata = {
    title: 'Dynamic SSR Page',
    description: 'Incremental Static Regeneration - NextJS 13.4 Image Gallery',
}

// export const revalidate = 15; // disable caching, fetch data on every request

export default async function Page() {

    // this is a server component so env var is not exposed to client

    const key = process.env.UNSPLASH_ACCESS_KEY;

    const url = `https://api.unsplash.com/photos/random?client_id=${key}`

    const response = await fetch(url, {
        next: { revalidate: 15 }
    })

    const image: UnsplashImage = await response.json()

    const width = Math.min(image.width, 500);
    const height  = Math.floor((width / image.width) * image.height);

    // nextjs image optimization works with next/image component and domains must be whitelisted in next.config.js
    // image will be resized on the server

    return (
        <div className="d-flex flex-column align-items-center">

            <Alert>
                This page uses incremental static Regeneration
                A new image is fectched every 15 seconds. (after refreshing the page)
            </Alert>

            <Image src={image.urls.raw} 
            alt={image.alt_description || 'Random Unsplash Image'} 
            width={width} 
            height={height} 
            className="rounded shadow mw-100 h-100"/>
            <p className="mt-3">Photo by {image.user.name} (@{image.user.username})</p>     

            by <Link href={`/users/" + image.user.username`} className="btn btn-primary mt-3">{image.user.name}</Link>
            
        </div>
    )
}
