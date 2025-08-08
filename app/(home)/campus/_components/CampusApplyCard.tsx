"use client"

import { useState, useEffect, useTransition } from "react"
import { useSession } from "next-auth/react"
import { toast } from "react-toastify"
import { useRouter } from "next/navigation"
import { TiDeleteOutline } from "react-icons/ti"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  CampusAmbassadorSchema,
  CampusLeaderSchema,
  type CampusLeaderSchemaProps,
  type CampusAmbassadorSchemaProps,
} from "@/schema/campus"
import { userSchema, type userSchemaProps } from "@/schema/user"
import {
  createCampusLeader,
  createCampusAmbassador,
  getCampusAmbassador,
  getCampusLeader,
  deleteCampusAmbassador,
  deleteCampusLeader,
} from "@/actions/campus"
import { updateUser } from "@/actions/user"

function CampusApplyCard() {
  const { data: session } = useSession()
  const [isOpen, setIsOpen] = useState(false)
  const [isOpenLeader, setOpenLeader] = useState(false)
  const [isUserFormSubmitted, setIsUserFormSubmitted] = useState(false)
  const [isPending, startTransition] = useTransition()
  const [showProfileCompletion, setShowProfileCompletion] = useState(false)
  const [missingFields, setMissingFields] = useState<string[]>([])
  const router = useRouter()

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(CampusLeaderSchema),
    defaultValues: {
      userId: "",
      WhyCapterLeader: "",
      LeaderShipExperience: "",
      StudentOrganizations: "",
      StrategyForSoarx: "",
      CoreTeamSoarx: "",
      QualitiesForTeam: "",
      WeekHoursForChapterLeader: "",
      OneYearCommitment: "",
      HearAboutSoarx: "",
      AdditionalInfo: "",
    },
  })

  const {
    register: register2,
    handleSubmit: handleSubmit2,
    setValue: setValue2,
    formState: { errors: errors2 },
  } = useForm({
    resolver: zodResolver(CampusAmbassadorSchema),
    defaultValues: {
      userId: "",
      WhyCampusAmbassador: "",
      EventOrganization: "",
      TechnicalSkills: "",
      StudentOrganizations: "",
      WeekHoursForAmbassador: "",
      SixMonthCommitment: "",
      HearAboutSoarx: "",
      AdditionalInfo: "",
    },
  })

  const {
    register: registerProfile,
    handleSubmit: handleSubmitProfile,
    formState: { errors: errorsProfile },
  } = useForm({
    resolver: zodResolver(userSchema),
    defaultValues: {
      id: session?.user?.id || "",
      email: session?.user?.email || "",
      username: session?.user?.username || "",
      phone: session?.user?.phone || "",
      city: session?.user?.city || "",
      gender: session?.user?.gender || "",
      country: session?.user?.country || "",
      college: session?.user?.college || "",
      profession: session?.user?.profession || "",
    },
  })

  // Update form values when session changes
  useEffect(() => {
    if (session?.user) {
      // Reset form with current session values
      const formValues = {
        id: session.user.id,
        email: session.user.email || "",
        username: session.user.username || "",
        phone: session.user.phone || "",
        city: session.user.city || "",
        gender: session.user.gender || "",
        country: session.user.country || "",
        college: session.user.college || "",
        profession: session.user.profession || "",
      }
      console.log("Setting form values:", formValues)
    }
  }, [session])

  useEffect(() => {
    if (session?.user?.id) {
      setValue("userId", session.user.id)
      setValue2("userId", session.user.id)
      CheckingUserForm(session.user.id)
    }
  }, [session?.user?.id, setValue, setValue2])

  useEffect(() => {
    if (errors) {
      console.log(errors)
    }
    if (errors2) {
      console.log(errors2)
    }
  }, [errors, errors2])

  const checkProfileCompletion = () => {
    if (!session || !session.user) {
      toast.error("You need to login first to register")
      return router.push("/sign-in")
    }

    const user = session.user
    const requiredFields = [
      { field: 'college', value: user.college, label: 'College Name' },
      { field: 'phone', value: user.phone, label: 'Phone Number' },
      { field: 'profession', value: user.profession, label: 'Profession' },
      { field: 'city', value: user.city, label: 'City' },
      { field: 'country', value: user.country, label: 'Country' },
      { field: 'gender', value: user.gender, label: 'Gender' }
    ]

    const missing = requiredFields.filter(field => !field.value || field.value.trim() === '')
    
    if (missing.length > 0) {
      setMissingFields(missing.map(f => f.label))
      setShowProfileCompletion(true)
      return false
    }
    
    return true
  }

  const isUserAllowToRegister = () => {
    if (!session || !session.user) {
      toast.error("You need to login first to register")
      return router.push("/sign-in")
    }
    return true
  }

  const toggleModalLeader = () => {
    if (!isUserAllowToRegister()) return
    if (!checkProfileCompletion()) return
    setIsOpen(!isOpen)
  }

  const toggleModalAmbassador = () => {
    if (!isUserAllowToRegister()) return
    if (!checkProfileCompletion()) return
    setOpenLeader(!isOpenLeader)
  }

  function CheckingUserForm(userId: string) {
    try {
      getCampusAmbassador(userId)
        .then((data) => {
          console.log("Data: ", data)
          if (data) {
            setIsUserFormSubmitted(true)
          }
        })
        .catch((error) => {
          console.log("Error: ", error)
        })

      getCampusLeader(userId)
        .then((data) => {
          console.log("Data: ", data)
          if (data) {
            setIsUserFormSubmitted(true)
          }
        })
        .catch((error) => {
          console.log("Error: ", error)
        })
    } catch (error) {
      console.log("Error: ", error)
    }
  }

  const OnSubmitCampusLeaderForm = (data: CampusLeaderSchemaProps) => {
    console.log("In Campus Leader form", data)
    // Ensure userId is set from session
    const formData = {
      ...data,
      userId: session?.user?.id || data.userId
    }

    startTransition(() => {
      createCampusLeader(formData)
        .then(() => {
          toast.success("Campus Leader Application Submitted Successfully")
          toast.info("Application details have been sent to SoarX team via email")
          setIsOpen(!isOpen)
          setIsUserFormSubmitted(true)
        })
        .catch((error) => {
          toast.error("Failed to submit application")
          toast.error("One user can only submit an application once!!")
        })
    })
  }

  const OnSubmitCampusAmbassardorForm = (data: CampusAmbassadorSchemaProps) => {
    console.log(data)
    // Ensure userId is set from session
    const formData = {
      ...data,
      userId: session?.user?.id || data.userId
    }

    startTransition(() => {
      createCampusAmbassador(formData)
        .then(() => {
          toast.success("Campus Ambassador Application Submitted Successfully")
          toast.info("Application details have been sent to SoarX team via email")
          setOpenLeader(!isOpenLeader)
          setIsUserFormSubmitted(true)
        })
        .catch((error) => {
          toast.error("Failed to submit application")
          toast.error("One user can only submit an application once!!")
          console.log(error)
        })
    })
  }

  const handleProfileCompletion = async (data: userSchemaProps) => {
    if (!session?.user?.id) return

    console.log("Profile completion data:", data)
    console.log("Session user ID:", session.user.id)

    startTransition(() => {
      updateUser(session.user.id, data)
        .then((result) => {
          console.log("Update result:", result)
          if (result.error) {
            toast.error(result.error)
            return
          }
          toast.success("Profile updated successfully!")
          setShowProfileCompletion(false)
          // Now open the chapter leader form
          setIsOpen(true)
        })
        .catch((error) => {
          console.error("Update error:", error)
          toast.error("Failed to update profile")
        })
    })
  }

  function WithdrawForm() {
    console.log("Withdraw Form")
    try {
      deleteCampusAmbassador(session?.user.id!)
        .then(() => {
          toast.success("Campus Ambassador Application Withdrawn Successfully")
          setIsUserFormSubmitted(false)
        })
        .catch((error) => {
          deleteCampusLeader(session?.user.id!)
            .then(() => {
              toast.success("Campus Leader Application Withdrawn Successfully")
              setIsUserFormSubmitted(false)
            })
            .catch((error) => {
              console.log(error)
              toast.error("Failed to withdraw application")
            })
        })
    } catch (error) {
      console.log("Error: ", error)
    }
  }

  return (
    <div className="pb-10 lg:pt-6 2xl:pl-9 2xl:pr-28" id="campus-apply-card">
      <div className="flex flex-col gap-y-6 items-center">
        <div className="text-3xl xl:text-4xl font-semibold">Apply Now</div>
        <div className="text-gray-600 dark:text-[#5bcae6] pl-4 md:pl-12 xl:pl-0 font-medium md:text-2xl cursor-pointer">
          {"Empower yourself with our Chapter Lead and Campus Ambassador programs.".split("").map((child, idx) => (
            <span className={"hoverText font-medium"} key={idx}>
              {child}
            </span>
          ))}
        </div>
      </div>
      <div
        id="crud-modal"
        aria-hidden="true"
        className="max-w-screen-xl mx-auto mt-12 flex flex-row flex-wrap md:flex-nowrap gap-4 px-4"
      >
        {/* Card 1 */}
        <div className="w-full md:w-[48%]">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md shadow-gray-600 p-5 h-full flex flex-col justify-between space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-black dark:bg-[#5bcae6] mb-4">
                Chapter Leader Program
              </h2>
              <hr />
              <h5 className="font-bold mt-2">Duration: 1 Year</h5>
              <h6 className="font-bold mt-2">Roles & Responsibilities:</h6>
              <ul className="list-disc pl-5 mt-2 flex flex-col gap-2">
                <li>Establish and effectively lead a SoarX chapter at your college.</li>
                <li>Form a core team by conducting interviews and selecting members.</li>
                <li>Organize and manage events, workshops, and hackathons on campus.</li>
                <li>Foster a tech community by engaging with students and organizing networking opportunities.</li>
                <li>Represent SoarX Network and build partnerships with industry professionals and organizations.</li>
              </ul>
            </div>
            <button
              onClick={() => {
                toggleModalLeader();
                CheckingUserForm(session?.user.id!);
              }}
              className="signInbut"
            >
              Apply As Chapter Leader
            </button>
          </div>
        </div>

        {/* Card 2 */}
        <div className="w-full md:w-[48%] ">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md shadow-gray-600 p-5 h-full flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-transparent bg-clip-text bg-black dark:bg-[#5bcae6] mb-4">
                Campus Ambassador Program
              </h2>
              <hr />
              <h5 className="font-bold mt-2">Duration: 6 Months</h5>
              <h6 className="font-bold mt-2">Roles & Responsibilities:</h6>
              <ul className="list-disc pl-5 mt-2 flex flex-col gap-2">
                <li>Promote SoarX events, workshops, and initiatives on campus.</li>
                <li>Engage with students and encourage participation in SoarX activities.</li>
                <li>Assist in organizing and coordinating events, both online and offline.</li>
                <li>Represent SoarX Network in a positive light and embody its values and mission.</li>
                <li>Provide feedback and suggestions for improving SoarX programs and initiatives.</li>
              </ul>
            </div>
            <button
              onClick={() => {
                toggleModalAmbassador();
                CheckingUserForm(session?.user.id!);
              }}
              className="signInbut"
            >
              Apply As Campus Ambassador
            </button>
          </div>
        </div>
      </div>

      {isOpen &&
        (!isUserFormSubmitted ? (
          <div
            id="crud-modal"
            aria-hidden="true"
            className="fixed inset-0 z-50 overflow-y-scroll overflow-x-hidden flex justify-center pt-2 bg-gray-800 bg-opacity-75 h-screen w-screen"
          >
            <div className="relative p-4 h-full w-full lg:max-w-2xl mx-auto">
              <div className="relative bg-white rounded-lg shadow outline-none dark:bg-gray-700 flex justify-center items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                    <h3 className="bg-gradient-to-r text-2xl from-[#5bcae6] to-[#41a7c0] font-semibold text-transparent bg-clip-text">
                      Chapter Leader
                    </h3>
                    <button onClick={toggleModalLeader} type="button" className="" data-modal-toggle="crud-modal">
                      <TiDeleteOutline className="text-4xl text-[#5bcae6]" />
                    </button>
                  </div>
                  <form className="p-4 md:p-5" onSubmit={handleSubmit(OnSubmitCampusLeaderForm)}>
                    <div className="grid lg:gap-4 text-sm lg:text-md gap-x-4 gap-y-8 mb-4 grid-cols-1">
                      <div className="col-span-1">
                        <label
                          htmlFor="WhyCapterLeader"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Why do you want to be a Chapter Leader for SoarX?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="WhyCapterLeader"
                          {...register("WhyCapterLeader")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Type your answer"
                        />
                        {errors.WhyCapterLeader && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors.WhyCapterLeader.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="LeaderShipExperience"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Describe any leadership experience you have <span className="text-[#4BA492]">*</span>
                        </label>
                        <input
                          type="text"
                          id="LeaderShipExperience"
                          {...register("LeaderShipExperience")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Your leadership experience"
                        />
                        {errors.LeaderShipExperience && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors.LeaderShipExperience.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="StudentOrganizations"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Have you ever founded or led any student organizations or clubs?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="StudentOrganizations"
                          {...register("StudentOrganizations")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Your role and achievements"
                        />
                        {errors.StudentOrganizations && (
                          <p className="text-red-500 text-sm">{errors.StudentOrganizations.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="StrategyForSoarx"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          How would you go about recruiting and building a core team for the SoarX chapter?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="StrategyForSoarx"
                          {...register("StrategyForSoarx")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Your recruitment strategy"
                        />
                        {errors.StrategyForSoarx && (
                          <p className="text-red-500 text-sm">{errors.StrategyForSoarx.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="CoreTeamSoarx"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          How would you go about recruiting and building a core team for the SoarX chapter?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="CoreTeamSoarx"
                          {...register("CoreTeamSoarx")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Recruiting & Team Building"
                        />
                        {errors.CoreTeamSoarx && <p className="text-red-500 text-sm">{errors.CoreTeamSoarx.message}</p>}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="QualitiesForTeam"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          What qualities would you look for in your team members?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="QualitiesForTeam"
                          {...register("QualitiesForTeam")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Desired team qualities"
                        />
                        {errors.QualitiesForTeam && (
                          <p className="text-red-500 text-sm">{errors.QualitiesForTeam.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="WeekHoursForChapterLeader"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          How many hours per week can you commit to the SoarX chapter leader role?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="WeekHoursForChapterLeader"
                          {...register("WeekHoursForChapterLeader")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Weekly commitment in hours"
                        />
                        {errors.WeekHoursForChapterLeader && (
                          <p className="text-red-500 text-sm">{errors.WeekHoursForChapterLeader.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="OneYearCommitment"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Are you available for a one-year commitment? <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="OneYearCommitment"
                          {...register("OneYearCommitment")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Availability for one year"
                        />
                        {errors.OneYearCommitment && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors.OneYearCommitment.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="HearAboutSoarx"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          How did you hear about SoarX? <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="HearAboutSoarx"
                          {...register("HearAboutSoarx")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Source of information"
                        />
                        {errors.HearAboutSoarx && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors.HearAboutSoarx.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="AdditionalInfo"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Any additional information you would like to share?
                        </label>
                        <input
                          type="text"
                          id="AdditionalInfo"
                          {...register("AdditionalInfo")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Additional details"
                        />
                        {errors.AdditionalInfo && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors.AdditionalInfo.message}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isPending}
                      className="font-semibold h-[40px] signInbut text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isPending ? "Submitting..." : "Submit"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div
              className="fixed inset-0 z-50 overflow-y-scroll overflow-x-hidden flex justify-center pt-2 bg-gray-800 bg-opacity-75 h-screen w-screen"
              onClick={toggleModalLeader}
            >
              <div className="relative p-4 h-full w-full lg:w-3/4">
                <div
                  className="relative bg-white rounded-lg shadow outline-none dark:bg-gray-700 text-[#5bcae6] text-center p-10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="text-[20px] ">
                    You can only submit one form! If you want to withdraw your form click the button below
                  </p>
                  <button className="signInbut mt-6" onClick={WithdrawForm}>
                    Withdraw form
                  </button>
                </div>
              </div>
            </div>
          </>
        ))}

      {isOpenLeader &&
        (!isUserFormSubmitted ? (
          <div
            id="crud-modal"
            aria-hidden="true"
            className="fixed inset-0 z-50 overflow-y-scroll overflow-x-hidden flex justify-center pt-2 bg-gray-800 bg-opacity-75 h-screen w-screen"
          >
            <div className="relative p-4 h-full w-full lg:max-w-2xl mx-auto">
              <div className="relative bg-white rounded-lg shadow outline-none dark:bg-gray-700 flex justify-center items-center">
                <div className="w-full">
                  <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                    <h3 className="bg-gradient-to-r text-2xl from-[#5bcae6] to-[#41a7c0] font-semibold text-transparent bg-clip-text">
                      Campus Ambassadar
                    </h3>
                    <button onClick={toggleModalAmbassador} type="button" className="" data-modal-toggle="crud-modal">
                      <TiDeleteOutline className="text-4xl text-[#5bcae6]" />
                    </button>
                  </div>
                  <form className="p-4 md:p-5" onSubmit={handleSubmit2(OnSubmitCampusAmbassardorForm)}>
                    <div className="grid lg:gap-4 text-sm lg:text-md gap-x-4 gap-y-8 mb-4 grid-cols-1">
                      <div className="col-span-1">
                        <label
                          htmlFor="WhyCampusAmbassador"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Why do you want to be a Campus Ambassador for SoarX?{" "}
                          <span className="text-[#4BA492]">*</span>
                        </label>
                        <input
                          type="text"
                          id="WhyCampusAmbassador"
                          {...register2("WhyCampusAmbassador")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Share your motivation"
                        />
                        {errors2.WhyCampusAmbassador && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors2.WhyCampusAmbassador.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="EventOrganization"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Describe any relevant experience you have in event organization, marketing, or community
                          engagement. <span className="text-[#4BA492]">*</span>
                        </label>
                        <input
                          type="text"
                          id="EventOrganization"
                          {...register2("EventOrganization")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Your relevant experience"
                        />
                        {errors2.EventOrganization && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors2.EventOrganization.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="TechnicalSkills"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          List any technical skills or areas of expertise. <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="TechnicalSkills"
                          {...register2("TechnicalSkills")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Your technical skills"
                        />
                        {errors2.TechnicalSkills && (
                          <p className="text-red-500 text-sm">{errors2.TechnicalSkills.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="StudentOrganizations"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Have you previously been part of any student organizations or clubs?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="StudentOrganizations"
                          {...register2("StudentOrganizations")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Your role and contributions"
                        />
                        {errors2.StudentOrganizations && (
                          <p className="text-red-500 text-sm">{errors2.StudentOrganizations.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="WeekHoursForAmbassador"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          How many hours per week can you dedicate to the Campus Ambassador role?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="WeekHoursForAmbassador"
                          {...register2("WeekHoursForAmbassador")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Weekly commitment in hours"
                        />
                        {errors2.WeekHoursForAmbassador && (
                          <p className="text-red-500 text-sm">{errors2.WeekHoursForAmbassador.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="SixMonthCommitment"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Are you available for a six-month commitment? <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="SixMonthCommitment"
                          {...register2("SixMonthCommitment")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Availability for six months"
                        />
                        {errors2.SixMonthCommitment && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors2.SixMonthCommitment.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="HearAboutSoarx"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          How did you hear about the SoarX Campus Ambassador Program?{" "}
                          <span className="text-[#5bcae6]">*</span>
                        </label>
                        <input
                          type="text"
                          id="HearAboutSoarx"
                          {...register2("HearAboutSoarx")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Source of information"
                        />
                        {errors2.HearAboutSoarx && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors2.HearAboutSoarx.message}</p>
                        )}
                      </div>

                      <div className="col-span-1">
                        <label
                          htmlFor="AdditionalInfo"
                          className="block mb-2 text-xl font-medium text-gray-900 dark:text-white"
                        >
                          Any additional information you would like to share?
                        </label>
                        <input
                          type="text"
                          id="AdditionalInfo"
                          {...register2("AdditionalInfo")}
                          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                          placeholder="Additional details"
                        />
                        {errors2.AdditionalInfo && (
                          <p className="text-red-500 lg:text-sm text-xs">{errors2.AdditionalInfo.message}</p>
                        )}
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isPending}
                      className="font-semibold h-[40px] signInbut text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isPending ? "Submitting..." : "Submit"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div
              className="fixed inset-0 z-50 overflow-y-scroll overflow-x-hidden flex justify-center pt-2 bg-gray-800 bg-opacity-75 h-screen w-screen"
              onClick={toggleModalAmbassador}
            >
              <div className="relative p-4 h-full w-full lg:w-3/4">
                <div
                  className="relative bg-white rounded-lg shadow outline-none dark:bg-gray-700 text-[#5bcae6] text-center p-10"
                  onClick={(e) => e.stopPropagation()}
                >
                  <p className="text-[20px] ">
                    You can only submit one form! If you want to withdraw your form click the button below
                  </p>
                  <button className="signInbut mt-6" onClick={WithdrawForm}>
                    Withdraw form
                  </button>
                </div>
              </div>
            </div>
          </>
        ))}

      {/* Profile Completion Modal */}
      {showProfileCompletion && (
        <div className="fixed inset-0 z-50 overflow-y-scroll overflow-x-hidden flex justify-center pt-2 bg-gray-800 bg-opacity-75 h-screen w-screen">
          <div className="relative p-4 h-full w-full lg:max-w-2xl mx-auto">
            <div className="relative bg-white rounded-lg shadow outline-none dark:bg-gray-700 flex justify-center items-center">
              <div className="w-full">
                <div className="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
                  <h3 className="bg-gradient-to-r text-2xl from-[#5bcae6] to-[#41a7c0] font-semibold text-transparent bg-clip-text">
                    Complete Your Profile
                  </h3>
                  <button 
                    onClick={() => setShowProfileCompletion(false)} 
                    type="button" 
                    className="" 
                    data-modal-toggle="crud-modal"
                  >
                    <TiDeleteOutline className="text-4xl text-[#5bcae6]" />
                  </button>
                </div>
                <div className="p-4 md:p-5">
                  <div className="mb-4">
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      Please complete the following required fields to apply for the Chapter Leader program:
                    </p>
                    <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-3">
                      <p className="text-yellow-800 dark:text-yellow-200 font-medium">Missing fields:</p>
                      <ul className="list-disc list-inside text-yellow-700 dark:text-yellow-300 mt-2">
                        {missingFields.map((field, index) => (
                          <li key={index}>{field}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <form onSubmit={(e) => {
                    console.log("Form submitted")
                    handleSubmitProfile(handleProfileCompletion)(e)
                  }}>
                    <div className="grid gap-4 mb-4">
                      {!session?.user?.college && (
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            College Name <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            {...registerProfile("college")}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                            placeholder="Enter your college name"
                          />
                          {errorsProfile.college && (
                            <p className="text-red-500 text-sm mt-1">{errorsProfile.college.message}</p>
                          )}
                        </div>
                      )}

                      {!session?.user?.phone && (
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="tel"
                            {...registerProfile("phone")}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                            placeholder="Enter your phone number"
                          />
                          {errorsProfile.phone && (
                            <p className="text-red-500 text-sm mt-1">{errorsProfile.phone.message}</p>
                          )}
                        </div>
                      )}

                      {!session?.user?.profession && (
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Profession <span className="text-red-500">*</span>
                          </label>
                          <select
                            {...registerProfile("profession")}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                          >
                            <option value="">Select profession</option>
                            <option value="Student">Student</option>
                            <option value="Professional">Professional</option>
                            <option value="Freelancer">Freelancer</option>
                            <option value="Business Owner">Business Owner</option>
                            <option value="Job Seeker">Job Seeker</option>
                            <option value="Other">Other</option>
                          </select>
                          {errorsProfile.profession && (
                            <p className="text-red-500 text-sm mt-1">{errorsProfile.profession.message}</p>
                          )}
                        </div>
                      )}

                      {!session?.user?.city && (
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            City <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            {...registerProfile("city")}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                            placeholder="Enter your city"
                          />
                          {errorsProfile.city && (
                            <p className="text-red-500 text-sm mt-1">{errorsProfile.city.message}</p>
                          )}
                        </div>
                      )}

                      {!session?.user?.country && (
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Country <span className="text-red-500">*</span>
                          </label>
                          <input
                            type="text"
                            {...registerProfile("country")}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                            placeholder="Enter your country"
                          />
                          {errorsProfile.country && (
                            <p className="text-red-500 text-sm mt-1">{errorsProfile.country.message}</p>
                          )}
                        </div>
                      )}

                      {!session?.user?.gender && (
                        <div>
                          <label className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                            Gender <span className="text-red-500">*</span>
                          </label>
                          <select
                            {...registerProfile("gender")}
                            className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-900 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                          >
                            <option value="">Select gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                          </select>
                          {errorsProfile.gender && (
                            <p className="text-red-500 text-sm mt-1">{errorsProfile.gender.message}</p>
                          )}
                        </div>
                      )}
                    </div>

                    <button
                      type="submit"
                      disabled={isPending}
                      className="font-semibold h-[40px] signInbut text-white rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isPending ? "Updating..." : "Complete Profile & Continue"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default CampusApplyCard
