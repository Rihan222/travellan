import { FaArrowRight } from "react-icons/fa";
import Trip from "./Trip";

function Blog() {
    return (
        <>
            <div id="blog" className='container mx-auto py-20 px-4'>


                <div>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium pb-4">
                        Our Blog
                    </h1>
                    <span className="block h-[2px] w-1/3 md:w-1/4 lg:w-1/5 bg-amber-500 mb-3"></span>
                    <p className="text-gray-700">
                        An insight the incredible experience in the world
                    </p>
                </div>
                <div className=" md:flex md:justify-between md:items-center  md:gap-6">
                    <div className=' w-full h-[300px] mt-8 relative overflow-hidden rounded-2xl md:w-1/2 md:h-full lg:h-[500px]'>
                        <img src="./images/image13.png" alt="img" className='w-full object-cover ' />
                    </div>
                    <div className=' flex flex-col gap-6 mt-8 md:w-1/2'>
                        <h1 className='text-3xl sm:text-3xl md:text-5xl lg:text-5xl font-semibold text-gray-800'>
                            Beautiful Italy
                            Let’s travel
                        </h1>
                        <p className='text-gray-700 tracking-wide leading-loose'>
                            But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born and I will give you a complete account of the system and expound the actual teachings of the great explorer of the truth, the master- builder of human happiness. No one rejects, dislike, or avoids plasure itself, because it is pleasure, but because those who do not know how to pursue pleasure rationally encounter consequences that are extremly painful. Nor again is there anyone who loves or pursues.
                        </p>
                        <a href="#" className=' text-amber-500 font-bold text-xl flex items-center gap-2 transition-all duration-300 ease-in hover:gap-4 hover:text-amber-400'>Read More <FaArrowRight /></a>
                    </div>

                </div>
            </div>
            <Trip />

        </>
    )
}

export default Blog