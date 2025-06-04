"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Save, X } from "lucide-react"

interface ChapterLeaderFormProps {
    isEditing: boolean
    currentLeader: any
    onClose: () => void
    onSuccess: () => void
}

const ChapterLeaderForm = ({ isEditing, currentLeader, onClose, onSuccess }: ChapterLeaderFormProps) => {
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        leaderName: "",
        leaderPhotoUrl: "",
        linkedinUrl: "",
        twitterUrl: "",
        instagramUrl: "",
        otherUrl: "",
        websiteUrl: "",
    })

    const [isSubmitting, setIsSubmitting] = useState(false)
    const [chapters, setChapters] = useState([
        { id: "1", name: "Tech University Chapter" },
        { id: "2", name: "Engineering College Chapter" },
        { id: "3", name: "Design Institute Chapter" },
    ])

    useEffect(() => {
        if (isEditing && currentLeader) {
            setFormData({
                name: currentLeader.name || "",
                description: currentLeader.description || "",
                leaderName: currentLeader.leaderName || "",
                leaderPhotoUrl: currentLeader.leaderPhotoUrl || "",
                linkedinUrl: currentLeader.linkedinUrl || "",
                twitterUrl: currentLeader.twitterUrl || "",
                instagramUrl: currentLeader.instagramUrl || "",
                otherUrl: currentLeader.otherUrl || "",
                websiteUrl: currentLeader.websiteUrl || "",
            })
        } else {
            setFormData({
                name: "",
                description: "",
                leaderName: "",
                leaderPhotoUrl: "",
                linkedinUrl: "",
                twitterUrl: "",
                instagramUrl: "",
                otherUrl: "",
                websiteUrl: "",
            })
        }
    }, [isEditing, currentLeader])

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setFormData((prev) => ({ ...prev, [name]: value }))
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        try {
            const endpoint = isEditing ? `/api/UpdateChapterLeader/${currentLeader.id}` : '/api/AddChapterLeader'
            const method = isEditing ? 'PUT' : 'POST'

            const response = await fetch(endpoint, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    otherUrl: formData.otherUrl,
                }),
            })

            if (!response.ok) {
                throw new Error('Failed to save chapter leader')
            }

            alert(isEditing ? "Chapter leader updated successfully!" : "Chapter leader added successfully!")
            onSuccess()
        } catch (error) {
            console.error("Error submitting form:", error)
            alert("An error occurred. Please try again.")
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-semibold">{isEditing ? "Edit Chapter Leader" : "Add New Chapter Leader"}</h2>
                <button
                    onClick={onClose}
                    className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                    <X size={24} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Chapter Name *
                        </label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="Enter chapter name"
                        />
                    </div>

                    <div>
                        <label htmlFor="leaderName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Leader Name *
                        </label>
                        <input
                            type="text"
                            id="leaderName"
                            name="leaderName"
                            value={formData.leaderName}
                            onChange={handleChange}
                            required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="Enter leader name"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Enter chapter description"
                    />
                </div>

                <div>
                    <label htmlFor="leaderPhotoUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Leader Photo URL *
                    </label>
                    <input
                        type="text"
                        id="leaderPhotoUrl"
                        name="leaderPhotoUrl"
                        value={formData.leaderPhotoUrl}
                        onChange={handleChange}
                        required
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                        placeholder="Enter photo URL"
                    />
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                    <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Social Links</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="linkedinUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                LinkedIn URL
                            </label>
                            <input
                                type="text"
                                id="linkedinUrl"
                                name="linkedinUrl"
                                value={formData.linkedinUrl}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Enter LinkedIn URL"
                            />
                        </div>

                        <div>
                            <label htmlFor="twitterUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                                Twitter URL
                            </label>
                            <input
                                type="text"
                                id="twitterUrl"
                                name="twitterUrl"
                                value={formData.twitterUrl}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                                placeholder="Enter Twitter URL"
                            />
                        </div>
                    </div>

                    <div className="mt-4">
                        <label htmlFor="instagramUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Instagram URL
                        </label>
                        <input
                            type="text"
                            id="instagramUrl"
                            name="instagramUrl"
                            value={formData.instagramUrl}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="Enter Instagram URL"
                        />
                    </div>
                    <div className="mt-4">
                        <label htmlFor="otherUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            WhatsApp URL
                        </label>
                        <input
                            type="text"
                            id="otherUrl"
                            name="otherUrl"
                            value={formData.otherUrl}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="Enter WhatsApp URL"
                        />
                    </div>
                    <div className="mt-4">
                        <label htmlFor="websiteUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Website URL
                        </label>
                        <input
                            type="text"
                            id="websiteUrl"
                            name="websiteUrl"
                            value={formData.websiteUrl}
                            onChange={handleChange}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-pink-100 focus:border-pink-300 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                            placeholder="Enter Website URL"
                        />
                    </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 dark:border-gray-600 dark:text-gray-300 dark:hover:bg-gray-700 transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className="flex-1 flex items-center justify-center px-4 py-2 border border-transparent rounded-md shadow-sm text-white bg-black hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black transition-colors disabled:opacity-50"
                    >
                        {isSubmitting ? (
                            "Saving..."
                        ) : (
                            <>
                                <Save size={18} className="mr-2" />
                                {isEditing ? "Update Leader" : "Save Leader"}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    )
}

export default ChapterLeaderForm
