import { useEffect, useState } from "react";
import { CiMenuFries } from "react-icons/ci";

function Header() {
    const links = [
        { name: 'Home', href: '#hero' },
        { name: 'Explore', href: '#image' },
        { name: 'Travel', href: '#tt' },
        { name: 'Blog', href: '#blog' },
        { name: 'Pricing', href: '#travel' },
    ];


    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 600);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <nav className={`${scrolled ? 'bg-black/25 text-white shadow-md ' : 'bg-black/10 text-white'} backdrop-blur-lg fixed top-0 left-0 right-0 z-20 transition-colors duration-300`}>
                <div className={`${scrolled ? 'container mx-auto py-3.5 px-4 flex justify-between items-center transition-all duration-300 ease-out' : 'py-5 container mx-auto px-4 flex justify-between items-center transition-all duration-300 ease-out'} `}>
                    <h1 className="text-2xl font-bold">Travellian</h1>

                    <ul className="hidden md:flex space-x-4">
                        {links.map((link, index) => (
                            <li key={index}>
                                <a href={link.href} className="font-medium hover:text-amber-400">
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>

                    <div className="hidden md:flex items-center space-x-4 font-medium">
                        <a href="#">Login</a>
                        <button className="bg-amber-500 py-2 px-4 rounded-xl hover:bg-amber-400 transition-all duration-300 ease-out">
                            <a href="#">Sign up</a>
                        </button>
                    </div>

                    <button onClick={() => setOpen(!open)} className="md:hidden text-2xl hover:text-amber-400">
                        <CiMenuFries />
                    </button>
                </div>
            </nav>

            <div
                className={`z-20 fixed top-24 left-1/2 transform -translate-x-1/2 shadow-2xl border-[1px] origin-top border-white py-2 px-4 pb-4 text-white text-center bg-black/25 backdrop-blur-lg w-[80%] rounded-2xl md:hidden transition-transform duration-300 ease-out ${open ? 'scale-y-100' : 'scale-y-0 pointer-events-none'}`}
            >
                <ul className="flex flex-col space-y-4">
                    {links.map((link, index) => (
                        <li key={index}>
                            <a href={link.href} className="block py-2 font-medium text-white  hover:text-amber-400">
                                {link.name}
                            </a>
                        </li>
                    ))}
                    <div className="flex flex-col space-y-4 mt-2 font-medium">
                        <a href="#" className="bg-green-600 py-2 px-4 rounded-xl hover:bg-green-400 transition-all duration-300 ease-out">Login</a>
                        <button className="bg-amber-500 py-2 px-4 rounded-xl hover:bg-amber-400 transition-all duration-300 ease-out">
                            <a href="#">Sign up</a>
                        </button>
                    </div>
                </ul>
            </div>
        </>
    );
}

export default Header;
