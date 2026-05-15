# JWT Authentication Architecture

## System Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                        CLIENT APPLICATION                            │
│                   (React Web / React Native / Admin)                 │
└────────────────┬────────────────────────────────────────────────────┘
                 │
                 │ HTTP Request with Bearer Token
                 │ Authorization: Bearer <jwt_token>
                 ▼
┌─────────────────────────────────────────────────────────────────────┐
│                    SPRING BOOT REST API                              │
│                     (katek-website 0.0.1)                           │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │               JwtAuthenticationFilter                         │  │
│  │  1. Extract Bearer Token from Authorization header          │  │
│  │  2. Validate token signature and expiration                 │  │
│  │  3. Load user and authorities from UserDetailsService       │  │
│  │  4. Set Spring Security context                             │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              │                                       │
│                              ▼                                       │
│  ┌──────────────────────────────────────────────────────────────┐  │
│  │            SecurityConfig + @PreAuthorize                    │  │
│  │  1. Check if user is authenticated                           │  │
│  │  2. Check if user has required role (ROLE_ADMIN)            │  │
│  │  3. Allow/Deny request based on authorization               │  │
│  └──────────────────────────────────────────────────────────────┘  │
│                              │                                       │
│                    ┌─────────┴──────────┐                            │
│                    │                    │                            │
│                    ▼                    ▼                            │
│      ┌──────────────────────┐  ┌──────────────────────┐             │
│      │  Public Endpoints    │  │  Protected Endpoints │             │
│      │  (No Auth Required)  │  │ (ROLE_ADMIN only)    │             │
│      │                      │  │                      │             │
│      │ GET /api/services    │  │ POST /api/services   │             │
│      │ GET /api/projects    │  │ PUT /api/services    │             │
│      │ GET /api/team        │  │ DELETE /api/services │             │
│      │ GET /api/testimonials│  │ ... (14 total)       │             │
│      │ POST /api/contact    │  │                      │             │
│      │ POST /api/auth/*     │  │                      │             │
│      └──────────────────────┘  └──────────────────────┘             │
│                    │                    │                            │
│                    └─────────┬──────────┘                            │
│                              │                                       │
│                              ▼                                       │
│      ┌──────────────────────────────────────────┐                  │
│      │      Service/Repository Layer            │                  │
│      │  • ServiceController + ServiceRepository │                  │
│      │  • ProjectController + ProjectRepository │                  │
│      │  • TeamController + TeamMemberRepository │                  │
│      │  • TestimonialController + Repository    │                  │
│      │  • ContactController + ContactRepository │                  │
│      │  • AuthController + UserRepository       │                  │
│      └──────────────────────────────────────────┘                  │
│                              │                                       │
└──────────────────────┬───────┴────────────────────────────────────────┘
                       │
                       ▼
        ┌──────────────────────────────────┐
        │      PostgreSQL Database         │
        │      (katek_db)                  │
        ├──────────────────────────────────┤
        │ • users (username, email, pass)  │
        │ • services                        │
        │ • projects                        │
        │ • team_members                    │
        │ • testimonials                    │
        │ • contact_messages                │
        └──────────────────────────────────┘
```

## Authentication Flow Sequence

```
┌──────────┐          ┌─────────┐          ┌──────────┐          ┌──────────┐
│ CLIENT   │          │  API    │          │ JWT TOKEN│          │DATABASE  │
│          │          │ ENDPOINT│          │ PROVIDER │          │          │
└──────────┘          └─────────┘          └──────────┘          └──────────┘
     │                     │                     │                     │
     │                     │                     │                     │
     │ 1. POST /auth/login │                     │                     │
     │────────────────────>│                     │                     │
     │   (username/pass)   │                     │                     │
     │                     │                     │                     │
     │                     │────────────────────────────────────────────>│
     │                     │  2. findByUsername()                       │
     │                     │<────────────────────────────────────────────│
     │                     │  3. User found, password matches           │
     │                     │                     │                     │
     │                     │──────────────────-->│                     │
     │                     │ 4. generateToken()  │                     │
     │                     │<──────────────────│                     │
     │                     │  5. JWT Token       │                     │
     │ 6. LoginResponse    │                     │                     │
     │<────────────────────│ {token, user, email}                       │
     │ {token: "xyz..."    │                     │                     │
     │  username: "admin"}                       │                     │
     │                     │                     │                     │
     │                     │                     │                     │
     │ 7. POST /api/services (with token)        │                     │
     │────────────────────>│                     │                     │
     │   Header:           │                     │                     │
     │   Authorization:    │                     │                     │
     │   Bearer eyJ...     │ 8. JwtAuthFilter    │                     │
     │                     │    - Extract token  │                     │
     │                     │    - validateToken()                      │
     │                     │──────────────────-->│                     │
     │                     │<──────────────────│                     │
     │                     │    9. Valid        │                     │
     │                     │                     │                     │
     │                     │ 10. @PreAuthorize   │                     │
     │                     │     hasRole(ADMIN)  │                     │
     │                     │     ✓ ALLOWED       │                     │
     │                     │                     │                     │
     │                     │ 11. Process request─────────────────────>│
     │                     │ 12. Create service <──────────────────────│
     │                     │                     │                     │
     │ 13. 200 OK          │                     │                     │
     │<────────────────────│                     │                     │
     │ {id, title, ...}    │                     │                     │
     │                     │                     │                     │
```

## Role-Based Access Control (RBAC)

```
┌────────────────────────────────────────────────────────────┐
│            ROLE-BASED ACCESS CONTROL MATRIX                │
├────────────────────────────────────────────────────────────┤
│                                                              │
│  ROLE_USER (Default, Created on Registration)             │
│  ├─ ✓ Read access to all public endpoints                 │
│  ├─ ✓ Submit contact form                                 │
│  └─ ✗ Cannot create/update/delete content                 │
│                                                              │
│  ROLE_ADMIN (Manual database assignment)                  │
│  ├─ ✓ All ROLE_USER permissions                           │
│  ├─ ✓ Create new services                                 │
│  ├─ ✓ Update existing services                            │
│  ├─ ✓ Delete services                                     │
│  ├─ ✓ Create/Update/Delete projects                       │
│  ├─ ✓ Create/Update/Delete team members                   │
│  ├─ ✓ Create/Update/Delete testimonials                   │
│  ├─ ✓ View all contact submissions                        │
│  └─ ✓ Delete contact submissions                          │
│                                                              │
└────────────────────────────────────────────────────────────┘

Example SQL to Grant Admin Role:
UPDATE users_roles SET role_enum = 'ROLE_ADMIN' 
WHERE user_id = 1;
```

## Token Lifecycle

```
┌─────────────────────────────────────────────────────────────────┐
│                      JWT TOKEN LIFECYCLE                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│ 1. GENERATION (POST /api/auth/login)                           │
│    └─> User provides valid credentials                          │
│    └─> Server generates JWT with:                              │
│        • Subject: username                                      │
│        • IssuedAt: current timestamp                            │
│        • Expiration: now + 24 hours                             │
│        • Signature: HMAC-SHA256(payload, secret)                │
│                                                                  │
│ 2. TRANSMISSION (Client → Server)                               │
│    └─> Client stores token (localStorage/secure cookie)        │
│    └─> Client includes in every request:                       │
│        Authorization: Bearer <token>                            │
│                                                                  │
│ 3. VALIDATION (Every Protected Request)                        │
│    └─> JwtAuthenticationFilter intercepts request              │
│    └─> Extracts token from Authorization header                │
│    └─> Validates signature: HMAC-SHA256 check                  │
│    └─> Validates expiration: compares current time             │
│    └─> Loads user from database via UserDetailsService        │
│    └─> Sets Spring Security context                            │
│                                                                  │
│ 4. AUTHORIZATION (After Validation)                            │
│    └─> @PreAuthorize checks user roles                         │
│    └─> If role matches: Allow request ✓                       │
│    └─> If role missing: Deny with 403 ✗                       │
│                                                                  │
│ 5. EXPIRATION (After 24 Hours)                                 │
│    └─> Token becomes invalid                                   │
│    └─> Client receives 401 Unauthorized                        │
│    └─> User must login again                                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘

TOKEN STRUCTURE (JWT = Header.Payload.Signature)

Header:
{
  "alg": "HS256",
  "typ": "JWT"
}

Payload:
{
  "sub": "admin",          // username
  "iat": 1707500640,       // issued at timestamp
  "exp": 1707587040        // expiration timestamp (24h later)
}

Signature:
HMAC-SHA256(
  base64UrlEncode(header) + "." + base64UrlEncode(payload),
  "your-secret-key-min-32-chars"
)
```

## Class Hierarchy

```
┌─────────────────────────────────────────────────────────────────┐
│                    CLASS DEPENDENCIES                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  User (Entity)                                                 │
│  ├── id: Long                                                   │
│  ├── username: String (unique)                                  │
│  ├── email: String (unique)                                     │
│  ├── password: String (BCrypt hashed)                           │
│  ├── roles: Set<Role> (ROLE_ADMIN, ROLE_USER)                 │
│  ├── createdAt: LocalDateTime                                   │
│  └── updatedAt: LocalDateTime                                   │
│                                                                  │
│  UserRepository extends JpaRepository<User, Long>               │
│  ├── findByUsername(String): Optional<User>                    │
│  ├── findByEmail(String): Optional<User>                       │
│  ├── existsByUsername(String): boolean                          │
│  └── existsByEmail(String): boolean                             │
│                                                                  │
│  JwtTokenProvider (@Component)                                 │
│  ├── generateToken(String username): String                    │
│  ├── validateToken(String token): boolean                      │
│  ├── extractUsername(String token): String                     │
│  ├── extractClaim(String, Function): <T> T                     │
│  ├── extractAllClaims(String): Claims                          │
│  └── isTokenExpired(String): boolean                           │
│                                                                  │
│  CustomUserDetailsService implements UserDetailsService        │
│  └── loadUserByUsername(String): UserDetails                   │
│                                                                  │
│  JwtAuthenticationFilter extends OncePerRequestFilter         │
│  └── doFilterInternal(...): void                               │
│      ├── extractTokenFromRequest(): String                     │
│      ├── validateToken(): boolean                              │
│      ├── loadUserByUsername(): UserDetails                     │
│      └── setAuthentication(): void                             │
│                                                                  │
│  AuthController (@RestController)                              │
│  ├── register(RegisterRequest): ResponseEntity<?>              │
│  └── login(LoginRequest): ResponseEntity<LoginResponse>        │
│                                                                  │
│  SecurityConfig (@Configuration)                               │
│  ├── passwordEncoder(): PasswordEncoder                         │
│  └── securityFilterChain(HttpSecurity): SecurityFilterChain   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## Request Flow for Protected Endpoint

```
CLIENT REQUEST
    │
    ├─ URI: POST /api/services
    ├─ Headers:
    │  ├─ Content-Type: application/json
    │  └─ Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...
    └─ Body: {"title": "New Service", ...}
                │
                ▼
    DispatcherServlet
                │
                ▼
    SecurityFilterChain
                │
        ┌───────┴──────────┐
        │                  │
        ▼                  ▼
    JwtAuthenticationFilter
                │
        ┌───────┴──────────────────────────┐
        │                                  │
        ├─ Extract token                   │
        ├─ Validate signature              │
        ├─ Check expiration                │
        ├─ Load UserDetailsService         │
        └─ Set SecurityContext             │
                │                          │
        ┌───────▼──────────┐               │
        │ Token Valid?     │               │
        └───┬──────────┬───┘               │
            │ YES      │ NO                │
            │          └─────────┐         │
            │                    ▼         │
            │              Return 401      │
            │              Unauthorized    │
            │                              │
            ▼                              │
    ServiceController.create()             │
            │                              │
        ┌───┴──────────┐                   │
        │              │                   │
        ▼ @PreAuthorize│ Check Role        │
    hasRole(ADMIN)     │                   │
        │              │                   │
    ┌───┴──┬───────────┘                   │
    │      │                               │
    │ YES  │ NO                            │
    │      └──────────┐                    │
    │               ▼                      │
    │            Return 403                │
    │            Forbidden                 │
    │                                      │
    ▼                                      │
Process Request                            │
    │                                      │
    ├─ Validate @Valid @RequestBody        │
    ├─ Save to database                    │
    ├─ Return 200 OK                       │
    │                                      │
    └─> CLIENT RESPONSE                    │
                                           │
                                           │
                                           └──> CLIENT RESPONSE
                                               Error 401/403
```

## Summary

The JWT authentication system provides a secure, scalable, and maintainable approach to API security:

- **Stateless**: No server-side session management required
- **Scalable**: Works across multiple instances/load balancers
- **Flexible**: Supports multiple roles and fine-grained permissions
- **Secure**: Industry-standard cryptography (HMAC-SHA256)
- **User-Friendly**: Simple token-based flow

The implementation follows Spring Security best practices and is production-ready.
