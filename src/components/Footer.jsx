import { useState } from "react";

function Footer() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const validateEmail = (email) => {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    };

    const handleSubscribe = () => {
        setError("");
        setMessage("");

        if (!email) {
            setError("Please enter your email.");
            return;
        }

        if (!validateEmail(email)) {
            setError("Please enter a valid email.");
            return;
        }

        setLoading(true);

        // Simulate API
        setTimeout(() => {
            setLoading(false);
            setMessage("Successfully subscribed!");
            setEmail("");
        }, 1500);
    };

    return (
        <div className="bg-gray-700 text-white  relative mt-25">
            <div className="container mx-auto px-4 ">
                {/* Newsletter Box */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 
                    bg-gray-50 flex flex-col md:flex-row items-center justify-between py-8 px-12 
                    w-full md:w-[65%] rounded-2xl shadow-lg z-10 gap-4 ">

                    <h1 className="text-2xl text-gray-600 font-semibold">Our Newsletter</h1>

                    <div className="flex flex-col gap-2 w-full md:w-auto">
                        <div className="flex items-center gap-4 w-full">
                            <input
                                type="text"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="bg-amber-300 px-4 py-3 rounded-2xl text-gray-700 w-full md:w-auto"
                            />
                            <button
                                onClick={handleSubscribe}
                                disabled={loading}
                                className="bg-amber-500 py-3 px-5 rounded-2xl hover:bg-amber-400 transition disabled:opacity-60 disabled:cursor-not-allowed"
                            >
                                {loading ? "Subscribing..." : "Subscribe"}
                            </button>
                        </div>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        {message && <p className="text-green-600 text-sm">{message}</p>}
                    </div>
                </div>

                {/* Footer Content */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pt-30 md:pt-20 pb-6 mt-16 text-gray-300">
                    <div className="flex flex-col gap-4 text-center md:text-left">
                        <h1 className="text-3xl font-bold">Travellian</h1>
                        <p>© Travellian 2020 - All rights reserved</p>
                    </div>

                    <div>
                        <h1 className="font-semibold text-lg mb-2">Menu</h1>
                        <ul className="flex flex-col gap-2 text-sm">
                            {['Home', 'Explore', 'Travel', 'Blog', 'Pricing'].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="hover:text-white transition">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h1 className="font-semibold text-lg mb-2">Information</h1>
                        <ul className="flex flex-col gap-2 text-sm">
                            {['Destinations', 'Supports', 'Terms & Conditions', 'Privacy'].map((item, i) => (
                                <li key={i}>
                                    <a href="#" className="hover:text-white transition">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h1 className="font-semibold text-lg mb-2">Contact Info</h1>
                        <ul className="flex flex-col gap-2 text-sm">
                            <li><a href="#" className="hover:text-white transition">+123 456 789</a></li>
                            <li><a href="#" className="hover:text-white transition">info@travellian.com</a></li>
                            <li><a href="#" className="hover:text-white transition">1245, New York, USA</a></li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Footer;
