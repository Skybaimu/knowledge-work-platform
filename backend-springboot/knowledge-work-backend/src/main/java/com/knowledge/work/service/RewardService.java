package com.knowledge.work.service;

import com.knowledge.work.entity.RewardTransaction;
import com.knowledge.work.repository.RewardTransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RewardService {
    
    @Autowired
    private RewardTransactionRepository rewardTransactionRepository;
    
    public List<RewardTransaction> getAllRewardTransactions() {
        return rewardTransactionRepository.findAll();
    }
    
    public Optional<RewardTransaction> getRewardTransactionById(Long id) {
        return rewardTransactionRepository.findById(id);
    }
    
    public RewardTransaction saveRewardTransaction(RewardTransaction rewardTransaction) {
        return rewardTransactionRepository.save(rewardTransaction);
    }
    
    public void deleteRewardTransaction(Long id) {
        rewardTransactionRepository.deleteById(id);
    }
    
    public List<RewardTransaction> getRewardTransactionsByUserId(Long userId) {
        return rewardTransactionRepository.findByUserId(userId);
    }
}
