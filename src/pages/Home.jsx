import React from 'react';
import { jobs } from '../utils/data';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
    const navigate=useNavigate()

    const handleNavigate=((id)=>{
 navigate(`/jobs/${id}`)
    })
    return (

        <div className="container mx-auto">
            <div className='mt-6 flex gap-5 flex-wrap'>

                {jobs.map((item, index) => {
                    return (
                        <div class="max-w-sm p-6 bg-white border border-gray-200 rounded-lg shadow-sm " key={index + item.id}>

                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-xl font-semibold text-gray-800">
                                    {item.title}
                                </h2>
                                <span
                                    className={`text-sm font-semibold px-3 py-1 rounded-full ${item.ai_match_score > 90
                                            ? "bg-green-100 text-green-700"
                                            : item.ai_match_score > 70
                                                ? "bg-yellow-100 text-yellow-700"
                                                : "bg-red-100 text-red-700"
                                        }`}
                                >
                                    AI Match: {item.ai_match_score}%
                                </span>
                            </div>

                            <div className="text-gray-700 flex gap-1">
                                <svg className="w-6 h-6 text-blue-800" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                    <path fill-rule="evenodd" d="M12 2c-.791 0-1.55.314-2.11.874l-.893.893a.985.985 0 0 1-.696.288H7.04A2.984 2.984 0 0 0 4.055 7.04v1.262a.986.986 0 0 1-.288.696l-.893.893a2.984 2.984 0 0 0 0 4.22l.893.893a.985.985 0 0 1 .288.696v1.262a2.984 2.984 0 0 0 2.984 2.984h1.262c.261 0 .512.104.696.288l.893.893a2.984 2.984 0 0 0 4.22 0l.893-.893a.985.985 0 0 1 .696-.288h1.262a2.984 2.984 0 0 0 2.984-2.984V15.7c0-.261.104-.512.288-.696l.893-.893a2.984 2.984 0 0 0 0-4.22l-.893-.893a.985.985 0 0 1-.288-.696V7.04a2.984 2.984 0 0 0-2.984-2.984h-1.262a.985.985 0 0 1-.696-.288l-.893-.893A2.984 2.984 0 0 0 12 2Zm3.683 7.73a1 1 0 1 0-1.414-1.413l-4.253 4.253-1.277-1.277a1 1 0 0 0-1.415 1.414l1.985 1.984a1 1 0 0 0 1.414 0l4.96-4.96Z" clip-rule="evenodd" />
                                </svg>

                                <p className='text-blue'> <span className='font-bold'>Company : </span>{item.company}</p>

                            </div>
                            <div className="text-gray-700 flex gap-1">

                                <div className="text-gray-700 flex gap-1">
                                    <svg className="w-6 h-6 text-red-800 " aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 24 24">
                                        <path fill-rule="evenodd" d="M5 9a7 7 0 1 1 8 6.93V21a1 1 0 1 1-2 0v-5.07A7.001 7.001 0 0 1 5 9Zm5.94-1.06A1.5 1.5 0 0 1 12 7.5a1 1 0 1 0 0-2A3.5 3.5 0 0 0 8.5 9a1 1 0 0 0 2 0c0-.398.158-.78.44-1.06Z" clip-rule="evenodd" />
                                    </svg>

                                    <p className='text-blue'> <span className='text-bold'>Location : </span>{item.location}</p>

                                </div>

                            </div>


                            <p class="mb-2 mt-1 text-[13px] pl-2 text-gray-700 dark:text-gray-400">{item.description}</p>
                            <div className="flex gap-2">
                                {/* <Link to={`jobs/${item.id}`}> */}
                                 <button type="button" onClick={()=>handleNavigate(item.id)} class="text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 shadow-lg shadow-blue-500/50 dark:shadow-lg dark:shadow-blue-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2 flex items-center justify-center">
                                 
                            Details
                                <svg class="rtl:rotate-180 w-3.5 h-3.5 ms-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 5h12m0 0L9 1m4 4L9 9" />
                                </svg>
                            </button>
                            {/* </Link> */}

                            {/* <button type="button" class="text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 shadow-lg shadow-green-500/50 dark:shadow-lg dark:shadow-green-800/80 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
                            Apply Now
                            </button> */}
                            </div>
                           
                        </div>
                    )

                })

                }


            </div>
        </div>

    );
};

export default Home;