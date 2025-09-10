package com.knowledge.work.controller;

import com.knowledge.work.entity.RewardTransaction;
import com.knowledge.work.service.RewardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/rewards")
public class RewardController {
    
    @Autowired
    private RewardService rewardService;
    
    @GetMapping
    public List<RewardTransaction> getAllRewards() {
        return rewardService.getAllRewardTransactions();
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<RewardTransaction> getRewardById(@PathVariable Long id) {
        Optional<RewardTransaction> reward = rewardService.getRewardTransactionById(id);
        return reward.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public RewardTransaction createReward(@RequestBody RewardTransaction reward) {
        return rewardService.saveRewardTransaction(reward);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<RewardTransaction> updateReward(@PathVariable Long id, @RequestBody RewardTransaction rewardDetails) {
        Optional<RewardTransaction> optionalReward = rewardService.getRewardTransactionById(id);
        if (optionalReward.isPresent()) {
            RewardTransaction reward = optionalReward.get();
            reward.setUser(rewardDetails.getUser());
            reward.setUserTask(rewardDetails.getUserTask());
            reward.setType(rewardDetails.getType());
            reward.setAmount(rewardDetails.getAmount());
            reward.setDescription(rewardDetails.getDescription());
            RewardTransaction updatedReward = rewardService.saveRewardTransaction(reward);
            return ResponseEntity.ok(updatedReward);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReward(@PathVariable Long id) {
        rewardService.deleteRewardTransaction(id);
        return ResponseEntity.noContent().build();
    }
}
