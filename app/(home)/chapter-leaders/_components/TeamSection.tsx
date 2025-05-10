"use client"

import { useEffect, useState } from "react"
import TeamMemberCard from "./TeamMemberCard"

interface ChapterLeader {
  id: string
  leaderName: string
  slug?: string
  leaderPhotoUrl: string
  linkedinUrl?: string
  instagramUrl?: string
  websiteUrl?: string
}

const TeamSection = () => {
  const [chapterLeaders, setChapterLeaders] = useState<ChapterLeader[]>([])

  useEffect(() => {
    const fetchLeaders = async () => {
      try {
        const res = await fetch("/api/chapter-leader")
        const json = await res.json();
        if (res.ok && Array.isArray(json.data)) {
        setChapterLeaders(json.data);
        } else {
        console.error("Invalid API response", json);
      }

      } catch (error) {
        console.error("Failed to fetch chapter leaders", error)
      }
    }

    fetchLeaders()
  }, [])

  return (
    <div className="my-12">
      <h2 className="text-3xl font-bold mb-8 dark:text-white">Chapter Leaders</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
        Our chapter leaders represent campuses across the country and play a key role in building local tech communities.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
  {Array.isArray(chapterLeaders) && chapterLeaders.length > 0 ? (
    chapterLeaders.map((leader) => (
      <TeamMemberCard
        key={leader.id}
        leaderName={leader.leaderName}
        slug={leader.slug}
        leaderPhotoUrl={leader.leaderPhotoUrl}
        socialLinks={[
          ...(leader.linkedinUrl ? [{ platform: "LinkedIn", url: leader.linkedinUrl }] : []),
          ...(leader.instagramUrl ? [{ platform: "Instagram", url: leader.instagramUrl }] : []),
          ...(leader.websiteUrl ? [{ platform: "Website", url: leader.websiteUrl }] : []),
        ]}
      />
    ))
  ) : (
    <p className="text-gray-500 col-span-full">No chapter leaders available.</p>
  )}
</div>

    </div>
  )
}

export default TeamSection
