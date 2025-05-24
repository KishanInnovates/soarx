import CoursesDlc from "./CoursesDlc";
import CourseModules from "./CourseModules";

const HeroDlc = () => {
  return (
    <div>
      <div className="container space-y-12 2xl:ml-10">
        <div className="space-y-6 sm:pl-10  lg:mr-20 2xl:mr-0 sm:pr-5 2xl:pr-40 lg:pl-24 lg:pr-20">
          <h4 className="font-semibold text-3xl pt-6">About Course</h4>
          <p>
            Our 45-Day Web Development Training + Internship Program offers a hands-on, immersive experience in full-stack web development. The program is led by {" "} 
            <span className="font-bold">
              {" "}
               Rizul Sharma, a Software Engineer with over 6 years of experience at top tech companies like Tekion, Innovaccer, and InfoEdge.
            </span>{" "}
            
            He has also mentored 600+ students in web development.{" "}
          </p>
          <p>
            The program is ideal for beginners, students, and aspiring developers who want to build real-world projects, enhance their portfolios, and gain practical experience, all at an affordable cost.{" "}
          </p>
        </div>
        <CoursesDlc />
        <CourseModules />
        {/* <FeedbackDlc/> */}
      </div>
    </div>
  );
};

export default HeroDlc;
