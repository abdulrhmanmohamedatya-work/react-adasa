import HomeNew from '@/components/bloc/home/homeBlogCat';
import HomeLatestNews from '@/components/bloc/home/homeLatestNews';
import HomeBeWithUs from '@/components/bloc/home/homeBeWithUs';
import HomeBlogSection from '@/components/bloc/home/homeBlogSection';
import { HomeHeroSection } from '@/components/bloc/home/homeHeroSection';
import React from 'react';

const Home = () => {
    return (
        <React.Fragment>
            <HomeHeroSection />
            <HomeBlogSection />
            <HomeNew />
            <HomeLatestNews />
            <HomeBeWithUs />
        </React.Fragment>
    );
}

export default Home;
