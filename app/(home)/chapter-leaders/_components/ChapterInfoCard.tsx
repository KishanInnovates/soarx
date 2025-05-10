import { FaInstagram, FaTwitter, FaLinkedin, FaDiscord } from "react-icons/fa"
import Link from "next/link"


const ChapterInfoCard = () => {
  const chapterInfo = {
    name: "Want to lead a chapter in your college?",
    description:
      "Our Campus Chapters unite students from various colleges to foster innovation, collaboration, and leadership. These chapters organize regular events, hackathons, and meetups to grow local developer communities.",
    socialLinks: [
      { platform: "Instagram", url: "https://instagram.com/campuschapters", icon: FaInstagram },
      { platform: "Twitter", url: "https://twitter.com/campuschapters", icon: FaTwitter },
      { platform: "LinkedIn", url: "https://linkedin.com/company/campuschapters", icon: FaLinkedin },
      { platform: "Discord", url: "https://discord.gg/campuschapters", icon: FaDiscord },
    ],
  }

  return (
    <div className="my-12 bg-[#F0F5FA] dark:bg-gray-800 rounded-xl p-6 md:p-8 transition-all duration-300 hover:shadow-lg">
      <h2 className="text-3xl font-bold mb-4">{chapterInfo.name}</h2>
      <p className="text-gray-700 dark:text-gray-300 mb-6">{chapterInfo.description}</p>

      <div className="mt-4">
        <div className="flex flex-row sm:flex-row items-start sm:items-center gap-4 mt-10">
              <button className="signInbut">
                  Apply Now
              </button>
            </div >
      </div>
      </div>
  )
}

export default ChapterInfoCard
