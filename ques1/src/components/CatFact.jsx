import axios from 'axios'
import React, { useEffect, useState } from 'react'
const CatFact = () => {
    const [catFact, setCatFact] = useState('')
    const getFact = async () => {
        try {
            const response = await axios.get('https://catfact.ninja/fact')
            console.log(response.data.fact)
            setCatFact(response.data.fact)
        } catch (error) {
            console.error('Error fetching cat fact:', error)
        }
        

    }
    useEffect(() => {
        getFact()
    },[])
    return (
        <div>
            <div className='w-100 h-80 bg-gray-300 shadow-amber-50 border-2 rounded-xl flex items-center justify-center flex-col m-4 '>
                <h1 className='text-2xl font-bold mb-4 '>😻 Random Cat Fact</h1>
                <p className='text-lg p-2' >{catFact}</p>
                <button className='mt-4 px-4 py-2 bg-blue-500 text-white rounded' onClick={getFact}>Get New Fact</button>
            </div>
        </div>
    )
}

export default CatFact
