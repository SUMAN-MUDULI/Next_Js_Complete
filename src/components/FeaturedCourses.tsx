'use client'

import React from 'react'
import Link from "next/link"
import courseData from "@/data/music.courses.json"
import { BackgroundGradient, GridSmallBackgroundDemo } from "./ui/Spotlight"
import { Spotlight, Button, InfiniteMovingCards } from "./ui/Spotlight";
import { nav } from "@/utils/nav";
interface Course {
  id: number,
  title: string,
  slug: string,
  description: string,
  price: number,
  instructor: string,
  isFeatured: boolean,
}


function FeaturedCourses() {
  const featuredCourses = courseData.courses.filter((course: Course) => course.isFeatured)
  return (
    <div className='py-12 bg-gray-900'>
      <div>
        <div className='text-center'>
          <h2 className='text-base text-teal-600 font-semibold tracking-wide uppercase'>featured courses
          </h2>
          <p className='mt-2 text-3xl leading-8 font-extrabold tracking-tight text-white
                    sm:text-4xl '> Learn With the Best</p>
        </div>
      </div>

      <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-center p-5'>
        {
          featuredCourses.map((course: Course) => (
            <div key={course.id} className="flex justify-center">
              <BackgroundGradient className="rounded-[22px] max-w-sm p-4 sm:p-10 bg-white dark:bg-zinc-900"> {/*  flex flex-col rounded-[22px] max-w-sm  bg-white dark:bg-zinc-900 overflow-hidden h-full  */}
                <div className='p-4 sm:p-6 flex flex-col items-center text-center flex-grow'>
                  <p className='text-lg sm:text-xl text-black mt-4 mb-2 dark:text-neutral-200 '>{course.title}</p>
                  <p className='text-sm text-neutral-600 dark:text-neutral-400 flex-grow '>{course.description}</p>
                  <Link href={`/courses/${course.slug}`}>Purchish Now</Link>
                </div>
              </BackgroundGradient>
            </div>
          ))
        }
      </div>

      <div className='mt-20 text-center'>
        <Link href={"/courses"}><Button>View All Courses</Button> </Link>
      </div>
    </div>
  )
}

export default FeaturedCourses



export function InfiniteMovingCardsDemo() {
  return (
    <div className='h-[40rem] w-full dark:bg-black  relative flex flex-col items-center justify-center overflow-hidden
   bg-white '>
      <div
        className={nav(
          "absolute inset-0",
          "[background-size:40px_40px]",
          "[background-image:linear-gradient(to_right,#e4e4e7_1px,transparent_1px),linear-gradient(to_bottom,#e4e4e7_1px,transparent_1px)]",
          "dark:[background-image:linear-gradient(to_right,#262626_1px,transparent_1px),linear-gradient(to_bottom,#262626_1px,transparent_1px)]",
        )}
      />

      <h1 className='text-3xl font-bold text-center mb-8 mt-4'>Hear Our Harmany: Voice Of Success </h1>
      <div className='flex justify-center w-full overflow-hidden px-4 sm:px-6 lg:px-8 '>
        <div className="w-full max-w-6xl">

          <InfiniteMovingCards
            items={testimonials}
            direction="right"
            speed="fast"
          />
        </div>
      </div>
    </div>


  );
}

const testimonials = [
  {
    quote:
      "It was the best of times, it was the worst of times, it was the age of wisdom, it was the age of foolishness, it was the epoch of belief, it was the epoch of incredulity, it was the season of Light, it was the season of Darkness, it was the spring of hope, it was the winter of despair.",
    name: "Charles Dickens",
    title: "A Tale of Two Cities",
  },
  {
    quote:
      "To be, or not to be, that is the question: Whether 'tis nobler in the mind to suffer The slings and arrows of outrageous fortune, Or to take Arms against a Sea of troubles, And by opposing end them: to die, to sleep.",
    name: "William Shakespeare",
    title: "Hamlet",
  },
  {
    quote: "All that we see or seem is but a dream within a dream.",
    name: "Edgar Allan Poe",
    title: "A Dream Within a Dream",
  },
  {
    quote:
      "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    name: "Jane Austen",
    title: "Pride and Prejudice",
  },
  {
    quote:
      "Call me Ishmael. Some years ago—never mind how long precisely—having little or no money in my purse, and nothing particular to interest me on shore, I thought I would sail about a little and see the watery part of the world.",
    name: "Herman Melville",
    title: "Moby-Dick",
  },
];


