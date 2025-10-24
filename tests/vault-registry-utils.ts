import { newMockEvent } from "matchstick-as"
import { ethereum, Address } from "@graphprotocol/graph-ts"
import {
  AdapterRegistered,
  AdapterRemoved,
  OwnershipTransferred,
  TokenRemoved,
  TokenWhitelisted
} from "../generated/VaultRegistry/VaultRegistry"

export function createAdapterRegisteredEvent(
  protocolName: string,
  adapter: Address
): AdapterRegistered {
  let adapterRegisteredEvent = changetype<AdapterRegistered>(newMockEvent())

  adapterRegisteredEvent.parameters = new Array()

  adapterRegisteredEvent.parameters.push(
    new ethereum.EventParam(
      "protocolName",
      ethereum.Value.fromString(protocolName)
    )
  )
  adapterRegisteredEvent.parameters.push(
    new ethereum.EventParam("adapter", ethereum.Value.fromAddress(adapter))
  )

  return adapterRegisteredEvent
}

export function createAdapterRemovedEvent(
  protocolName: string
): AdapterRemoved {
  let adapterRemovedEvent = changetype<AdapterRemoved>(newMockEvent())

  adapterRemovedEvent.parameters = new Array()

  adapterRemovedEvent.parameters.push(
    new ethereum.EventParam(
      "protocolName",
      ethereum.Value.fromString(protocolName)
    )
  )

  return adapterRemovedEvent
}

export function createOwnershipTransferredEvent(
  previousOwner: Address,
  newOwner: Address
): OwnershipTransferred {
  let ownershipTransferredEvent =
    changetype<OwnershipTransferred>(newMockEvent())

  ownershipTransferredEvent.parameters = new Array()

  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam(
      "previousOwner",
      ethereum.Value.fromAddress(previousOwner)
    )
  )
  ownershipTransferredEvent.parameters.push(
    new ethereum.EventParam("newOwner", ethereum.Value.fromAddress(newOwner))
  )

  return ownershipTransferredEvent
}

export function createTokenRemovedEvent(token: Address): TokenRemoved {
  let tokenRemovedEvent = changetype<TokenRemoved>(newMockEvent())

  tokenRemovedEvent.parameters = new Array()

  tokenRemovedEvent.parameters.push(
    new ethereum.EventParam("token", ethereum.Value.fromAddress(token))
  )

  return tokenRemovedEvent
}

export function createTokenWhitelistedEvent(
  token: Address,
  protocolName: string
): TokenWhitelisted {
  let tokenWhitelistedEvent = changetype<TokenWhitelisted>(newMockEvent())

  tokenWhitelistedEvent.parameters = new Array()

  tokenWhitelistedEvent.parameters.push(
    new ethereum.EventParam("token", ethereum.Value.fromAddress(token))
  )
  tokenWhitelistedEvent.parameters.push(
    new ethereum.EventParam(
      "protocolName",
      ethereum.Value.fromString(protocolName)
    )
  )

  return tokenWhitelistedEvent
}
