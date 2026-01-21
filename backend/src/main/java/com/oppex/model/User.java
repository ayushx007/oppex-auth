package com.oppex.model;

import io.quarkus.hibernate.orm.panache.PanacheEntity;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "users")
public class User extends PanacheEntity {
    // PanacheEntity handles the ID automatically
    
    public String email;
    public String password; 
    public boolean isValidated;
    
    // Helper to find a user by email
    public static User findByEmail(String email) {
        return find("email", email).firstResult();
    }
}