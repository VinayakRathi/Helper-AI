package com.worknear.service;

import com.worknear.entity.User;
import com.worknear.entity.Wallet;
import com.worknear.entity.WalletTransaction;
import com.worknear.enums.TransactionType;
import com.worknear.exception.ResourceNotFoundException;
import com.worknear.repository.UserRepository;
import com.worknear.repository.WalletRepository;
import com.worknear.repository.WalletTransactionRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class WalletService {

    private final WalletRepository walletRepository;
    private final WalletTransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public Wallet getOrCreateWallet(Long userId) {
        return walletRepository.findByUserId(userId).orElseGet(() -> {
            User user = userRepository.findById(userId)
                    .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
            Wallet newWallet = Wallet.builder()
                    .user(user)
                    .balance(BigDecimal.ZERO)
                    .build();
            return walletRepository.save(newWallet);
        });
    }

    @Transactional
    public Wallet addFunds(Long userId, BigDecimal amount, String description) {
        Wallet wallet = getOrCreateWallet(userId);
        wallet.setBalance(wallet.getBalance().add(amount));
        walletRepository.save(wallet);

        WalletTransaction tx = WalletTransaction.builder()
                .wallet(wallet)
                .type(TransactionType.CREDIT)
                .amount(amount)
                .description(description != null ? description : "Wallet Top-up")
                .balanceAfter(wallet.getBalance())
                .build();
        transactionRepository.save(tx);

        return wallet;
    }

    public List<WalletTransaction> getTransactions(Long userId) {
        Wallet wallet = getOrCreateWallet(userId);
        return transactionRepository.findByWalletIdOrderByCreatedAtDesc(wallet.getId());
    }
}
