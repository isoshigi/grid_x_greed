import resourceTypeBasisData from "@/assets/data/resourceTypeBasis.json"
import initialResourceBasisData from "@/assets/data/initialResourceBasis.json"
import facilityBasisData from "@/assets/data/facilityBasis.json"
import facilityConfigData from "@/assets/config/facilityConfig.json"
import type { Facility, Upgrade, Resource, ResourceType } from "@/types"
import { useCompanyStore } from "@/stores/company"

type ResourceTypeBase = {
    id: string
    name: string
    unit: string
    rate: number
}

type initialResourceBase = {
    resourceTypeId: string
    amount: number
}

type UpgradeBase = {
    id: string
    name: string
    Type: 'increaseProduction' | 'decreaseConsumption'
    factor: number
    price: {
        type: string
        amount: number
    }
}

type FacilityBase = {
    id: string
    name: string
    unit: string
    level: number
    price: string
    productionPerSec: string
    consumptionPerSec: string
    upgrades: UpgradeBase[]
}

type FacilityConfig = {
    productionPerConsumptionRatio: number
    productionPerConsumptionDecayFactor: number
    priceInflationFactor: number
    priceCoefficient: number
    priceExponent: number
    upgradePerFacilityPriceRatio: number
    productionCoefficient: number
    productionExponent: number
}

const resourceTypeBasis: Record<string, ResourceTypeBase> = resourceTypeBasisData as Record<string, ResourceTypeBase>
const initialResourceBasis: Record<string, initialResourceBase> = initialResourceBasisData as Record<string, initialResourceBase>
const facilityBasis: Record<string, FacilityBase> = facilityBasisData as Record<string, FacilityBase>
const facilityConfig: FacilityConfig = facilityConfigData as FacilityConfig

export function useAssetLoader() {
    const companyStore = useCompanyStore()

    function loadResourceTypes(): Record<string, ResourceType> {
        const resourceTypes: Record<string, ResourceType> = {}
        Object.entries(resourceTypeBasis).forEach(([key, data]) => {
            resourceTypes[key] = {
                id: data.id,
                name: data.name,
                unit: data.unit,
                rate: data.rate,
            }
        })
        return resourceTypes
    }

    function loadInitialResources(resourceTypes: Record<string, ResourceType>): Record<string, Resource> {
        const initialResources: Record<string, Resource> = {}
        Object.entries(initialResourceBasis).forEach(([key, data]) => {
            initialResources[key] = {
                type: resourceTypes[data.resourceTypeId] as ResourceType,
                amount: data.amount,
            }
        })
        return initialResources
    }

    function loadInitialFacilities(resourceTypes: Record<string, ResourceType>): Record<string, Facility> {
        const facilities: Record<string, Facility> = {}

        Object.entries(facilityBasis).forEach(([key, data]) => {
            const priceType = resourceTypes[data.price]
            const productionType = resourceTypes[data.productionPerSec]
            const consumptionType = resourceTypes[data.consumptionPerSec]

            if (!priceType || !productionType || !consumptionType) {
                console.warn(`Missing resource type definition for facility ${data.id}`)
                return
            }

            const levelFactor = Math.max(data.level, 1)
            const price =
                facilityConfig.priceCoefficient *
                Math.pow(levelFactor, facilityConfig.priceExponent)

            const productionAmount =
                facilityConfig.productionCoefficient *
                Math.pow(levelFactor, facilityConfig.productionExponent)

            const prodToConsRatio =
                facilityConfig.productionPerConsumptionRatio *
                Math.pow(facilityConfig.productionPerConsumptionDecayFactor, levelFactor - 1)
            const consumptionAmount = prodToConsRatio !== 0 ? productionAmount / prodToConsRatio : 0

            const upgrades: Upgrade[] = data.upgrades.map((upgrade) => {
                const upgradePriceType = resourceTypes[upgrade.price.type]
                if (!upgradePriceType) {
                    console.warn(`Missing resource type definition for upgrade price ${upgrade.price.type} in upgrade ${upgrade.id} of facility ${data.id}`)
                    return {
                        id: upgrade.id,
                        name: upgrade.name,
                        Type: upgrade.Type,
                        factor: upgrade.factor,
                        price: {
                            type: priceType,
                            amount: 0,
                        },
                    }
                }

                const levelFactorForUpgrade = Math.max(data.level, 1)

                const facilityBasePrice =
                    facilityConfig.priceCoefficient *
                    Math.pow(levelFactorForUpgrade, facilityConfig.priceExponent)

                const baseUpgradeCost =
                    (facilityBasePrice * facilityConfig.upgradePerFacilityPriceRatio) *
                    upgrade.factor

                return {
                    id: upgrade.id,
                    name: upgrade.name,
                    Type: upgrade.Type,
                    factor: upgrade.factor,
                    price: {
                        type: upgradePriceType,
                        amount: baseUpgradeCost * upgradePriceType.rate,
                    },
                }
            })

            facilities[key] = {
                id: data.id,
                name: data.name,
                unit: data.unit,
                level: data.level,
                amount: 0,
                price: {
                    type: priceType,
                    amount: price * priceType.rate,
                },
                productionPerSec: {
                    type: productionType,
                    amount: productionAmount * productionType.rate,
                },
                consumptionPerSec: {
                    type: consumptionType,
                    amount: consumptionAmount * consumptionType.rate,
                },
                upgrades,
            }
        })

        return facilities
    }

    function loadAssets() {
        const resourceTypes = loadResourceTypes()
        const initialResources = loadInitialResources(resourceTypes)
        const initialFacilities = loadInitialFacilities(resourceTypes)
        companyStore.initCompanyStore(initialResources, initialFacilities, facilityConfig.priceInflationFactor)
    }

    return {
        loadAssets
    }
}