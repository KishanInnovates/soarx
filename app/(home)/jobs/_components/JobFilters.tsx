import React, { useState } from 'react';
import axios from 'axios';
import { Check } from 'lucide-react';

type FilterSection = {
  [key: string]: boolean;
};

type JobFiltersProps = {
  onJobsFiltered: (jobs: any[]) => void; // parent callback
};

const JobFilters: React.FC<JobFiltersProps> = ({ onJobsFiltered }) => {
  const [workingSchedule, setWorkingSchedule] = useState<FilterSection>({
    fulltime: true,
    parttime: true,
    internship: false,
    projectwork: true,
    volunteering: false,
  });

  const roleMapping: Record<string, string> = {
    fulltime: "full time",
    parttime: "part time",
    internship: "internship",
    projectwork: "project work",
    volunteering: "volunteering",
  };

  const handleCheckboxChange = (key: string) => {
    setWorkingSchedule(prev => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleApplyFilters = async () => {
    const selectedRoles = Object.entries(workingSchedule)
      .filter(([_, value]) => value)
      .map(([key]) => roleMapping[key] || key)
      .join(',');

    try {
      const response = await axios.get('/api/jobs', {
        params: {
          jobRole: selectedRoles,
        },
      });
      onJobsFiltered(response.data as any[]);
    } catch (error) {
      console.error("Error fetching filtered jobs", error);
    }
  };

  return (
    <div className="w-full lg:w-[255px] border border-gray-200 rounded-xl bg-white p-4 shadow-sm">
      <h2 className="text-sm font-semibold text-gray-900 mb-4">Filters</h2>

      <div className="space-y-3">
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Working Schedule
        </h3>

        <div className="flex flex-col gap-1">
          {Object.entries(workingSchedule).map(([key, value]) => (
            <button
              key={key}
              onClick={() => handleCheckboxChange(key)}
              className={`group flex items-center justify-between text-sm px-3 py-2 rounded-md border ${value
                  ? "bg-gray-100 border-gray-300 text-black"
                  : "border-transparent text-gray-500 hover:bg-gray-50"
                } transition-all`}
            >
              <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
              {value && (
                <Check className="w-4 h-4 text-gray-700 group-hover:text-black" />
              )}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleApplyFilters}
        className="mt-6 w-full text-sm bg-black text-white py-2 rounded-md hover:bg-gray-900 transition"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default JobFilters;
