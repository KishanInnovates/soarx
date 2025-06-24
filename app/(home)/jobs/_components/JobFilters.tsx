import React, { useState } from 'react';
import axios from 'axios';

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

    console.log("Selected Roles:", selectedRoles);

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
    <div className="p-4 bg-white rounded-lg shadow-md w-56 ml-10">
      <h2 className="text-xl font-semibold mb-4">Filters</h2>

      <div>
        <h3 className="text-md font-medium mb-2">Working schedule</h3>
        {Object.entries(workingSchedule).map(([key, value]) => (
          <label
            key={key}
            className="flex items-center relative justify-between w-full mb-2 h-10 px-3"
          >
            <div className="w-4">
              <input
                type="checkbox"
                checked={value}
                className="w-7 h-7"
                onChange={() => handleCheckboxChange(key)}
              />
            </div>
            <span className="w-20">
              {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </span>
          </label>
        ))}
      </div>

      <button
        onClick={handleApplyFilters}
        className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default JobFilters;
