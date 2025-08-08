import React from 'react';

const ContactSection = () => {
  return (
    <div className="bg-[#9F5CE1] py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-10">
        {/* Left Section */}
        <div className="w-full lg:w-1/2 flex items-center justify-start text-start text-white">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              Start Your AI <span className="font-extrabold">Journey</span>{' '}
              <span className="font-normal">with Us</span>
            </h2>
            <p className="mb-4">
              Transform your business with cutting-edge AI solutions tailored to your needs.
            </p>
            <p className="mb-6">
              Tell us what you’re looking for, and let’s build the future—together.
            </p>
            <div className="mb-4">
              <p className="font-semibold flex justify-left items-center gap-2">
                <i className="fas fa-phone-alt text-[#00786F]"></i> Let’s talk.
              </p>
              <a href="tel:1-800-621-7063" className="text-white font-bold block">
                +923142752016
              </a>
            </div>
            <div className="mb-4">
              <p className="font-semibold flex justify-left items-center gap-2">
                <i className="fas fa-envelope text-white"></i> Drop us a line.
              </p>
              <a href="mailto:noshaiautomation@gmail.com" className="text-white font-bold block">
                noshaiautomation@gmail.com
              </a>
            </div>
         
          </div>
        </div>

        {/* Right Section - Form */}
        <div className="w-full lg:w-1/2 bg-none p-8 rounded-md">
          <form className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="text"
                placeholder="First name*"
                className="w-full p-3 border border-black text-white rounded placeholder-[white] focus:outline-none focus:border-black"
                required
              />
              <input
                type="text"
                placeholder="Last name*"
                className="w-full p-3 border border-black text-white rounded placeholder-[white] focus:outline-none focus:border-black"
                required
              />
            </div>
            <input
              type="text"
              placeholder="Company name*"
              className="w-full p-3 border border-black text-white rounded placeholder-[white] focus:outline-none focus:border-black"
              required
            />
            <input
              type="email"
              placeholder="Your company email*"
              className="w-full p-3 border border-black text-white rounded placeholder-[white] focus:outline-none focus:border-black"
              required
            />
            <textarea
              placeholder="Tell us what type of solution you are looking for*"
              className="w-full p-3 border border-black text-white rounded placeholder-[white] focus:outline-none focus:border-black"
              rows="3"
              required
            ></textarea>
            <textarea
              placeholder="How did you hear about Nosh AI?*"
              className="w-full p-3 border border-black text-white rounded placeholder-[white] focus:outline-none focus:border-black"
              rows="2"
              required
            ></textarea>
            <button
              type="submit"
              className="bg-[#C95BA9] text-white px-6 py-3 rounded hover:bg-[#00635C] transition"
            >
              Submit
            </button>
          </form>

          <p className="text-xs mt-4 text-white">
            By submitting this form, you agree to our{' '}
            <a href="#" className="underline ">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
