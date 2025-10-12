import React from 'react'
import MainHeading from '../main-heading'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import AboutImage from '../../../public/assets/images/team.png'

import { getCurrentLocal } from "@/lib/getCurrentLocal"
import getTrans from "@/lib/translation"

const About = async () => {
    const locale = await getCurrentLocal();

    const {home} = await getTrans(locale);
    const {about} = home;
    return (
        <section className='section-gap'>
            <div className='container flex gap-6 align-center justify-center'>
                <div className='relative'>
                    <div className='about-title mb-5 text-center'>
                        <MainHeading title={about.aboutUs} subTitle={about.ourStory} />
                    </div>
                    <div className='flex flex-col gap-6'>
                        <p className='text-lg'>{about.descriptions.one}</p>
                        <p className='text-lg'>{about.descriptions.two}</p>
                        <p className='text-lg'>{about.descriptions.three}</p>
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