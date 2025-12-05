import { notFound } from 'next/navigation';
import { UnsplashUser } from '@/models/unsplash-user';
import React, { cache } from 'react'
import { Metadata } from 'next';

interface PageProps {
    params: Promise<{username: string }>,
    // searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

async function getUser(username: string) : Promise<UnsplashUser> {   
    const key = process.env.UNSPLASH_ACCESS_KEY;

    const url = `https://api.unsplash.com/users/${username}?client_id=${key}`

    const response = await fetch(url);

    if (response.status === 404) notFound()

    return await response.json()
}

// only necessary if you dont use fetch eg axios

const getUserCached = cache(getUser);

export async function generateMetadata({ params}: PageProps): Promise<Metadata> {
    const { username } = await params;

    const user = await getUserCached(username);

    return {
        title: user.first_name + ' ' + (user.last_name || ''),
        description: `A list of images related to ${username} fetched from Unsplash API.`,
    }
}

export default async function User({params }: PageProps) {

    const { username } = await params;

    const user = await getUserCached(username)

  return (
    <div>
        <h1>User: {username}</h1>
        <p>First Name: {user.first_name}</p>
        <p>Last Name: {user.last_name}</p>
        <p>Portfolio: {user.portfolio_url}</p>      

    </div>
  )
}
