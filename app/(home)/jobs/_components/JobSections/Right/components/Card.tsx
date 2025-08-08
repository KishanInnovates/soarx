import Image from "next/image"
import Link from "next/link"
import { MapPin } from "lucide-react"


//const COLORS = ["#FAF0F1", "#F0F5FA", "#F0FAF5", "#FAF5F0"]
const Card = ({
  id,
  location,
  slug,
  lastDateToApply,
  companyName,
  jobRole,
  skills,
  salary,
  imageUrl,
  experience,
  description,
  qualificationRequired,
}: any) => {
  return (
    <div className="w-full max-w-[870px] border border-gray-200 dark:border-gray-800 rounded-2xl bg-[#F0F5FA] dark:bg-gray-950 shadow-sm hover:shadow-md transition p-4 flex flex-col gap-3">
      {/* Header: Logo, Job Title, Company Name */}
      <div className="flex items-start gap-3">
        {/* Logo */}
        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 flex-shrink-0">
          <Image src={imageUrl || "/placeholder.svg"} width={40} height={40} alt="Logo" className="object-cover w-full h-full" />
        </div>
        {/* Title and Company */}
        <div className="flex flex-col justify-center">
          <h3 className="text-base font-bold text-gray-900 dark:text-white leading-tight">{jobRole}</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{companyName}</p>
        </div>
      </div>

      {/* Description */}
      {description && (
        <div className="text-sm text-gray-700 dark:text-gray-300 mt-1 line-clamp-2">
          {description}
        </div>
      )}

      {/* Labels */}
      <div className="flex flex-wrap gap-2 mt-1">
        {experience && (
          <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-2 py-0.5 rounded font-medium">
            Experience: {experience}
          </span>
        )}
        {qualificationRequired && (
          <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-0.5 rounded font-medium">
            Qualification: {qualificationRequired}
          </span>
        )}
        {slug && (
          <span className="text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded font-medium">
            {slug}
          </span>
        )}
      </div>

      {/* Skills Required */}
      {skills && (
        <div className="flex flex-wrap gap-2 mt-1 items-center">
          <span className="text-xs font-semibold text-gray-700 dark:text-gray-200">Skills:</span>
          {skills.split(",").map((skill: string, idx: number) => (
            <span
              key={idx}
              className="text-xs text-gray-600 dark:text-gray-300 px-1 rounded font-medium text-nowrap"
            >
              {skill.trim()}
            </span>
          ))}
        </div>
      )}

      {/* Bottom Row: Location & Apply Button */}
      <div className="flex items-center justify-between mt-2">
        <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
          <MapPin size={14} />
          <span>{location}</span>
        </div>
        <Link href={`/jobs/${slug}`}>
          <button className="signInbut px-5 py-1.5 rounded-lg font-semibold text-sm">
            Apply Now
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Card
