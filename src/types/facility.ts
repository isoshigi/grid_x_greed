import type { Resource } from "./resource"

export type Facility = {
    id: string
    name: string
    unit: string
    level: number
    amount: number
    price: Resource
    productionPerSec: Resource
    consumptionPerSec: Resource
    upgrades: Upgrade[]
}

export type Upgrade = {
    id: string
    name: string
    Type: 'increaseProduction' | 'decreaseConsumption'
    factor: number
    price: Resource
}