package com.knowledge.work.service;

import com.knowledge.work.entity.Wallet;
import com.knowledge.work.repository.WalletRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class WalletService {
    
    @Autowired
    private WalletRepository walletRepository;
    
    public Optional<Wallet> getWalletById(Long id) {
        return walletRepository.findById(id);
    }
    
    public Optional<Wallet> getWalletByUserId(Long userId) {
        return walletRepository.findByUserId(userId);
    }
    
    public Wallet saveWallet(Wallet wallet) {
        return walletRepository.save(wallet);
    }
}
