import BlogHeaderSection from '@/components/bloc/blog/blogHeaderSection';
import BlogSearchSection from '@/components/bloc/blog/blogSearchSection';
import React from 'react';

const Blog = () => {
    return (
        <React.Fragment>
            <BlogHeaderSection />
            <BlogSearchSection/>
        </React.Fragment>
    );
}

export default Blog;
