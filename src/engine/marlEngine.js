// VisionRL — Multi-Agent Reinforcement Learning (MARL) Simulator Engine

export class MarlSimulationEngine {
  constructor(algorithm = 'MAPPO') {
    this.algorithm = algorithm;
    this.stepCount = 0;
    this.rewardHistory = Array.from({ length: 25 }, (_, i) => ({
      step: i,
      reward: 45 + Math.sin(i * 0.4) * 15 + Math.random() * 8,
      coverage: 72 + Math.cos(i * 0.3) * 12,
      energyCost: 18 - Math.sin(i * 0.2) * 5,
      responseTime: 4.2 - (i * 0.1) + Math.random() * 0.4
    }));
    this.anomalyDetectionRate = 94.6;
    this.blindspotCoverage = 88.4;
    this.energyEfficiency = 91.2;
    this.avgResponseTimeSec = 2.4;
  }

  setAlgorithm(algo) {
    this.algorithm = algo;
  }

  nextStep(activeScenario = null) {
    this.stepCount++;
    const prevReward = this.rewardHistory[this.rewardHistory.length - 1].reward;

    let scenarioMultiplier = 1.0;
    let penalty = 0;

    if (activeScenario === 'FLASH_MOB') {
      scenarioMultiplier = 0.85;
      penalty = 12;
    } else if (activeScenario === 'SMOKE_OUTBREAK') {
      scenarioMultiplier = 0.78;
      penalty = 18;
    }

    const algoBonus = this.algorithm === 'MAPPO' ? 4 : this.algorithm === 'QMIX' ? 3 : 1;
    const newReward = Math.min(100, Math.max(20, prevReward + (Math.random() * 6 - 2.5) + algoBonus - penalty * 0.1));
    const newCoverage = Math.min(99.5, Math.max(60, 85 + (Math.random() * 8 - 4) + algoBonus * 1.2));
    const newEnergy = Math.max(5, 22 - (newCoverage * 0.15));
    const newResponseTime = Math.max(1.1, (4.5 - (this.stepCount * 0.05) - algoBonus * 0.3).toFixed(1));

    const nextEntry = {
      step: this.stepCount + 24,
      reward: parseFloat(newReward.toFixed(1)),
      coverage: parseFloat(newCoverage.toFixed(1)),
      energyCost: parseFloat(newEnergy.toFixed(1)),
      responseTime: parseFloat(newResponseTime)
    };

    this.rewardHistory.push(nextEntry);
    if (this.rewardHistory.length > 30) {
      this.rewardHistory.shift();
    }

    this.blindspotCoverage = nextEntry.coverage;
    this.avgResponseTimeSec = nextEntry.responseTime;
    this.energyEfficiency = parseFloat((100 - nextEntry.energyCost).toFixed(1));

    return {
      step: this.stepCount,
      history: this.rewardHistory,
      metrics: {
        reward: nextEntry.reward,
        coverage: this.blindspotCoverage,
        responseTime: this.avgResponseTimeSec,
        energyEfficiency: this.energyEfficiency,
        detectionRate: this.anomalyDetectionRate
      }
    };
  }
}
