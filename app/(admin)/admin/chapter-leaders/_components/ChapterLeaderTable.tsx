"use client"

import { useEffect, useState } from "react";
import Image from "next/image";
import { Edit2, Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";

interface ChapterLeaderTableProps {
    onEdit: (leader: any) => void;
}

const ChapterLeaderTable = ({ onEdit }: ChapterLeaderTableProps) => {
    const [leaders, setLeaders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchLeaders = async () => {
            try {
                const res = await fetch("/api/FetchChapterLeader");
                const data = await res.json();

                if (data.status) {
                    setLeaders(data.data);
                } else {
                    console.error(data.message);
                }
            } catch (error) {
                console.error("Error fetching leaders:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchLeaders();
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm("Are you sure you want to delete this chapter leader?")) {
            try {
                // Replace with real delete API call
                const res = await fetch("/api/DeleteChapterLeader", {
                    method: "DELETE",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ id }),
                });
            } catch (error) {
                console.error("Error deleting leader:", error);
                alert("An error occurred. Please try again.");
            }
        }
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-semibold">Chapter Leaders</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                    Manage all chapter leaders across different campuses
                </p>
            </div>

            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                    <thead className="bg-gray-50 dark:bg-gray-900">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase">Leader</th>
                            <th className="px-6 py-3 text-left text-xs font-medium uppercase">Position</th>
                            <th className="px-6 py-3 text-right text-xs font-medium uppercase">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white dark:bg-gray-800 divide-y">
                        {loading ? (
                            <tr><td className="px-6 py-4" colSpan={4}>Loading...</td></tr>
                        ) : leaders.length === 0 ? (
                            <tr><td className="px-6 py-4" colSpan={4}>No chapter leaders found</td></tr>
                        ) : (
                            leaders.map((leader) => (
                                <tr key={leader.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center">
                                            <div className="h-10 w-10 relative">
                                                <Image
                                                    src={leader.leaderPhotoUrl || "/placeholder.svg"}
                                                    alt={leader.leaderName}
                                                    fill
                                                    className="rounded-full object-cover"
                                                />
                                            </div>
                                            <div className="ml-4">
                                                <div className="text-sm font-medium">{leader.leaderName}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm">{leader.name}</td>
                                    
                                    <td className="px-6 py-4 text-right">
                                        <button onClick={() => onEdit(leader)} className="mr-3 text-gray-600 dark:text-gray-400"><Edit2 size={16} /></button>
                                        <button onClick={() => handleDelete(leader.id)} className="text-red-600 dark:text-red-400"><Trash2 size={16} /></button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ChapterLeaderTable;
