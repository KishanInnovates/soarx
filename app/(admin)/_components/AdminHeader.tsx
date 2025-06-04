interface AdminHeaderProps {
    title: string
}

const AdminHeader = ({ title }: AdminHeaderProps) => {
    return (
        <div className="flex flex-col gap-4 mb-8">
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{title}</h1>
            <div className="flex items-center gap-2">
                <div className="h-1 w-16 bg-[#FAF0F1] dark:bg-gray-700"></div>
                <p className="text-gray-500 dark:text-gray-400">Admin Dashboard</p>
            </div>
        </div>
    )
}

export default AdminHeader
