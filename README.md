# ShadowStaking

**Private Staking Platform**

Staking platform where stake sizes and validators remain encrypted. Protects against attacks on large stakers.

## Overview

Traditional staking exposes your position size. ShadowStaking keeps everything encrypted.

## Key Features

- Encrypted token staking
- Private validator selection
- Confidential reward calculations
- Encrypted delegation management
- Private staking history
- Public decryption for withdrawals

## Quick Start

```bash
npm install && npm run compile && npm run deploy
```

## Structure

```
ShadowStaking/
├── staking/
│   ├── StakingPool.sol
│   ├── ValidatorRegistry.sol
│   └── RewardDistributor.sol
├── deploy/
├── test/
└── ui/
```

## Contracts

- **StakingPool** - Main staking pool
- **ValidatorRegistry** - Encrypted validator registry
- **RewardDistributor** - Private reward distribution

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

---

MIT License


