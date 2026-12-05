import React from 'react'
import freeShippingIcon from './img1_files/free-shipping-icon.png'
import certifiedOrganicIcon from './img1_files/certified-organic-icon.png'
import easyReturnsIcon from './img1_files/easy-returns-icon.png'
import quoteIcon from './img1_files/blockQuotes-icon-for-slider.png'
import ratingStar from './img1_files/rating-star.png'

const Home = () => {
    return (
        <>
            <div className='relative  flex  w-full  items-center px-6 py-10 '>
                <img src="https://mashroom-shopping-sadab.netlify.app/assets/icons/logo.svg" alt="logo" />
                <ul className='absolute left-1/2 flex -translate-x-1/2 items-center justify-center gap-5 font-bold'>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Products</a></li>
                    <li><a href="#">Reviews</a></li>
                </ul>
                <div className='ml-auto flex gap-5'>
                    <button className='font-bold'>Login</button>
                    <button className='rounded-2xl bg-amber-600 p-2 font-bold text-white'>Sign Up</button>
                </div>
            </div>

            <section className=' px-6 py-20 bg-amber-50 h-screen'>
                <div className='flex flex-col items-center gap-10 md:flex-row'>
                    <div className='flex-1'>
                        <p className='mt-4 max-w-xl text-black'>100% Natural Products</p>
                        <h1 className='text-4xl font-bold'>MUSHROOM</h1>
                        <p className='mt-4 max-w-xl text-gray-600'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>
                        <div className='mt-6 flex gap-5'>
                            <button className='rounded-b-md bg-amber-600 p-2 font-bold text-white'>Buy Now</button>
                            <button className='font-bold text-black outline-black'>Contact Us</button>
                        </div>
                        <div></div>
                    </div>
                    <div className='flex-1'>
                        <img className='w-full' src="https://mashroom-shopping-sadab.netlify.app/assets/vectors/header-illustration.png" alt="Mushrooms" />
                    </div>
                </div>
            </section>
            <section className='flex w-full flex-col items-center gap-7 bg-stone-50 px-6 py-20'>
                <p className='flex items-center justify-center text-orange-600 ' >S E R V I C E</p>
                <h1 className='text-center text-4xl font-bold'>WE OFFER FOR YOU</h1>
                <div className='grid w-full max-w-6xl grid-cols-1 overflow-hidden rounded-2xl border border-amber-200 bg-white shadow-sm md:grid-cols-3 md:divide-x md:divide-amber-200'>
                    <div className='border-b border-amber-200 p-8 transition-colors hover:bg-white md:border-b-0'>
                        <img className='w-5' src={freeShippingIcon} alt="Free shipping" />
                        <h1 className='text-2xl font-bold'>Free Shipping</h1>
                        <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                    </div>
                    <div className='border-b border-amber-200 p-8 transition-colors hover:bg-white md:border-b-0'>
                        <img className='w-5' src={certifiedOrganicIcon} alt="Certified organic" />
                        <h1 className='text-2xl font-bold'>Certified Organic</h1>
                        <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                    </div>
                    <div className='p-8 transition-colors hover:bg-white'>
                        <img className='w-5' src={easyReturnsIcon} alt="Easy returns" />
                        <h1 className='text-2xl font-bold'>Easy Returns</h1>
                        <p>It is a long established fact that a reader will be distracted by the readable content.</p>
                    </div>
                </div>
            </section>


            <section className=' px-6 py-20 bg-amber-50 h-screen'>
                <div className='flex flex-col items-center gap-10 md:flex-row'>
                    <div className='flex-1'>
                        <img className='w-full' src="https://mashroom-shopping-sadab.netlify.app/assets/vectors/simple-section-1.png" alt="Mushrooms" />
                    </div>
                    <div className='flex-1'>
                        <p className='mt-4 max-w-xl text-amber-600'>Details</p>
                        <h1 className='text-4xl font-bold'>Mushroom created in the laps of nature.</h1>
                        <p className='mt-4 max-w-xl text-gray-600'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>
                        <div className='mt-6 flex gap-5'>
                            <button className='rounded-b-md bg-amber-600 p-2 font-bold text-white'>Read More</button>

                        </div>
                    </div>
                </div>
            </section>
            <section className=' px-6 py-20 bg-amber-50 h-screen'>
                <div className='flex flex-col items-center gap-10 md:flex-row'>
                    <div className='flex-1'>
                        <p className='mt-4 max-w-xl text-black'>Details</p>
                        <h1 className='text-4xl font-bold'>Does your mushroom taste bad? Try us !</h1>
                        <p className='mt-4 max-w-xl text-gray-600'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>
                        <div className='mt-6 flex gap-5'>
                            <button className='rounded-b-md bg-amber-600 p-2 font-bold text-white'>Read More</button>

                        </div>
                    </div>
                    <div className='flex-1'>
                        <img className='w-full' src="https://mashroom-shopping-sadab.netlify.app/assets/vectors/simple-section-2.png" alt="Mushrooms" />
                    </div>
                </div>
            </section>

            <section className=' px-6 py-20 bg-amber-50 h-screen'>
                <div className='flex flex-col items-center gap-10 md:flex-row'>
                    <div className='flex-1'>
                        <img className='w-full' src="https://mashroom-shopping-sadab.netlify.app/assets/vectors/simple-section-3.png" alt="Mushrooms" />
                    </div>
                    <div className='flex-1'>
                        <p className='mt-4 max-w-xl text-amber-600'>Details</p>
                        <h1 className='text-4xl font-bold'>Mushrooms are very beneficial for the body</h1>
                        <p className='mt-4 max-w-xl text-gray-600'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>
                        <div className='mt-6 flex gap-5'>
                            <button className='rounded-b-md bg-amber-600 p-2 font-bold text-white'>Read More</button>

                        </div>
                    </div>
                </div>
            </section>

            <section className='flex flex-col justify-between  gap-20 items-center px-30 py-20 bg-amber-50  text-gray-900 overflow-hidden'>

                <div className='flex flex-col justify-center items-center  gap-2'>
                    <h1 className='font-bold text-5xl'>Customers Says About</h1>
                    <p>Bring your dream home to life with one-on-one design <span className='flex flex-col justify-center items-center'>help & hand-picked products.</span></p>

                </div>


                <div className='flex gap-5 overflow-x-auto'>

                    <div className='flex flex-col gap-10 border-1 p-10  rounded-2xl'>

                        <div className='flex flex-col gap-3'>

                            <img src={quoteIcon} alt="Quote" className='w-[23px]' />
                            <p className='text-[15px] w-[350px] font-[498]'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>

                        </div>

                        <div className='flex gap-5 border-t-1 pt-5'>
                            <div>
                                <img src="/man1.png" alt="profile" />
                            </div>
                            <div>
                                <h1>Mnadala Zokie</h1>
                                <p>CEO of Creative Hub</p>
                            </div>
                            <div className='flex gap-1'>
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                            </div>

                        </div>



                    </div>
                    <div className='flex flex-col gap-10 border-1 p-10  rounded-2xl'>

                        <div className='flex flex-col gap-3'>

                            <img src={quoteIcon} alt="Quote" className='w-[23px]' />
                            <p className='text-[15px] w-[350px] font-[498]'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>

                        </div>

                        <div className='flex gap-5 border-t-1 pt-5'>
                            <div>
                                <img src="/man1.png" alt="profile" />
                            </div>
                            <div>
                                <h1>Mnadala Zokie</h1>
                                <p>CEO of Creative Hub</p>
                            </div>
                            <div className='flex gap-1'>
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                            </div>

                        </div>



                    </div>
                    <div className='flex flex-col gap-10  bg-white p-10  rounded-2xl'>

                        <div className='flex flex-col gap-3'>

                            <img src={quoteIcon} alt="Quote" className='w-[23px]' />
                            <p className='text-[15px] w-[350px] font-[498]'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>

                        </div>

                        <div className='flex gap-5 border-t-1 pt-5'>
                            <div>
                                <img src="/man1.png" alt="profile" />
                            </div>
                            <div>
                                <h1>Mnadala Zokie</h1>
                                <p>CEO of Creative Hub</p>
                            </div>
                            <div className='flex gap-1'>
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                            </div>

                        </div>



                    </div>
                    <div className='flex flex-col gap-10 border-1 p-10  rounded-2xl'>

                        <div className='flex flex-col gap-3'>

                            <img src={quoteIcon} alt="Quote" className='w-[23px]' />
                            <p className='text-[15px] w-[350px] font-[498]'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>

                        </div>

                        <div className='flex gap-5 border-t-1 pt-5'>
                            <div>
                             <img src="/man1.png" alt="profile" />
                            </div>
                            <div>
                                <h1>Mnadala Zokie</h1>
                                <p>CEO of Creative Hub</p>
                            </div>
                            <div className='flex gap-1'>
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                            </div>

                        </div>



                    </div>
                    <div className='flex flex-col gap-10 border-1 p-10  rounded-2xl'>

                        <div className='flex flex-col gap-3'>

                            <img src={quoteIcon} alt="Quote" className='w-[23px]' />
                            <p className='text-[15px] w-[350px] font-[498]'>Mushrooms are edible fungus that can provide several important nutrients. The many kinds of mushroom have varying compositions and nutritional profiles.</p>

                        </div>

                        <div className='flex gap-5 border-t-1 pt-5'>
                            <div>
                                <img src="/man1.png" alt="profile" />
                            </div>
                            <div>
                                <h1>Mnadala Zokie</h1>
                                <p>CEO of Creative Hub</p>
                            </div>
                            <div className='flex gap-1'>
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                                <img src={ratingStar} alt="Rating star" className='h-[12px] w-[12px]' />
                            </div>

                        </div>



                    </div>

                </div>


            </section>

            <section className='flex flex-col items-center gap-3 bg-amber-50 px-6 py-12 text-center'>
                <h1 className='text-4xl font-bold'>Subscribe to our Newsletter</h1>
                <p>Mushrooms are edible fungus that can provide <span className='flex flex-col justify-center items-center'> several important nutrients.</span></p>
                <div className="mx-auto mt-3 flex h-[80px] w-full max-w-[855px] overflow-hidden rounded-2xl border border-gray-300">
                    <input type="email" placeholder='Enter your email' className="min-w-0 flex-1 bg-transparent px-10 text-lg font-medium outline-none placeholder:text-gray-600" />
                    <button className="w-[150px] bg-[#f4510b] text-lg font-bold text-white transition hover:bg-[#d94306]">Subscribe</button>

                </div>
            </section>

        </>
    )
}

export default Home