package com.oppex;

import com.oppex.dto.AuthRequest;
import com.oppex.service.UserService;
import jakarta.inject.Inject;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/api/auth")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
public class UserResource {

    @Inject
    UserService userService;

    @POST
    @Path("/signup")
    public Response signup(AuthRequest request) {
        try {
            userService.registerUser(request);
            return Response.status(201).entity("User created successfully").build();
        } catch (IllegalArgumentException e) {
            // Handle the "Email already exists" error
            return Response.status(409).entity(e.getMessage()).build();
        }
    }

    @POST
    @Path("/login")
    public Response login(AuthRequest request) {
        try {
            String message = userService.login(request);
            return Response.ok(message).build();
        } catch (SecurityException e) {
            return Response.status(401).entity(e.getMessage()).build();
        }
    }

    @jakarta.ws.rs.PUT
    @Path("/validate")
    public Response validate(AuthRequest request) {
        // We reuse AuthRequest just to grab the email
        try {
            userService.validateUser(request.email);
            return Response.ok("Email validated successfully").build();
        } catch (IllegalArgumentException e) {
            return Response.status(404).entity(e.getMessage()).build();
        }
    }
}