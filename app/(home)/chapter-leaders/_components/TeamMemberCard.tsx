import Image from "next/image"
import Link from "next/link"
import { FaLinkedin, FaInstagram, FaGlobe, FaWhatsapp, FaWhatsappSquare } from "react-icons/fa"
import { cn } from "@/lib/utils"

interface TeamMemberCardProps {
  leaderName: string
  leaderPhotoUrl: string
  slug?: string
  socialLinks: {
    platform: string
    url: string
  }[]
   
}

const COLORS = ["#FAF0F1", "#F0F5FA", "#F0FAF5", "#FAF5F0"]

// Helper: pick color based on leaderName
const getColorForName = (name: string) => {
  let hash = 0
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash)
  }
  const index = Math.abs(hash) % COLORS.length
  return COLORS[index]
}

const TeamMemberCard = ({
  leaderName,
  leaderPhotoUrl,
  slug,
  socialLinks,
}: TeamMemberCardProps) => {
  const color = getColorForName(leaderName)

  return (
    <div
  className={cn(
    "flex flex-col items-center p-6 rounded-xl transition-transform duration-400 ease-in-out hover:scale-105",
    "bg-[var(--card-bg)] dark:bg-gray-800"
  )}
  style={{ "--card-bg": color } as React.CSSProperties}
>

      {/* Photo */}
      <div className="relative w-32 h-32 mb-4 overflow-hidden rounded-full border-4 border-white dark:border-gray-700">
        <Image src={leaderPhotoUrl || "/placeholder.svg"} alt={leaderName} fill className="object-cover" />
      </div>

      {/* Name */}
      <h3 className="text-xl font-semibold text-center">{leaderName}</h3>

      {/* Colored line under name */}
      {/* <div className="w-10 h-1 mb-4" style={{ backgroundColor:  color}}></div> */}
      <p className="text-gray-600 dark:text-gray-300 mb-3 text-center break-words">
        {slug}
      </p>
      {/* Social links */}
      <div className="flex gap-3 mt-2">
        {socialLinks.map((link, index) => {
          let Icon = FaGlobe
          const platform = link.platform.toLowerCase()
          if (platform.includes("linkedin")) Icon = FaLinkedin
          else if (platform.includes("instagram")) Icon = FaInstagram
          else if (platform.includes("whatsapp")) Icon = FaWhatsapp

          return (
            <Link
              key={index}
              href={link.url}
              className="bg-white dark:bg-gray-700 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${leaderName}'s ${link.platform}`}
            >
              <Icon size={18} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default TeamMemberCard
