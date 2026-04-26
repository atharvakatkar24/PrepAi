import Link from 'next/link'
import React from 'react'
import { Button } from './ui/button'

const HeroSection = () => {
  return (
    <section className='w-full pt-36 md:pt-48 pb-10'>
        <div className='space-y-6 text-center'>
            <div className='space-y-6 mx-auto'>
                <h1 className='text-4xl font-bold md:text-6xl lg:text-7xl xl:text-8xl gradient-title'>Your AI CareerCoach for 
                <br />
                Professional Success and Growth
                </h1>
                <p className='mx-auto max-w-180 text-muted-foreground md:text-xl'>
                    Advance your career with personalized guidance, interview preparation, and AI-powered tools for job success.
                </p>
            </div>

            <div className='flex justify-center space-x-4'>
                <Link href="/dashboard">
                    <Button size='lg' className="px-8">Get Started</Button>
                </Link>

                <Link href="/dashboard">
                    <Button size='lg' variant="outline" className="px-8">Watch Demo</Button>
                </Link>
            </div>

            
        </div>
    </section>
  )
}

export default HeroSection