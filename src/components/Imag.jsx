// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue } from 'framer-motion'
import Images from './Images'
import { useEffect, useRef, useState } from 'react'
import { IoLocationSharp } from "react-icons/io5";
import Special from './Special';

function Imag() {
    const caroselRef = useRef()
    const [width, setWidth] = useState(0)

    const x = useMotionValue(0)

    const repeatedImages = [...Images, ...Images]

    useEffect(() => {
        const scrollWidth = caroselRef.current.scrollWidth
        const offsetWidth = caroselRef.current.offsetWidth
        const totalWidth = scrollWidth - offsetWidth
        setWidth(totalWidth / 2)
        x.set(-width)
    }, [width])

    useEffect(() => {
        const interval = setInterval(() => {
            const currentX = x.get()
            const nextX = currentX + 0.5

            if (nextX >= 0) {
                x.set(-width)
            } else {
                x.set(nextX)
            }
        }, 20)

        return () => clearInterval(interval)
    }, [width])

    return (
        <>
            <div id='image' className="container mx-auto px-4 py-8 pt-17">
                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium pb-4">
                        Popular Destinations
                    </h1>
                    <span className="block h-[2px] w-1/3 md:w-1/4 lg:w-1/5 bg-amber-500 mb-3"></span>
                    <p className="text-gray-700">
                        Most popular destinations around the world, from historical places to natural wonders.
                    </p>
                </div>

                <motion.div ref={caroselRef} className="mt-8 overflow-hidden cursor-grab mb-10">
                    <motion.div
                        drag="x"
                        dragConstraints={{ right: 0, left: -width * 2 }}
                        style={{ x }}
                        whileTap={{ cursor: "grabbing" }}
                        className="flex gap-7"
                    >
                        {repeatedImages.map((image, index) => (
                            <motion.div
                                key={index}
                                className="relative min-w-full sm:min-w-[100%] md:min-w-[48%] lg:min-w-[32%] xl:min-w-[24%] min-h-[320px] md:min-h-[456px] lg:min-h-[601px] rounded-2xl overflow-hidden shadow-lg"
                            >
                                <img
                                    src={image.url}
                                    draggable={false}
                                    className="object-cover h-full w-full"
                                    alt={`image${index + 1}`}
                                    loading="eager"
                                />
                                <div className='absolute bottom-4 left-4 z-10 text-white'>
                                    <h2 className='text-lg font-medium'>{image.text}</h2>
                                    <div className='flex items-center gap-1 text-sm'>
                                        <IoLocationSharp />
                                        <p className='text-sm '>{image.location}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
            <Special />
        </>
    )
}

export default Imag
