import Image from "next/image"

const HeroCampusChapter = () => {
  return (
    <div className="flex flex-row lg:flex-row items-center justify-between gap-8 py-8 md:py-12">
      <div className="w-full flex flex-col gap-6">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Chapter Leaders</h1>
        <p className="text-lg text-gray-600 dark:text-gray-300">
          Meet the passionate student leaders driving our campus chapters forward. These individuals lead initiatives,
          organize impactful events, and foster a vibrant tech community across campuses.
        </p>
      </div>
      <div className="relative w-full h-[300px] lg:h-[400px] mt-6 lg:mt-0">
        <Image src="/images/ChapterLeader.jpg" alt="Campus Chapter" fill className="object-cover rounded-xl" />
      </div>
    </div>
  )
}

export default HeroCampusChapter
