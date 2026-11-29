import React from 'react'
import Link from 'next/link'
import '../privacy-policy/privacyPolicy.css'

export default function page() {
    return (
        <>
            
            <h1 className='text-3xl font-bold text-center'>Privacy Policy</h1>
            <nav className="flex justify-center items-center border-b py-3" aria-label="Breadcrumb">
                <ol className="inline-flex items-center space-x-2 rtl:space-x-reverse">
                    <li className="inline-flex items-center">
                        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-[#c09578] dark:text-gray-400">
                            Home
                        </Link>
                    </li>
                    <li>
                        <div className="flex items-center">
                            <svg className="rtl:rotate-180 w-3 h-3 text-gray-400" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 9 4-4-4-4" />
                            </svg>
                            <a href="#" className="text-sm font-medium ms-2 text-[#c09578]">Privacy Policy</a>
                        </div>
                    </li>

                </ol>
            </nav>

            <div className="max-w-[1320px] mx-auto px-3 py-5 grid grid-cols-1 gap-6 text-black">
                <ol>
                    <li>Who We Are.</li>
                    <p>I'm the furniture products based store. Our Website is available at <Link href={'/'} className='text-[#c09578] group hover:underline'>http://localhost:3000</Link></p>
                    <li>What personal data we collect and why we collect it
                        <ul className='ms-5'>
                            <li>Comments: When visitors leave comments on the site we collect the data shown in the comments form, and also the visitor’s IP address and browser user agent string to help spam detection.
                                An anonymized string created from your email address (also called a hash) may be provided to the Gravatar service to see if you are using it. After approval of your comment, your profile picture is visible to the public in the context of your comment.</li>
                            <li>Media: If you upload images to the website, you should avoid uploading images with embedded location data (EXIF GPS) included. Visitors to the website can download and extract any location data from images on the website.</li>
                            <li>Cookies: When you comment, you can save your name, email, and website in cookies for one year.
                                Login sets temporary cookies to check browser compatibility (deleted on close), and others to save login and display settings. Login cookies last 2 days (2 weeks with "Remember Me"), and display settings for 1 year. Logging out removes login cookies. Editing or publishing a post sets a 1-day cookie storing the post ID (no personal data).
                            </li>
                            <li>Embedded content from other websites: Articles on this site may include embedded content (e.g. videos, images, articles, etc.). Embedded content from other websites behaves in the exact same way as if the visitor has visited the other website. These websites may collect data about you, use cookies, embed additional third-party tracking, and monitor your interaction with that embedded content, including tracking your interaction with the embedded content if you have an account and are logged in to that website.</li>
                            
                        </ul>
                    </li>
                    <li>How long we retain your data</li>
                    <p>If you leave a comment, the comment and its metadata are retained indefinitely. This is so we can recognize and approve any follow-up comments automatically instead of holding them in a moderation queue.

                        For users that register on our website (if any), we also store the personal information they provide in their user profile. All users can see, edit, or delete their personal information at any time (except they cannot change their username). Website administrators can also see and edit that information.</p>
                    <p></p>
                    <li>What rights you have over your data</li>
                    <p>
                        If you have an account on this site, or have left comments, you can request to receive an exported file of the personal data we hold about you, including any data you have provided to us. You can also request that we erase any personal data we hold about you. This does not include any data we are obliged to keep for administrative, legal, or security purposes.</p>
                    <li>Where we send your data</li>
                    <p>Visitor comments may be checked through an automated spam detection service.</p>

                </ol>
            </div>

            

        </>
    )
}
