export type ResourceType = {
    id: string
    name: string
    unit: string
    rate: number
}

export type Resource = {
    type: ResourceType
    amount: number
}