// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";
import {FHE} from "@fhevm/solidity/lib/FHE.sol";
import {euint64} from "@fhevm/solidity/lib/FHE.sol";

contract StakingPool is ZamaEthereumConfig {
    using FHE for euint64;

    struct Stake {
        address staker;
        address validator;
        euint64 amount;
        uint256 stakedAt;
        bool active;
    }

    mapping(address => Stake[]) public stakes;
    euint64 public totalStaked;

    event Staked(address indexed staker, address indexed validator, uint256 stakeId);
    event Unstaked(address indexed staker, uint256 stakeId);
    event RewardsDistributed(address indexed staker, euint64 amount);

    function stake(
        address validator,
        euint64 encryptedAmount
    ) external returns (uint256 stakeId) {
        stakeId = stakes[msg.sender].length;
        stakes[msg.sender].push(Stake({
            staker: msg.sender,
            validator: validator,
            amount: encryptedAmount,
            stakedAt: block.timestamp,
            active: true
        }));
        totalStaked = FHE.add(totalStaked, encryptedAmount);
        emit Staked(msg.sender, validator, stakeId);
    }

    function unstake(uint256 stakeId) external {
        Stake storage userStake = stakes[msg.sender][stakeId];
        require(userStake.active, "Not staked");
        require(userStake.staker == msg.sender, "Not owner");
        
        totalStaked = FHE.sub(totalStaked, userStake.amount);
        userStake.active = false;
        emit Unstaked(msg.sender, stakeId);
    }

    function distributeRewards(address staker, euint64 encryptedReward) external {
        emit RewardsDistributed(staker, encryptedReward);
    }
}

