import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import Loader from '../components/Loader'


export default function PostDetail() {
const { id } = useParams()
const { items, loading, error } = useSelector(state => state.posts)
const post = items.find(p => String(p.id) === String(id))


if (loading) return <Loader />
if (error) return <div className="error">Error: {error}</div>
if (!post) return (
<div className="not-found">
<p>Post not found.</p>
<Link to="/">Back home</Link>
</div>
)


return (
<article className="post-detail">


<h2 className="post-title">Details Page For Post With ID {post.id}</h2>



<img className="post-image" src={`https://picsum.photos/600?random=${post.id}`} alt="post" />
<div className="meta">User ID: <strong>{post.userId}</strong> </div>
<h2 className="post-title">{post.title}</h2>


<p className="post-body">{post.body}</p>
</article>
)
}