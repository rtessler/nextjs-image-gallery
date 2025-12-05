import SearchPage from './SearchPage';

// can only have metadata in a server component

export const metadata = {
  title: 'Search Page',
  description: 'A client-side rendered search page.',
}

export default function page() {
  return (
    <>
        <SearchPage />
    </>
  )
}
