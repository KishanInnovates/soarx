
import ChapterInfoCard from "./_components/ChapterInfoCard"
import HeroCampusChapter from "./_components/HeroCampusChapter"
import TeamSection from "./_components/TeamSection"




const CampusChapterPage = () => {
    return (
        <section  className="pt-36 overflow-x-hidden px-8 xl:px-32 myfonts 2xl:pb-8 2xl:space-y-12">
            <HeroCampusChapter />
            <ChapterInfoCard />
            <TeamSection/>
        </section>
    )
}

export default CampusChapterPage