import React from 'react'
import { assets } from '../assets/assets'
import { toast } from 'react-toastify';

const Footer = () => {
     const [result, setResult] = React.useState("");
    
      const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Subscribing....");
        const formData = new FormData(event.target);
    
        formData.append("access_key", "df6e25c2-1fde-4fbb-a98f-f140b52539c3");
    
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });
    
        const data = await response.json();
    
        if (data.success) {
          setResult("");
          toast.success("Subscribed Successfully")
          event.target.reset();
        } else {
          console.log("Error", data);
          toast.error(data.message)
          setResult("");
        }}
  return (
    <div className='pt-10 pl-7 md:px-20 lg:px-32 sm:ml-3 bg-gray-900 w-full overflow-hidden ' id='Footer'>
      <div className='container mx-auto flex flex-col md:flex-row justify-between items-start'>
        <div className='w-full md:w-1/3 mb-8 md:mb-0'> <img src={assets.logo_dark} alt="" />
        <p className='text-gray-400 mt-4'>Discover your dream property with our modern real estate platform. Browse premium homes, apartments, and commercial spaces with detailed information, high-quality images, and easy search options. We help you find the perfect property that matches your lifestyle and budget.</p></div>
        <div className='w-full  md:w-1/5 mb-8 md:mb-0'>
            <h3 className='text-white text-lg font-boldmb-4'>Company</h3>
            <ul className='flex flex-col gap-2 text-gray-400'>
                <a href="#header" className='hover:text-white'>Home</a>
                <a href="#About" className='hover:text-white'>About Us</a>
                <a href="#Contact" className='hover:text-white'>Home</a>
                <a href="#" className='hover:text-white'>Privacy</a>

            </ul>
        </div>
        <div className='w-full md:w-1/3'>
            <h3 className='text-white text-lg font-boldmb-4'>Subscribe to our newsletter</h3>
            <p className='text-gray-400 mb-4 max-w-80' >The latest news, articles, and resourses, sent to your inbox weekly</p>
            <div className='flex gap-2'>
                <form onSubmit={onSubmit} >
                    <input type="email" placeholder='Enter your Email' name="email" className='p-2 rounded bg-gray-800 text-gray-400 border border-gray-700 focus:outline-none md:w-auto'  />
                <button  className='py-2 px-4 bg-blue-500 text-white rounded'>{result ? result : "Subscribe"}</button>
                </form>
            </div>
        </div>
      </div>

      <div className='border-t border-gray-700  py-4 mt-10 text-center text-gray-400'>
        Copyright 2026 @ RealState. All Right Reserved
      </div>
    </div>
  )
}

export default Footer
