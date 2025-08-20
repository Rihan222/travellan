import { useState } from "react";
import { FaArrowRight } from "react-icons/fa";
function Hero() {
    const [person, setPerson] = useState("1");
    const [checkIn, setCheckIn] = useState("2025-09-18");
    const [checkOut, setCheckOut] = useState("2025-10-18");
    const [select, setSelect] = useState("Syria")
    const handelSelect = (e) => {
        setSelect(e.target.value)
    }
    const handelPerson = (e) => {
        setPerson(e.target.value)
    }
    const handelCheckin = (e) => {
        setCheckIn(e.target.value)
    }
    const handelCheckout = (e) => {
        setCheckOut(e.target.value)
    }
    return (
        <>
            <div id="hero" className="bg-[url('/images/travel1.jpg')] bg-cover bg-center ">
                <div className=" container mx-auto h-screen flex flex-col justify-center items-start text-white px-4">
                    <div className=" text-white max-w-2xl font-medium">
                        <h1 className="text-3xl md:text-4xl lg:text-5xl py-5">Start your unforgettable
                            journey with us.</h1>
                        <p > The best travel for your jouney begins now</p>
                    </div>
                </div>
                <div className="relative md:absolute bottom-20 md:bottom-30 z-10 w-[95%] h-[590px] flex-col rounded-2xl mx-auto md:w-[80%] md:h-36 bg-white md:rounded-e-2xl md:rounded-s-none md:p-0 flex justify-around items-center ">
                    <div className=" w-full h-full md:flex items-center justify-around">
                        <label className="m-3 gap-y-3.5 text-sm font-medium text-gray-700 flex items-center justify-end gap-x-5 h-[75.5%] w-full pe-5 flex-wrap">

                            <div className="flex flex-col w-full  md:w-1/5 mb-2">
                                <span className="mb-4 md:mb-1 text-sm text-gray-500">Destination</span>
                                <select value={select} onChange={handelSelect} className="appearance-auto bg-white text-gray-700 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500">
                                    <option value="Dubai">Dubai</option>
                                    <option value="Syria">Syria</option>
                                    <option value="Türkiye">Türkiye</option>
                                    <option value="Qatar">Qatar</option>
                                </select>
                            </div>

                            <div className="flex flex-col w-full  md:w-1/5 mb-2">
                                <span className="mb-4 md:mb-1 text-sm text-gray-500">Person</span>
                                <select value={person} onChange={handelPerson} className="appearance-auto bg-white text-gray-700 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500">
                                    <option value="Dubai">1</option>
                                    <option value="Syria">2</option>
                                    <option value="Türkiye">3</option>
                                    <option value="Qatar">4</option>
                                </select>
                            </div>

                            <div className="flex flex-col w-full  md:w-1/5 mb-2">
                                <span className="mb-4 md:mb-1 text-sm text-gray-500"> Check in</span>
                                <input
                                    type="date"
                                    value={checkIn}
                                    onChange={handelCheckin}
                                    className="appearance-auto bg-white text-gray-700 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                                />
                            </div>


                            <div className=" flex flex-col w-full  md:w-1/5 mb-2">
                                <span className="mb-4 md:mb-1 text-sm text-gray-500"> Check out</span>
                                <input
                                    type="date"
                                    value={checkOut}
                                    onChange={handelCheckout}
                                    className="appearance-auto bg-white text-gray-700 px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
                                />
                            </div>


                        </label>

                        <button className="mt-8 md:mt-0 py-3.5 rounded-b-2xl w-full bg-amber-400 md:h-full md:w-[17%] text-white text-3xl font-medium flex items-center justify-center gap-x-3.5 md:rounded-s-none md:rounded-e-2xl hover:bg-amber-500">Book <br /> Now <FaArrowRight /></button>
                    </div>


                </div>


            </div>

        </>
    )
}
export default Hero