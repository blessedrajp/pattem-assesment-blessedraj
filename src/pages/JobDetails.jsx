import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { jobs } from '../utils/data';
import { useApplication } from '../hooks/useApplication';

const JobDetails = () => {
    const id = useParams()
    const particularjob = jobs.filter((item) => item.id == id.id)
    const navigate = useNavigate()

    const [applied, setapllied] = useState(false);

    const {appliedJobs,handleStoreApplied}=useApplication()


    const handleBack = () => {
       navigate(`/`)
    };

    const handleApply = (itemID) => {
      handleStoreApplied(itemID)
       
    };



    useEffect(() => {
      // effect logic here
       const isApllied=appliedJobs.includes(Number(id.id))
      setapllied(isApllied)
    }, [appliedJobs,handleStoreApplied]);
    


    return (
        <div className="container p-5">
            <div className=' bg-gray-50 py-10 px-4'>

                <div className="container">
                    {particularjob.map((item) => {
                        return (
                            <><div className="container mx-auto mt-10">
                                <h1 className="text-3xl font-bold mb-4">{item.title}</h1>
                                <div className="flex">
                                    <svg className="w-6 h-6 text-blue-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                        <path fill-rule="evenodd" d="M12 2c-.791 0-1.55.314-2.11.874l-.893.893a.985.985 0 0 1-.696.288H7.04A2.984 2.984 0 0 0 4.055 7.04v1.262a.986.986 0 0 1-.288.696l-.893.893a2.984 2.984 0 0 0 0 4.22l.893.893a.985.985 0 0 1 .288.696v1.262a2.984 2.984 0 0 0 2.984 2.984h1.262c.261 0 .512.104.696.288l.893.893a2.984 2.984 0 0 0 4.22 0l.893-.893a.985.985 0 0 1 .696-.288h1.262a2.984 2.984 0 0 0 2.984-2.984V15.7c0-.261.104-.512.288-.696l.893-.893a2.984 2.984 0 0 0 0-4.22l-.893-.893a.985.985 0 0 1-.288-.696V7.04a2.984 2.984 0 0 0-2.984-2.984h-1.262a.985.985 0 0 1-.696-.288l-.893-.893A2.984 2.984 0 0 0 12 2Zm3.683 7.73a1 1 0 1 0-1.414-1.413l-4.253 4.253-1.277-1.277a1 1 0 0 0-1.415 1.414l1.985 1.984a1 1 0 0 0 1.414 0l4.96-4.96Z" clip-rule="evenodd" />
                                    </svg>
                                    <p className="text-lg text-gray-700 mb-2"><b>Company:</b> {item.company}</p>
                                </div>
                                <div className="flex">
                                    <svg className="w-6 h-6 text-red-800 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                        <path fill-rule="evenodd" d="M5 9a7 7 0 1 1 8 6.93V21a1 1 0 1 1-2 0v-5.07A7.001 7.001 0 0 1 5 9Zm5.94-1.06A1.5 1.5 0 0 1 12 7.5a1 1 0 1 0 0-2A3.5 3.5 0 0 0 8.5 9a1 1 0 0 0 2 0c0-.398.158-.78.44-1.06Z" clip-rule="evenodd" />
                                    </svg>
                                    <p className="text-lg text-gray-700 mb-2"><b>Location:</b> {item.location}</p>
                                </div>


                                <p className="text-gray-600 mt-4">{item.description}</p>
                            </div>
                            <button onClick={() => handleApply(item.id)} disabled={applied} type="button" class="mt-4 text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
                                   {applied?"Applied": "Apply Now"}
                                </button>
                                <button onClick={handleBack} type="button" class="text-white bg-gray-800 hover:bg-gray-900 focus:outline-none focus:ring-4 focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 me-2 mb-2 dark:bg-gray-800 dark:hover:bg-gray-700 dark:focus:ring-gray-700 dark:border-gray-700">Back</button>
                                </>
                        )
                    })}
                    
                </div>
            </div>
        </div>

    );
};

export default JobDetails;