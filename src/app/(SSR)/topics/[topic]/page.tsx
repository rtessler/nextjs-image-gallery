import { UnsplashImage } from '@/models/unsplash-image';
import  Image  from 'next/image';
import styles from './TopicPage.module.css';
import { Metadata } from 'next';
import Link from 'next/link';

// interface can be called anything but params, searchParams are special names

interface PageProps {
    params: Promise<{topic: string }>,
    // searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

// export const dynamic = "force-static"; // pre-render at build time

// limit the topics to health, fitness, coding only
// export const  dynamicParameters = false;

// if you do this, you must define generateStaticParams function to specify which pages to pre-render
export function generateStaticParams() {
    return [
        { topic: 'health' },
        { topic: 'fitness' },
        { topic: 'coding' }].map((topic) => ({ topic: topic.topic }))
}

export async function generateMetadata({ params}: PageProps): Promise<Metadata> {
    const { topic } = await params;

    return {
        title: `Topic: ${topic}`,
        description: `A list of images related to ${topic} fetched from Unsplash API.`,
    }
}

export default async function Page({ params }: PageProps) {

    const { topic } = await params;
    const key = process.env.UNSPLASH_ACCESS_KEY;

    const url = `https://api.unsplash.com/photos/random?query={topic}&count=5&client_id=${key}`

    const response = await fetch(url, { method: 'GET' });

    const image: UnsplashImage [] = await response.json()

    return (
        <div>
            <h1>{topic}</h1>

            {
                image.map((img) => (

                    <Link href={`/users/${img.user.username}`} key={img.id}>
            
                        <Image src={img.urls.raw} 
                            alt={img.alt_description || 'Random Unsplash Image'} 
                            width={250}
                            height={250}
                            key={img.id}
                            loading="eager"
                            className={styles.image}
                            />      
                    </Link>          
                ))
            }
            
        </div>
    )
}
