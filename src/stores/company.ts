import type { Facility, Resource } from '@/types'
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCompanyStore = defineStore('company', () => {
    const resources = ref<Record<string, Resource>>({})
    const facilities = ref<Record<string, Facility>>({})
    const priceInflationRate = ref(1)

    function initCompanyStore(newResources: Record<string, Resource>, newFacilities: Record<string, Facility>, newPriceInflationRate: number) {
        resources.value = structuredClone(newResources)
        facilities.value = structuredClone(newFacilities)
        priceInflationRate.value = newPriceInflationRate
    }

    function addResource(resourceToAdd: Resource) {
        const resource = resources.value[resourceToAdd.type.id]
        if (!resource) {
            resources.value[resourceToAdd.type.id] = structuredClone(resourceToAdd)
        } else {
            resource.amount += resourceToAdd.amount
        }
    }

    function buyFacility(facilityId: string) {
        const facility = facilities.value[facilityId]
        if (!facility) {
            console.warn(`Facility with id ${facilityId} not found`)
            return
        }
        const priceResource = { ...facility.price }
        priceResource.amount = -priceResource.amount
        addResource(priceResource)
        facility.amount += 1
        facility.price.amount *= priceInflationRate.value
        return
    }

    function upgradeFacility(facilityId: string, upgradeId: string) {
        const facility = facilities.value[facilityId]
        if (!facility) {
            console.warn(`Facility with id ${facilityId} not found`)
            return
        }
        const upgrade = facility.upgrades.find(u => u.id === upgradeId)
        if (!upgrade) {
            console.warn(`Upgrade with id ${upgradeId} not found for facility ${facilityId}`)
            return
        }
        switch (upgrade.Type) {
            case 'increaseProduction':
                facility.productionPerSec.amount *= upgrade.factor
                break
            case 'decreaseConsumption':
                facility.consumptionPerSec.amount *= upgrade.factor
                break
            default:
                console.warn(`Unknown upgrade type ${upgrade.Type} for upgrade ${upgradeId}`)
        }
        upgrade.price.amount *= priceInflationRate.value
    }

    const totalProductions = computed<Record<string, Resource>>(() => {
        const totals: Record<string, Resource> = {}
        Object.values(facilities.value).forEach((f) => {
            const prodTypeId = f.productionPerSec.type.id
            const perUnit = f.productionPerSec.amount ?? 0
            const totalForFacility = perUnit * (f.amount ?? 0)
            const prev = totals[prodTypeId] ?? { type: f.productionPerSec.type, amount: 0 }
            totals[prodTypeId] = {
                type: f.productionPerSec.type,
                amount: prev.amount + totalForFacility,
            }
        })
        return totals
    })

    const totalConsumptions = computed<Record<string, Resource>>(() => {
        const totals: Record<string, Resource> = {}
        Object.values(facilities.value).forEach((f) => {
            const consTypeId = f.consumptionPerSec.type.id
            const perUnit = f.consumptionPerSec.amount ?? 0
            const totalForFacility = perUnit * (f.amount ?? 0)
            const prev = totals[consTypeId] ?? { type: f.consumptionPerSec.type, amount: 0 }
            totals[consTypeId] = {
                type: f.consumptionPerSec.type,
                amount: prev.amount + totalForFacility,
            }
        })
        return totals
    })

    const facilityIds = computed<string[]>(() => {
        const all = facilities.value
        const ownedLevels = Object.values(all)
            .filter(f => (f.amount ?? 0) > 0)
            .map(f => f.level ?? 0)

        const maxOwnedLevel = ownedLevels.length ? Math.max(...ownedLevels) : 0
        const allowedLevel = maxOwnedLevel + 1

        return Object.keys(all).filter(id => (all[id]?.level ?? 0) <= allowedLevel)
    })

    return {
        resources,
        facilities,
        priceInflationRate,
        initCompanyStore,
        addResource,
        buyFacility,
        upgradeFacility,
        totalProductions,
        totalConsumptions,
        facilityIds,
    }
})