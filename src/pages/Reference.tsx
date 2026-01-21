import React from 'react'
import { Link, useLoaderData } from 'react-router-dom';

const ReferencePage = () => {
    const ReferenceData = useLoaderData()
    return (
        <>
            <h1>List of Reference</h1>
            <ul>
                {ReferenceData.map((reference: any) => (
                    <Link key={reference.id} to={`/reference/${reference.id}`}>{reference.name}</Link>
                ))}
            </ul>
        </>
    )
}

export default ReferencePage;


export const ReferenceDataLoader = async () => {
    try {
        const response = await fetch('http://localhost:5000/ReferenceData')
        if (!response.ok) {
            throw new Error('Failed to fetch reference data')
        }
        const data = await response.json()
        return data
    } catch (error) {
        console.error('Error fetching reference data:', error)
        throw error
    }
}