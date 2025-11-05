import React, { useEffect } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import PostDetail from './pages/PostDetail'
import { useDispatch } from 'react-redux'
import { fetchPosts } from './store/postsSlice'


export default function App() {
const dispatch = useDispatch()


useEffect(() => {
// fetch posts once on app load
dispatch(fetchPosts())
}, [dispatch])


return (
<div className="app-root">
<header className="site-header">
<Link to="/" className="logo">Social Media App</Link>
</header>


<main className="site-main">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/item/:id" element={<PostDetail />} />
</Routes>
</main>


<footer className="site-footer">© {new Date().getFullYear()} Posts App - Made by - @Praveen Kumar</footer>
</div>
)
}