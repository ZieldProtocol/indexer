import {
  AdapterRegistered as AdapterRegisteredEvent,
  AdapterRemoved as AdapterRemovedEvent,
  OwnershipTransferred as OwnershipTransferredEvent,
  TokenRemoved as TokenRemovedEvent,
  TokenWhitelisted as TokenWhitelistedEvent,
} from "../generated/VaultRegistry/VaultRegistry"
import {
  AdapterRegistered,
  AdapterRemoved,
  OwnershipTransferred,
  TokenRemoved,
  TokenWhitelisted,
} from "../generated/schema"

export function handleAdapterRegistered(event: AdapterRegisteredEvent): void {
  let entity = new AdapterRegistered(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.protocolName = event.params.protocolName.toString()
  entity.adapter = event.params.adapter

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleAdapterRemoved(event: AdapterRemovedEvent): void {
  let entity = new AdapterRemoved(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.protocolName = event.params.protocolName.toString()

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleOwnershipTransferred(
  event: OwnershipTransferredEvent,
): void {
  let entity = new OwnershipTransferred(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.previousOwner = event.params.previousOwner
  entity.newOwner = event.params.newOwner

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleTokenRemoved(event: TokenRemovedEvent): void {
  let entity = new TokenRemoved(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.token = event.params.token

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleTokenWhitelisted(event: TokenWhitelistedEvent): void {
  let entity = new TokenWhitelisted(
    event.transaction.hash.concatI32(event.logIndex.toI32()),
  )
  entity.token = event.params.token
  entity.protocolName = event.params.protocolName.toString()

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
