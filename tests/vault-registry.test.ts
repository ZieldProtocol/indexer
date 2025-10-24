import {
  assert,
  describe,
  test,
  clearStore,
  beforeAll,
  afterAll
} from "matchstick-as/assembly/index"
import { Address } from "@graphprotocol/graph-ts"
import { AdapterRegistered } from "../generated/schema"
import { AdapterRegistered as AdapterRegisteredEvent } from "../generated/VaultRegistry/VaultRegistry"
import { handleAdapterRegistered } from "../src/vault-registry"
import { createAdapterRegisteredEvent } from "./vault-registry-utils"

// Tests structure (matchstick-as >=0.5.0)
// https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#tests-structure

describe("Describe entity assertions", () => {
  beforeAll(() => {
    let protocolName = "Example string value"
    let adapter = Address.fromString(
      "0x0000000000000000000000000000000000000001"
    )
    let newAdapterRegisteredEvent = createAdapterRegisteredEvent(
      protocolName,
      adapter
    )
    handleAdapterRegistered(newAdapterRegisteredEvent)
  })

  afterAll(() => {
    clearStore()
  })

  // For more test scenarios, see:
  // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#write-a-unit-test

  test("AdapterRegistered created and stored", () => {
    assert.entityCount("AdapterRegistered", 1)

    // 0xa16081f360e3847006db660bae1c6d1b2e17ec2a is the default address used in newMockEvent() function
    assert.fieldEquals(
      "AdapterRegistered",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "protocolName",
      "Example string value"
    )
    assert.fieldEquals(
      "AdapterRegistered",
      "0xa16081f360e3847006db660bae1c6d1b2e17ec2a-1",
      "adapter",
      "0x0000000000000000000000000000000000000001"
    )

    // More assert options:
    // https://thegraph.com/docs/en/subgraphs/developing/creating/unit-testing-framework/#asserts
  })
})
