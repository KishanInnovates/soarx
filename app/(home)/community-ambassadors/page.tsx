import AmbassadorGrid from "./_components/AmbassadorGrid"
import HeroCommunityAmbassadors from "./_components/HeroCommunityAmbassadors"


const CommunityAmbassadorPage = () => {
    return (
       <section className="pt-20 overflow-x-hidden sm:pl-8 sm:pr-8 xl:pl-32 xl:pr-16 myfonts 2xl:pb-8 2xl:space-y-12 bg-gray-50 dark:bg-gray-900">
            <HeroCommunityAmbassadors />
            <AmbassadorGrid/>
        </section>
    )
}

export default CommunityAmbassadorPage