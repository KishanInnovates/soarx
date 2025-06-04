"use client"

import { useState } from "react"
import ChapterLeaderForm from "./_components/ChapterLeaderForx"
import ChapterLeaderTable from "./_components/ChapterLeaderTable"
import AdminHeader from "../../_components/AdminHeader"
import { Plus } from "lucide-react"


const AdminChapterLeaderPage = () => {
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [isEditing, setIsEditing] = useState(false)
    const [currentLeader, setCurrentLeader] = useState<any>(null)

    const handleEdit = (leader: any) => {
        setCurrentLeader(leader)
        setIsEditing(true)
        setIsFormOpen(true)
    }

    const handleCloseForm = () => {
        setCurrentLeader(null)
        setIsEditing(false)
        setIsFormOpen(false)
    }

    const handleAddNew = () => {
        setCurrentLeader(null)
        setIsEditing(false)
        setIsFormOpen(true)
    }

    return (
        <section className=" overflow-x-hidden sm:pl-8 sm:pr-8 myfonts 2xl:pb-8 2xl:space-y-12   min-h-screen">
            <AdminHeader title="Chapter Leader Management" />
            <div className="flex justify-center ml-[750px] mt-8 mb-2">
                <button
                    onClick={handleAddNew}
                    className="flex items-center gap-2 px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium"
                >
                    <Plus size={20} />
                    Add Chapter Leader
                </button>
            </div>

            <div className="space-y-6">
                {/* Chapter Leader Table */}
                <ChapterLeaderTable onEdit={handleEdit} />

                {/* Add Chapter Leader Button */}

            </div>

            {/* Modal Form */}
            {isFormOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <ChapterLeaderForm
                            isEditing={isEditing}
                            currentLeader={currentLeader}
                            onClose={handleCloseForm}
                            onSuccess={handleCloseForm}
                        />
                    </div>
                </div>
            )}
        </section>
    )
}

export default AdminChapterLeaderPage
