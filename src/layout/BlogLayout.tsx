import React from 'react'
import { Outlet } from 'react-router-dom'
import BlogsPage from '../pages/Blogs'

const BlogLayout = () => {
    return (
        <div>
            <BlogsPage />
            <Outlet />
        </div>
    )
}

export default BlogLayout