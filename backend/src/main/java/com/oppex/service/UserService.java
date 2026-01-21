package com.oppex.service;

import com.oppex.dto.AuthRequest;
import com.oppex.model.User;
import io.quarkus.elytron.security.common.BcryptUtil;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;

@ApplicationScoped
public class UserService {

    @Transactional
    public void registerUser(AuthRequest request) {
        // Business Logic: Check if user exists
        if (User.findByEmail(request.email) != null) {
            throw new IllegalArgumentException("Email already exists");
        }

        // Business Logic: Create and Hash Password
        User user = new User();
        user.email = request.email;
        user.password = BcryptUtil.bcryptHash(request.password);
        user.isValidated = false;

        user.persist();
    }

    public String login(AuthRequest request) {
        // 1. Find the user
        User user = User.findByEmail(request.email);

        // 2. Check if user exists AND if password matches
        // BcryptUtil.matches(plainText, hashed) does the magic
        if (user == null || !BcryptUtil.matches(request.password, user.password)) {
            throw new SecurityException("Invalid credentials");
        }

        // 3. Check validation status and return the specific message
        if (!user.isValidated) {
            return "You need to validate your email to access the portal";
        } else {
            return "Your email is validated. You can access the portal";
        }
    }

    @Transactional
    public void validateUser(String email) {
        // 1. Find the user
        User user = User.findByEmail(email);

        // 2. Flip the switch
        if (user != null) {
            user.isValidated = true;
            // No need to call .persist() or .save()
            // Since we are inside @Transactional, Hibernate auto-saves changes to the
            // object!
        } else {
            throw new IllegalArgumentException("User not found");
        }
    }
}