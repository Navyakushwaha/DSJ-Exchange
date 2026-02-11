import { HiOutlineSpeakerWave } from "react-icons/hi2";
import { MdPlayArrow } from "react-icons/md";
import { RiShieldCheckLine } from "react-icons/ri";
import { FaRegCopyright } from "react-icons/fa";
import { IoPersonOutline } from "react-icons/io5";
import { BsGlobeAmericas } from "react-icons/bs";
import { FaApple } from "react-icons/fa";
import { IoLogoAndroid } from "react-icons/io";

import React from 'react';
// import { TrendingUp, Shield, Zap, Menu, X } from 'lucide-react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const data = [
    {
        name: "BTCUSDT",
        price: "69106.28",
        change: "+0.00",
        color: "bg-green-900/40",
        icon: "/images/icon1.png",
    },
    {
        name: "ETHUSDT",
        price: "2030.58",
        change: "+0.00",
        color: "bg-green-900/40",
        icon: "/images/icon2.png",
    },
    {
        name: "TRXUSDT",
        price: "0.27753",
        change: "+0.03",
        color: "bg-green-900/40",
        icon: "/images/icon3.png",
    },
    {
        name: "XRPUSDT",
        price: "1.4187",
        change: "-0.02",
        color: "bg-red-900/40",
        icon: "/images/icon4.png",
    },
];

const Topcard = [
    {
        "title": "Bitcoin liquidated $1.8 billion in 48 hours, erasing gains from 2026.",
        "image": "/images/card-img4.png"
    },
    {
        "title": "How MegaETH achieved its 15K–35K TPS target during a 7-day mainnet stress test.",
        "image": "/images/card-img1.png"
    },
    {
        "title": "The price of Bitcoin fluctuates between $90,000 and $94,000 - a major market trend.",
        "image": "/images/card-img3.png"
    },
    {
        "title": "South Korea will lift the ban on enterprises’ investment in cryptocurrencies.",
        "image": "/images/card-img2.png"
    }
]

const Middlecard = [
    {
        "title": "Polymarket traders believe that the probability of Bitcoin reaching $150,000 this year is only 21%.",
        "date": "2026-01-02",
        "image": "/images/mcard1.png"
    },
    {
        "title": "El Salvador is fully committed to Bitcoin and artificial Bitcoin?",
        "date": "2025-12-20",
        "image": "/images/mcard2.png"
    },
    {
        "title": "Bitcoin - Will 2026 be a 'slump year' for Bitcoin's future?",
        "date": "2025-12-20",
        "image": "/images/mcard3.png"
    },
    {
        "title": "Here's what happened in the cryptocurrency field",
        "date": "2025-12-20",
        "image": "/images/mcard4.png"
    }
]

const Bottomcard = [
    {
        "title": "Safe and stable",
        "desc": "The top-notch technical team, comprehensive security protection, and stable concurrent transactions.",
        "icon": <RiShieldCheckLine />
    },
    {
        "title": "Professional compliance",
        "desc": "Professional operation team, blockchain experience, financial trading license, and deposit guarantee.",
        "icon": <FaRegCopyright />
    },
    {
        "title": "User first",
        "desc": "Facing the global market, multi-language support, 24/7 uninterrupted professional customer service.",
        "icon": <IoPersonOutline />
    },
    {
        "title": "High performance",
        "desc": "With 300,000 transactions per second, the order response time is less than 1 millisecond.",
        "icon": <BsGlobeAmericas />
    }
]

