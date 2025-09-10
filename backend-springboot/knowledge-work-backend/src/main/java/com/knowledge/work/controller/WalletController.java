package com.knowledge.work.controller;

import com.knowledge.work.entity.Wallet;
import com.knowledge.work.service.WalletService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/wallets")
public class WalletController {
    
    @Autowired
    private WalletService walletService;
    
    @GetMapping("/{id}")
    public ResponseEntity<Wallet> getWalletById(@PathVariable Long id) {
        Optional<Wallet> wallet = walletService.getWalletById(id);
        return wallet.map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }
    
    @PostMapping
    public Wallet createWallet(@RequestBody Wallet wallet) {
        return walletService.saveWallet(wallet);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Wallet> updateWallet(@PathVariable Long id, @RequestBody Wallet walletDetails) {
        Optional<Wallet> optionalWallet = walletService.getWalletById(id);
        if (optionalWallet.isPresent()) {
            Wallet wallet = optionalWallet.get();
            wallet.setUser(walletDetails.getUser());
            wallet.setBalance(walletDetails.getBalance());
            wallet.setTotalEarnings(walletDetails.getTotalEarnings());
            Wallet updatedWallet = walletService.saveWallet(wallet);
            return ResponseEntity.ok(updatedWallet);
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
