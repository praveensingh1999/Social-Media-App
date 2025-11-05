import React from 'react'
import { useSelector } from 'react-redux'
import PostCard from '../components/PostCard'
import Loader from '../components/Loader'


export default function Home() {
const { items, loading, error } = useSelector(state => state.posts)


return (
<section className="home-page">



{loading && <Loader />}
{error && <div className="error">Error: {error}</div>}


{!loading && !error && (
<div className="posts-grid">
{items.map(post => (
<PostCard key={post.id} post={post} />
))}
</div>
)}
</section>
)
}