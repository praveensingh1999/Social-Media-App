import React from 'react'
import { Link } from 'react-router-dom'


function sliceText(text, maxWords) {
if (!text) return ''
const words = text.split(' ')
if (words.length <= maxWords) return text
return words.slice(0, maxWords).join(' ') + '...'
}


export default function PostCard({ post }) {
const title = sliceText(post.title, 3)
const bodyPreview = sliceText(post.body, 8)
const needsReadMore = post.body.split(' ').length > 8


return (
<article className="post-card">
<img className="thumb" src={`https://picsum.photos/200?random=${post.id}`} alt="thumb" />


<div className="card-body">
<h3 className="card-title">{title}</h3>
<p className="card-desc">{bodyPreview}
{needsReadMore && <Link to={`/item/${post.id}`} className="read-more">Read More</Link>}
</p>



</div>
</article>
)
}