import Image from "next/image"

import Pizza_img from '@/../public/assets/images/pizza.png'
import { buttonVariants } from "@/components/ui/button"
import Link from "@/components/link"
import { Routes } from "@/constants/enums"
import { ArrowRightCircle } from "lucide-react"
import { getCurrentLocal } from "@/lib/getCurrentLocal"
import getTrans from "@/lib/translation"

async function Hero() {
    const locale = await getCurrentLocal();

    const {home} = await getTrans(locale);
    const {hero} = home;
    return (
        <section className="section-gap">
            <div className="container grid grid-cols-1 md:grid-cols-2">
                <div className="md:py-12">
                <h1 className="text-4xl font-semibold">{hero.title}</h1>
                <p className="text-accent my-4">
                    {hero.description}
                </p>
                <div className="flex flex-wrap gap-4">
                    <Link href={`${Routes.MENU}`}
                    className={`${buttonVariants({
                        size: "lg",
                    })} space-x-2 !px-4 !rounded-full uppercase`}
                    >
                        {hero.orderNow}
                        <ArrowRightCircle 
                            className={`!w-5 !h-5`}
                        />
                    </Link>
                    <Link href={`${Routes.MENU}`}
                    className= "flex gap-2 items-center text-black hover:text-primary duration-200 transition-colors font-semibold"
                    >
                        {hero.learnMore}
                        <ArrowRightCircle 
                            className={`!w-5 !h-5`}
                        />
                    </Link>
                </div>
            </div>
            <div className="relative hidden md:block">
                <Image
                    src={Pizza_img}
                    alt="Delicious Pizza"
                    fill
                    loading="eager"
                    priority
                    className="object-contain"
                />
            </div>
            </div>
        </section>
    )
}
export default Hero