import Image from "next/image"
import { FaLinkedin, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa"
import Link from "next/link"

interface AmbassadorCardProps {
  name: string
  college: string
  department: string
  photo: string
  socialLinks: {
    platform: string
    url: string
  }[]
  pinColor: string
}

const AmbassadorCard = ({ name, college, department, photo, socialLinks, pinColor }: AmbassadorCardProps) => {
  return (
    <div className="relative bg-white rounded-lg p-6 shadow-lg flex flex-col items-center text-center max-w-xs mx-auto hover:cursor-pointer transition-transform transform hover:scale-105 dark:bg-gray-700">
      {/* Colored pin at top */}
      <div
        className="absolute -top-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md"
        style={{ backgroundColor: pinColor }}
      >
        <div className="w-5 h-5 bg-white rounded-full"></div>
      </div>

      {/* Photo */}
      <div className="relative w-32 h-32 mb-4 mt-4 overflow-hidden">
        <Image src={photo || "/placeholder.svg"} alt={name} fill className="object-cover rounded-md" />
      </div>

      {/* Name */}
      <h3 className="text-xl font-bold mb-1">{name}</h3>

      {/* Colored line under name */}
      <div className="w-10 h-1 mb-4" style={{ backgroundColor: pinColor }}></div>

      {/* Details */}
      <p className="text-sm text-gray-600 mb-4">
        {department}
        <br />
        {college}
      </p>

      {/* Social links */}
      <div className="flex justify-center gap-4 mt-auto pt-2">
        {socialLinks.map((link, index) => {
          let Icon = FaLinkedin
          if (link.platform.toLowerCase().includes("twitter")) {
            Icon = FaTwitter
          } else if (link.platform.toLowerCase().includes("instagram")) {
            Icon = FaInstagram
          } else if (link.platform.toLowerCase().includes("github")) {
            Icon = FaGithub
          }

          return (
            <Link
              key={index}
              href={link.url}
              className="text-gray-400 hover:text-gray-600 transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${name}'s ${link.platform}`}
            >
              <Icon size={18} />
            </Link>
          )
        })}
      </div>
    </div>
  )
}

export default AmbassadorCard
