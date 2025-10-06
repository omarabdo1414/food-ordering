import React from 'react'
import MainHeading from '../main-heading'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import AboutImage from '../../../public/assets/images/team.png'

const About = () => {
    return (
        <section className='section-gap'>
            <div className='container flex gap-6 align-center justify-center'>
                <div className='relative'>
                    <div className='about-title mb-5 text-center'>
                        <MainHeading title="About Us" subTitle="our story" />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <p className='text-lg'>Welcome to our restaurant! We are a family-owned and operated establishment that has been serving the community for over 20 years. Our mission is to provide our customers with the best dining experience possible, using only the freshest and highest quality ingredients.</p>
                        <p className='text-lg'>Our restaurant is located in the heart of the city, and we are proud to be a part of the community. We offer a wide variety of dishes, from our signature pasta dishes to our fresh salads and hearty sandwiches. We also offer a selection of wines and beers to complement your meal.</p>
                        <p className='text-lg'>Thank you for choosing to dine with us. We look forward to serving you soon!</p>
                    </div>
                </div>
                <div className='img-section hidden lg:block'>
                    <Image src={AboutImage} alt="about-image" className='object-cover mt-20' />
                </div>
            </div>
            <div className='container flex justify-center mt-10'>
                <Button className='bg-primary text-white'>
                    Learn More
                </Button>
            </div>
        </section>
    )
}

export default About