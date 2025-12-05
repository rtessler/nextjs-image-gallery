"use client"

import { UnsplashImage } from '@/models/unsplash-image';
import { FormEvent, useState } from 'react'
import { Form, Button, Spinner } from 'react-bootstrap';
import Image from "next/image";
import styles from "./SearchPage.module.css"


export default function SearchPage() {

    const [searchResults, setSearchResults] = useState<UnsplashImage [] | null>(null)
    const [searchResultsLoading, setSearchResultsLoading] = useState(false)
    const [searchResultsError, setSearchResultsError] = useState(false)

    // in a production app use a package like SWR or React Query to handle data fetching and caching

    async function handleSubmit(e: FormEvent<HTMLFormElement>) {

        // prevent page reload
        e.preventDefault();
        // convert to form data, form data is serializable
        const formData = new FormData(e.target as HTMLFormElement)
        const query = formData.get("query")?.toString().trim()

        if (query) {
            const key = process.env.NEXT_PUBLIC_API_KEY;
            // process.env is protected in client components, only env vars with NEXT_PUBLIC_ prefix are exposed
            // the alert will show undefined
            // we will us an api route to handle the search on the server side

            try {
                setSearchResults(null)
                setSearchResultsError(false)
                setSearchResultsLoading(true)
                // perform search operation, e.g., call an API
                const response= await fetch(`/api/search?query=${encodeURIComponent(query)}`)
                const images: UnsplashImage[] = await response.json()
                setSearchResults(images)
            } catch (error) {
                setSearchResultsError(true)
            } finally {
                setSearchResultsLoading(false)
            }
        }
    }

    return (
        <div>
            
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="search-input">
                    <Form.Label>Search query</Form.Label>
                    <Form.Control name="query" 
                        type="text" 
                        placeholder="Enter search query" />
                </Form.Group>

                <Button type="submit" className="mb-3" disabled={searchResultsLoading}>Search</Button>

            </Form>

            <div className="d-flex flex-column align-items-center">

                {searchResultsLoading && <Spinner animation="border" role="status" />}

                {searchResultsError && <p className="text-danger">Error loading search results. Please try again.</p>}

                {searchResults && searchResults?.length === 0 && <p>No results found.</p>}

                {searchResults  && <>
                    <div className="d-flex flex-wrap justify-content-center">
                        {searchResults?.map(image => (
                           
                                <Image    
                                key={image.id}
                                    src={image.urls.small} 
                                    alt={image.alt_description || 'Unsplash Image'} 
                                    width={250}
                                    height={250}
                                    className={styles.image} />
                        ))}
                    </div>
                </>}
            </div>  
        </div>
    )
}
