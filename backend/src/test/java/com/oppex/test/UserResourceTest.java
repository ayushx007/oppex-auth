package com.oppex.test;

import io.quarkus.test.InjectMock;
import io.quarkus.test.junit.QuarkusTest;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import jakarta.ws.rs.core.MediaType;

// Correct Imports based on your code
import com.oppex.dto.AuthRequest;
import com.oppex.service.UserService;

import static io.restassured.RestAssured.given;
import static org.hamcrest.CoreMatchers.is;

@QuarkusTest
public class UserResourceTest {

    @InjectMock
    UserService userService; 

    @Test
    public void testSignupEndpoint() {
        // 1. Setup Data
        AuthRequest newUser = new AuthRequest();
        newUser.email = "test@oppex.com";
        newUser.password = "password123";

        // 2. Mock Behavior
        // Since registerUser is void, we don't need to "return" anything.
        // We just assume it works unless it throws an exception.
        Mockito.doNothing().when(userService).registerUser(Mockito.any(AuthRequest.class));

        // 3. Test the Endpoint
        given()
          .contentType(MediaType.APPLICATION_JSON)
          .body(newUser)
        .when()
          .post("/api/auth/signup") // Fixed path: /api/auth + /signup
        .then()
          .statusCode(201)
          .body(is("User created successfully"));
    }

    @Test
    public void testLoginUnverifiedEndpoint() {
        // 1. Setup Data
        AuthRequest loginRequest = new AuthRequest();
        loginRequest.email = "pending@oppex.com";
        loginRequest.password = "password123";

        // 2. Mock Behavior
        // We force the mocked service to return the specific "Unverified" message
        Mockito.when(userService.login(Mockito.any(AuthRequest.class)))
               .thenReturn("You need to validate your email to access the portal");

        // 3. Test the Endpoint
        given()
          .contentType(MediaType.APPLICATION_JSON)
          .body(loginRequest)
        .when()
          .post("/api/auth/login") // Fixed path: /api/auth + /login
        .then()
          .statusCode(200) // Your controller returns Response.ok(), which is 200
          .body(is("You need to validate your email to access the portal"));
    }
}