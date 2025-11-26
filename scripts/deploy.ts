import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deploying contracts...");
  const balance = await ethers.provider.getBalance(deployer.address);
  console.log("Account balance:", ethers.formatEther(balance), "ETH");

  // Deploy StakingPool
  console.log("\nDeploying StakingPool...");
  const StakingPool = await ethers.getContractFactory("StakingPool");
  const stakingPool = await StakingPool.deploy();
  await stakingPool.waitForDeployment();
  const stakingPoolAddress = await stakingPool.getAddress();
  console.log("StakingPool deployed to:", stakingPoolAddress);

  // Deploy RewardCalculator
  console.log("\nDeploying RewardCalculator...");
  const RewardCalculator = await ethers.getContractFactory("RewardCalculator");
  const rewardCalculator = await RewardCalculator.deploy();
  await rewardCalculator.waitForDeployment();
  const rewardCalculatorAddress = await rewardCalculator.getAddress();
  console.log("RewardCalculator deployed to:", rewardCalculatorAddress);

  // Deploy ValidatorManager
  console.log("\nDeploying ValidatorManager...");
  const ValidatorManager = await ethers.getContractFactory("ValidatorManager");
  const validatorManager = await ValidatorManager.deploy();
  await validatorManager.waitForDeployment();
  const validatorManagerAddress = await validatorManager.getAddress();
  console.log("ValidatorManager deployed to:", validatorManagerAddress);

  // Summary
  console.log("\n" + "=".repeat(60));
  console.log("Deployment Summary");
  console.log("=".repeat(60));
  console.log("STAKING_POOL:", stakingPoolAddress);
  console.log("REWARD_CALCULATOR:", rewardCalculatorAddress);
  console.log("VALIDATOR_MANAGER:", validatorManagerAddress);
  console.log("=".repeat(60));

  // Save addresses to .env format
  console.log("\nAdd these to your .env file:");
  console.log(`STAKING_POOL_ADDRESS=${stakingPoolAddress}`);
  console.log(`REWARD_CALCULATOR_ADDRESS=${rewardCalculatorAddress}`);
  console.log(`VALIDATOR_MANAGER_ADDRESS=${validatorManagerAddress}`);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });