
import ChapterInfoCard from "./_components/ChapterInfoCard"
import HeroCampusChapter from "./_components/HeroCampusChapter"
import TeamSection from "./_components/TeamSection"




const CampusChapterPage = () => {
    return (
        <section  className="pt-20 overflow-x-hidden sm:pl-8 sm:pr-8 xl:pl-32 xl:pr-16 myfonts 2xl:pb-8 2xl:space-y-12">
            <HeroCampusChapter />
            <ChapterInfoCard />
            <TeamSection/>
        </section>
    )
}

export default CampusChapterPage