import { useLoaderData, type LoaderFunctionArgs } from 'react-router-dom'

const ReferenceDetailPage = () => {
    const ReferenceData = useLoaderData()
    return (
        <div>
            <h1>Reference Detail</h1>
            <p>Name: {ReferenceData.name}</p>
            <p>Description: {ReferenceData.description}</p>
        </div>
    )
}

export default ReferenceDetailPage

export const ReferenceDetailLoader = async ({ params }: LoaderFunctionArgs) => {
    const { id } = params
    if (!id) {
        throw new Error('ID parameter is required')
    }
    const response = await fetch(`http://localhost:5000/ReferenceData/${id}`)
    if (!response.ok) {
        throw new Error('Failed to fetch reference data')
    }
    const data = await response.json()
    return data
}