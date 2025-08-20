// eslint-disable-next-line no-unused-vars
import { motion, useMotionValue } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import Cards from './Cards'
import Blog from './Blog'

function Special() {
    const carouselRef = useRef()
    const [width, setWidth] = useState(0)
    const x = useMotionValue(0)

    useEffect(() => {
        const scrollWidth = carouselRef.current.scrollWidth
        const offsetWidth = carouselRef.current.offsetWidth
        setWidth(scrollWidth - offsetWidth)
    }, [])

    useEffect(() => {
        let frameId

        const scroll = () => {
            let currentX = x.get()
            currentX -= 0.5 // سرعة التمرير

            // لو وصلت للنهاية (بعد ما مشى كل العناصر)، رجّع x للبداية
            if (Math.abs(currentX) >= width) {
                x.set(0)
            } else {
                x.set(currentX)
            }

            frameId = requestAnimationFrame(scroll)
        }

        frameId = requestAnimationFrame(scroll)
        return () => cancelAnimationFrame(frameId)
    }, [width, x])

    const repeatedCards = [...Cards, ...Cards]

    return (
        <>


            <div id='tt' className="container mx-auto px-4 py-8">
                <div className="w-full md:flex md:flex-col md:justify-end md:items-end md:pe-4">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium pb-4">
                        Special Offer
                    </h1>
                    <span className="block h-[2px] w-1/3 md:w-1/5 lg:w-1/7 bg-amber-500 mb-3"></span>
                    <p className="text-gray-700">
                        Check out our special offer and discounts
                    </p>
                </div>

                <motion.div ref={carouselRef} className="mt-8 overflow-hidden cursor-grab mb-10">
                    <motion.div
                        drag="x"
                        dragConstraints={{ right: 0, left: -width }}
                        style={{ x }}
                        className="flex gap-7"
                    >
                        {repeatedCards.map((card, index) => (
                            <motion.div
                                key={index}
                                className='min-w-full sm:min-w-[100%] md:min-w-[90%] lg:min-w-1/3 rounded-2xl overflow-hidden shadow-lg h-auto my-3'
                            >
                                <img src={card.url} alt="image"
                                    className='w-full h-[230px] object-cover'
                                />
                                <div className='p-4 flex flex-col gap-3'>
                                    <h1 className='text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold text-gray-400'>
                                        {card.text}
                                    </h1>
                                    <span className='text-yellow-400 text-sm sm:text-base flex gap-0.5'>
                                        {card.stars}
                                    </span>
                                    <p className='text-gray-500 text-sm'>
                                        {card.para}
                                    </p>
                                    <div className='flex flex-col items-start gap-2 md:flex-row md:justify-between w-full'>
                                        <h3 className='text-gray-500 text-sm sm:text-base'>
                                            from <span className='text-2xl md:text-3xl text-amber-500 font-medium'>{card.prise}</span>
                                        </h3>
                                        <button className='bg-amber-500 py-2 px-4 rounded-xl hover:bg-amber-400 transition-all duration-300 ease-out text-white font-medium w-1/2 mt-2'>
                                            Details
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>
            <Blog />
        </>

    )
}

export default Special