const HomeComponenet = () => {
    const [isMenuOpen, setIsMenuOpen] = React.useState(false);
    return (
        <>
            <header>
                <div className="h-auto lg:h-100 bg-cover bg-[#0b1220] lg:bg-[url('/images/header.png')]">
                    <div className="px-5 lg:px-20 lg:py-30 py-10">
                        <h2 className="text-3xl lg:text-5xl text-white">DSJ Exchange</h2>
                        <button className="lg:h-10 h-12 text-gray-800 lg:text-blue-100 w-full lg:w-40 lg:text-sm text-xl font-semibold bg-orange-400 rounded-sm  mt-10">Sign up now</button>
                    </div>
                    <div></div>
                </div>
            </header>

            {/* ====small para===== */}
            <div className="hidden lg:flex  border-b border-gray-600 py-2 px-13 bg-[#0b1220] text-gray-400 text-sm gap-55">
                <div className="flex">
                    <div className="mt-1"><HiOutlineSpeakerWave /></div>
                    <div className="ml-3">
                        <p>Good news: DSJX successfully applied for a SEC licence from the U.S. Securities and Exchange
                            Commision on July 11, 2025. CLK:0002078856</p>
                    </div>
                </div>
                <div className="flex text-orange-500 text-sm">
                    <div> More</div>
                    <div className="mt-1"><MdPlayArrow /></div>
                </div>
            </div>

            {/* ======Graph Section======= */}
            <div className="bg-[#0b1220] px-6 py-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {data.map((item, index) => (
                        <div
                            key={index}
                            className={`${item.color} p-5 rounded-xl flex items-center justify-between shadow-md`}
                        >
                            <div className="flex items-center gap-3">
                                <div className="text-2xl">
                                    <img className="h-12" src={item.icon} />
                                </div>
                                <div>
                                    <p className="text-white text-sm">{item.name}</p>
                                    <p className="text-lg text-emerald-600">{item.price}</p>
                                </div>
                            </div>

                            <div className="text-green-400 text-sm">
                                {item.change}
                                <div className="mt-2 w-20 h-10 bg-gradient-to-r from-green-400/40 to-transparent rounded"></div>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* ======Top card section===== */}
            <div className="bg-[#0b1220] py-10 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                    {Topcard.map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#111827] rounded-sm overflow-hidden shadow-lg "
                        >
                            <img
                                src={item.image}
                                className="h-44 w-full object-cover"
                            />
                            <div className="p-5">
                                <p className="text-white  text-[12px] font-semibold line-clamp-3">
                                    {item.title}
                                </p>
                            </div>
                        </div>
                    ))}

                </div>
            </div>

            {/* ====== New Section==== */}
            <div className="bg-[#0b1220] text-white px-6 py-10">
                <div className="max-w-7xl mx-auto">

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-lg font-semibold">DSJ Exchange Cryptocurrencies News</h2>
                        <button className="text-gray-400 hover:text-white">More</button>
                    </div>

                    <div className=" flex flex-wrap lg:flex-nowrap gap-5">
                        <div className="w-full lg:w-7/12">
                            <img
                                src="/images/card-img4.png"
                                className="rounded-sm w-full h-[300px] object-cover"
                                alt=""
                            />
                        </div>

                        <div className=" w-full lg:w-5/12">
                            <p className="text-gray-400 text-sm">2026-01-22</p>
                            <h3 className="text-[13px] font-normal mt-2">Bitcoin liquidated $1.8 billion in 48 hours, erasing gains from 2026.</h3>

                            <div className="mt-4 space-y-3 text-gray-300 text-sm leading-relaxed">
                                <p>Bitcoin erased its monthly gains, falling below $88,000 and wiping out $225 billion in market capitalization from the cryptocurrency market.",
                                    "Bitcoin fell another 4% on Tuesday, impacted by tariff threats from US President.",
                                    "Later Tuesday its lowest level since December 31.</p>

                                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit fugiat quia aut dolor veritatis consequuntur!</p>
                            </div>

                            <button className="mt-6 bg-orange-500 px-6 py-2 rounded text-sm font-semibold">
                                View Details
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* =====Middle Card Section==== */}
            <div className="bg-[#0b1220] px-6 pb-5">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {Middlecard.map((item, i) => (
                            <div key={i} className="group">

                                <div className="rounded-sm bg-[#111827]">
                                    <img
                                        src={item.image}
                                        className="w-full h-50 object-cover"
                                    />
                                </div>

                                <div className="mt-4">
                                    <p className="text-white text-[13px] font-normal line-clamp-2">
                                        {item.title}
                                    </p>
                                    <p className="text-gray-400 text-xs mt-2">{item.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ====Bottom Card Section====*/}
            <div className="bg-[#0b1220] py-12 px-6 text-white">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-semibold">Our Advantages</h2>
                    <p className="text-gray-400 mt-2 text-[13px] max-w-5xl">
                        DSJ Exchange is a high-performance open-source blockchain platform designed
                        to support and operate a secure, compliant and predictable digital infrastructure.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
                        {Bottomcard.map((item, i) => (
                            <div key={i} className="bg-[#111827] p-6 rounded-sm">
                                <div className="text-6xl ml-25 text-white mb-4 text-center">{item.icon}</div>
                                <h3 className="text-sm font-semibold text-center">{item.title}</h3>
                                <p className="text-gray-400 text-sm mt-3 leading-relaxed">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* ====AboutUs Section==== */}
            <div className="bg-[#0b1220] text-white py-2 px-6">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-2xl font-semibold mb-6">About US</h2>
                    <div className="bg-[#111827] p-6 rounded-sm flex flex-wrap lg:flex-nowrap gap-5 items-center">
                        <div className="text-gray-400 text-sm leading-relaxed w-full lg:w-5/12">
                            DSJ Exchange Global Professional Station is an innovative digital asset trading users around the world, focusing on discovering and opportunities. Currently, the platform provides trading and financial services and is headquartered in Australia and operated by a professional DSJ Exchange team. As the world's leading blockchain asset financial service provider, DSJ Exchange has provided high-quality services to millions of users from more than 130 countries and regions including Singapore, covering trading business and operation service systems, and are committed to providing users with a safe, convenient trading experience.
                        </div>
                        <div className="w-full lg:w-7/12">
                            <img
                                src="/images/about.png"
                                alt="About"
                                className="w-full h-[260px] object-cover rounded-sm"
                            />
                        </div>

                    </div>
                </div>
            </div>

            {/* ====Trade Section===== */}
            <div className="bg-[#0b1220] text-white py-2 px-6 ">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap lg:flex-nowrap gap-10">
                        <div className=" w-full lg:w-5/12 ">
                            <div className="pt-5">
                                <h3 className="text-xl font-semibold">Trade anyTime, anywhare</h3>
                                <p className="text-sm text-gray-500">Lorem ipsum dolor sit, amet consectetur adipisicing elit. Dignissimos, eligendi recusandae alias ipsum saepe ipsam?</p>
                            </div>
                            <div className="flex">
                                <div className="h-40 mt-5">
                                    <img className="h-full" src="/images/bulletes.png" />
                                </div>
                                <div className="mt-5 ml-3">
                                    <ul className="text-[13px]">
                                        <li className="pb-3">View Live quotes at a time</li>
                                        <li className="pb-4">Buy and sell BTC, ETH, XRP and other digital assets with ease</li>
                                        <li className="pb-4">Get alerts on price changes in the Cryptocurrencies you follow</li>
                                        <li className="pb-5">View bitcoin spot loan, term loan and option prices</li>
                                        <li className="pb-3">Compare Cryptocurrency prices on various exchanges</li>
                                    </ul>
                                </div>
                            </div>

                            <div className="flex p-5 gap-5">
                                <div>
                                    <div className="flex border py-1 px-4">
                                        <div className="text-2xl"><FaApple /></div>&nbsp;
                                        <div>App Store</div>
                                    </div>
                                    <div className="flex border py-1 px-4 mt-2">
                                        <div className="text-2xl"><IoLogoAndroid /></div>&nbsp;
                                        <div>Android</div>
                                    </div>
                                </div>
                                <div>
                                    <img className="h-18" src="/images/qr.png" />
                                </div>
                            </div>
                        </div>
                        <div className="w-full lg:w-7/12">
                            <img src="/images/laptop.png" />
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomeComponenet;