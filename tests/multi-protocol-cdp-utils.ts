import { newMockEvent } from "matchstick-as"
import { ethereum, Address, BigInt } from "@graphprotocol/graph-ts"
import {
  Borrowed,
  CollateralDeposited,
  CollateralWithdrawn,
  Liquidated,
  OwnershipTransferred,
  Repaid,
  ZieldTokenCreated
} from "../generated/MultiProtocolCDP/MultiProtocolCDP"

export function createBorrowedEvent(
  user: Address,
  amount: BigInt,
  totalDebt: BigInt
): Borrowed {
  let borrowedEvent = changetype<Borrowed>(newMockEvent())

  borrowedEvent.parameters = new Array()

  borrowedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  borrowedEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )
  borrowedEvent.parameters.push(
    new ethereum.EventParam(
      "totalDebt",
      ethereum.Value.fromUnsignedBigInt(totalDebt)
    )
  )

  return borrowedEvent
}

export function createCollateralDepositedEvent(
  user: Address,
  yieldToken: Address,
  amount: BigInt,
  protocol: string
): CollateralDeposited {
  let collateralDepositedEvent = changetype<CollateralDeposited>(newMockEvent())

  collateralDepositedEvent.parameters = new Array()

  collateralDepositedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  collateralDepositedEvent.parameters.push(
    new ethereum.EventParam(
      "yieldToken",
      ethereum.Value.fromAddress(yieldToken)
    )
  )
  collateralDepositedEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )
  collateralDepositedEvent.parameters.push(
    new ethereum.EventParam("protocol", ethereum.Value.fromString(protocol))
  )

  return collateralDepositedEvent
}

export function createCollateralWithdrawnEvent(
  user: Address,
  yieldToken: Address,
  amount: BigInt
): CollateralWithdrawn {
  let collateralWithdrawnEvent = changetype<CollateralWithdrawn>(newMockEvent())

  collateralWithdrawnEvent.parameters = new Array()

  collateralWithdrawnEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  collateralWithdrawnEvent.parameters.push(
    new ethereum.EventParam(
      "yieldToken",
      ethereum.Value.fromAddress(yieldToken)
    )
  )
  collateralWithdrawnEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )

  return collateralWithdrawnEvent
}

export function createLiquidatedEvent(
  user: Address,
  liquidator: Address,
  debtCovered: BigInt,
  collateralSeized: BigInt
): Liquidated {
  let liquidatedEvent = changetype<Liquidated>(newMockEvent())

  liquidatedEvent.parameters = new Array()

  liquidatedEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  liquidatedEvent.parameters.push(
    new ethereum.EventParam(
      "liquidator",
      ethereum.Value.fromAddress(liquidator)
    )
  )
  liquidatedEvent.parameters.push(
    new ethereum.EventParam(
      "debtCovered",
      ethereum.Value.fromUnsignedBigInt(debtCovered)
    )
  )
  liquidatedEvent.parameters.push(
    new ethereum.EventParam(
      "collateralSeized",
      ethereum.Value.fromUnsignedBigInt(collateralSeized)
    )
  )

  return liquidatedEvent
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

export function createRepaidEvent(
  user: Address,
  amount: BigInt,
  remainingDebt: BigInt
): Repaid {
  let repaidEvent = changetype<Repaid>(newMockEvent())

  repaidEvent.parameters = new Array()

  repaidEvent.parameters.push(
    new ethereum.EventParam("user", ethereum.Value.fromAddress(user))
  )
  repaidEvent.parameters.push(
    new ethereum.EventParam("amount", ethereum.Value.fromUnsignedBigInt(amount))
  )
  repaidEvent.parameters.push(
    new ethereum.EventParam(
      "remainingDebt",
      ethereum.Value.fromUnsignedBigInt(remainingDebt)
    )
  )

  return repaidEvent
}

export function createZieldTokenCreatedEvent(
  yieldToken: Address,
  zieldToken: Address,
  protocol: string
): ZieldTokenCreated {
  let zieldTokenCreatedEvent = changetype<ZieldTokenCreated>(newMockEvent())

  zieldTokenCreatedEvent.parameters = new Array()

  zieldTokenCreatedEvent.parameters.push(
    new ethereum.EventParam(
      "yieldToken",
      ethereum.Value.fromAddress(yieldToken)
    )
  )
  zieldTokenCreatedEvent.parameters.push(
    new ethereum.EventParam(
      "zieldToken",
      ethereum.Value.fromAddress(zieldToken)
    )
  )
  zieldTokenCreatedEvent.parameters.push(
    new ethereum.EventParam("protocol", ethereum.Value.fromString(protocol))
  )

  return zieldTokenCreatedEvent
}
