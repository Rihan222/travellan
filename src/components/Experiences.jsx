import ExperienCard from './ExperienCard'
function Experiences() {
    return (
        <>
            <div id='experience' className=" container mx-auto px-4  py-8 md:mt-14 lg:mt-20 ">

                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium pb-4">
                    Traveler’s Experiences
                </h1>
                <span className="block h-[2px] w-1/3 md:w-1/4 lg:w-1/5 bg-amber-500 mb-3"></span>
                <p className="text-gray-700">
                    Here some awesome feedback from our travelers
                </p>

            </div>
            <div className='flex justify-around flex-wrap gap-y-17 mt-11 pb-10'>
                {ExperienCard.map((card, index) => (
                    <div key={index} className='w-[350px] px-4 pt-11 pb-4 flex flex-col gap-4  bg-gray-100 relative shadow-2xl rounded-2xl'>
                        <img
                            src={card.url}
                            alt="img"
                            className='absolute w-14 h-14 rounded-full top-[-25px] left-1/2 -translate-x-1/2'
                        />
                        <p className='text-gray-600'>{card.text}</p>
                        <span className='flex gap-1 text-amber-400'>{card.stars}</span>
                        <h2 className='text-gray-600'>{card.name} <br /> <span>{card.lname}</span></h2>
                    </div>

                ))}
            </div>
        </>
    )
}

export default Experiences