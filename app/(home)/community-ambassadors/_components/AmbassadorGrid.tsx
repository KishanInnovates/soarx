import AmbassadorCard from "./AmbassadorCard"

const AmbassadorGrid = () => {
  // This would typically come from a database or API
  const ambassadors = [
    {
      name: "Rahul Sharma",
      college: "Delhi Technical University",
      department: "Computer Science",
      photo: "/images/male-student-portrait.png",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/rahulsharma" },
        { platform: "Twitter", url: "https://twitter.com/rahulsharma" },
        { platform: "GitHub", url: "https://github.com/rahulsharma" },
        { platform: "Instagram", url: "https://instagram.com/rahulsharma" },
      ],
      pinColor: "#e74c3c", // Red
    },
    {
      name: "Priya Patel",
      college: "IIT Bombay",
      department: "Electrical Engineering",
      photo: "/images/diverse-female-student.png",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/priyapatel" },
        { platform: "Twitter", url: "https://twitter.com/priyapatel" },
        { platform: "GitHub", url: "https://github.com/priyapatel" },
        { platform: "Instagram", url: "https://instagram.com/priyapatel" },
      ],
      pinColor: "#3498db", // Blue
    },
    {
      name: "Arjun Singh",
      college: "BITS Pilani",
      department: "Mechanical Engineering",
      photo: "/placeholder.svg?key=35yvf",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/arjunsingh" },
        { platform: "Twitter", url: "https://twitter.com/arjunsingh" },
        { platform: "GitHub", url: "https://github.com/arjunsingh" },
        { platform: "Instagram", url: "https://instagram.com/arjunsingh" },
      ],
      pinColor: "#2ecc71", // Green
    },
    {
      name: "Ananya Desai",
      college: "VIT Vellore",
      department: "Information Technology",
      photo: "/placeholder.svg?key=1x03g",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/ananyad" },
        { platform: "Twitter", url: "https://twitter.com/ananyad" },
        { platform: "GitHub", url: "https://github.com/ananyad" },
        { platform: "Instagram", url: "https://instagram.com/ananyad" },
      ],
      pinColor: "#f39c12", // Orange
    },
    {
      name: "Vikram Reddy",
      college: "IIIT Hyderabad",
      department: "Data Science",
      photo: "/placeholder.svg?key=enfr4",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/vikramr" },
        { platform: "Twitter", url: "https://twitter.com/vikramr" },
        { platform: "GitHub", url: "https://github.com/vikramr" },
        { platform: "Instagram", url: "https://instagram.com/vikramr" },
      ],
      pinColor: "#9b59b6", // Purple
    },
    {
      name: "Meera Joshi",
      college: "NIT Surathkal",
      department: "Electronics Engineering",
      photo: "/placeholder.svg?key=41k03",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/meeraj" },
        { platform: "Twitter", url: "https://twitter.com/meeraj" },
        { platform: "GitHub", url: "https://github.com/meeraj" },
        { platform: "Instagram", url: "https://instagram.com/meeraj" },
      ],
      pinColor: "#e74c3c", // Red
    },
    {
      name: "Karthik Kumar",
      college: "SRM University",
      department: "Artificial Intelligence",
      photo: "/placeholder.svg?key=41aas",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/karthikk" },
        { platform: "Twitter", url: "https://twitter.com/karthikk" },
        { platform: "GitHub", url: "https://github.com/karthikk" },
        { platform: "Instagram", url: "https://instagram.com/karthikk" },
      ],
      pinColor: "#3498db", // Blue
    },
    {
      name: "Neha Gupta",
      college: "Manipal Institute of Technology",
      department: "Computer Applications",
      photo: "/smiling-female-student.png",
      socialLinks: [
        { platform: "LinkedIn", url: "https://linkedin.com/in/nehag" },
        { platform: "Twitter", url: "https://twitter.com/nehag" },
        { platform: "GitHub", url: "https://github.com/nehag" },
        { platform: "Instagram", url: "https://instagram.com/nehag" },
      ],
      pinColor: "#2ecc71", // Green
    },
  ]

  return (
    <div className="my-12">
      <h2 className="text-3xl font-bold mb-8">Meet Our Ambassadors</h2>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-12">
        Our campus ambassadors are passionate students who represent our community across various colleges and
        universities.
      </p>

      {/* Staggered grid with dotted lines */}
      <div className="relative">
        {/* Vertical dotted lines */}
        <div className="absolute top-0 bottom-0 left-1/4 border-l border-dashed border-gray-300 -z-10"></div>
        <div className="absolute top-0 bottom-0 left-1/2 border-l border-dashed border-gray-300 -z-10"></div>
        <div className="absolute top-0 bottom-0 left-3/4 border-l border-dashed border-gray-300 -z-10"></div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-16 ">
          {ambassadors.map((ambassador, index) => (
            <div key={index} className={`${index % 2 === 1 ? "mt-12" : ""}`}>
              <AmbassadorCard
                name={ambassador.name}
                college={ambassador.college}
                department={ambassador.department}
                photo={ambassador.photo}
                socialLinks={ambassador.socialLinks}
                pinColor={ambassador.pinColor}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default AmbassadorGrid
