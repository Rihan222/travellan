import Experiences from './Experiences';
import TripCard from './TripCard';
function Trip() {
    return (
        <>
            <div id='travel' className="container mx-auto px-4 py-8">


                <div className=" mt-10 px-4 flex flex-col lg:flex-row lg:justify-between lg:items-center gap-6">


                    <div className='  lg:w-[30%] '>
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium pb-4">
                            Trip Planners
                        </h1>
                        <span className="block h-[2px] w-1/3 md:w-1/4 lg:w-1/5 bg-amber-500 mb-3"></span>
                        <p className="text-gray-700">
                            20 years from now you will be more disappointed by the things that you didn’t do. Stop regretting and start travelling, start throwing off the bowlines.
                        </p>



                        <div className="relative mt-9 w-fit z-10 ml-4">

                            <div className="w-[50px] h-[50px] bg-gray-600 absolute top-6 left-39 z-0"></div>
                            <div className="w-[50px] h-[50px] bg-gray-800 absolute bottom-6 right-39 z-0"></div>


                            <a
                                href="#"
                                className="bg-amber-500 py-3 px-4 rounded-xl text-white text-xl hover:bg-amber-400 transition-all duration-300 ease-out relative z-10 inline-block font-medium"
                            >
                                View all trip plans
                            </a>
                        </div>


                    </div>









                    {TripCard.map((card, index) => (
                        <div
                            key={index}
                            className='flex flex-col gap-4 h-[400px] mt-14 shadow-lg p-4 rounded-2xl hover:scale-105 transition-all duration-300 ease-in-out'
                        >
                            <div className='w-full h-[300px] overflow-hidden rounded-2xl mb-5'>
                                <img src={card.url} alt="img" className='w-full h-full object-cover' />
                            </div>
                            <div className='flex items-center justify-between text-xl font-medium text-gray-800'>
                                <h1>{card.text}</h1>
                                <span>{card.day}</span>
                            </div>
                            <h1 className='text-2xl font-medium text-gray-900'>{card.text2}</h1>
                            <div className='flex items-center justify-between text-sm'>
                                <span className='flex gap-1 text-amber-400'>{card.stars}</span>
                                <span className='text-gray-900'>{card.time}</span>
                            </div>
                        </div>
                    ))}










                </div>

            </div>
            <Experiences />

        </>
    )
}

export default Trip