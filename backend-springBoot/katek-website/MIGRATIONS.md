# Flyway Database Migrations - KaTEK Website

## Overview
The application uses **Flyway** for database schema versioning and management. All database changes are version-controlled and automatically applied on application startup.

## Configuration
- **Tool**: Flyway 11.7.2
- **Database**: PostgreSQL 17.7
- **Location**: `src/main/resources/db/migration/`
- **Naming Convention**: `V{version}__{description}.sql`

### Application Properties
```properties
# Flyway Configuration
spring.flyway.enabled=true
spring.flyway.locations=classpath:db/migration
spring.flyway.baseline-on-migrate=true
spring.flyway.clean-disabled=false
spring.flyway.out-of-order=true
spring.flyway.validate-on-migrate=false

# Hibernate Configuration
spring.jpa.hibernate.ddl-auto=validate
```

## Migrations

### V1 - Create Users Table
**File**: `V1__Create_users_table.sql`

Creates the core authentication infrastructure:
- **users** table: User credentials and metadata
  - Columns: id (PK), username (UNIQUE), email (UNIQUE), password, created_at, updated_at
  - Indexes: idx_users_username, idx_users_email
  
- **user_roles** table: Many-to-many relationship for user roles
  - Columns: user_id (FK), roles
  - Primary Key: (user_id, roles)
  - Index: idx_user_roles_user_id
  - Roles: ROLE_ADMIN, ROLE_USER

### V2 - Create Services Table
**File**: `V2__Create_services_table.sql`

Stores information about IoT services offered by KaTEK:
- Columns: id (PK), title, description, icon, features, created_at, updated_at
- Index: idx_services_created_at
- Supports storing service details and capabilities

### V3 - Create Projects Table
**File**: `V3__Create_projects_table.sql`

Maintains portfolio of completed projects:
- Columns: id (PK), title, description, image_url, tags, featured (BOOLEAN), created_at, updated_at
- Indexes: idx_projects_featured, idx_projects_created_at
- Supports featuring projects on homepage

### V4 - Create Team Members Table
**File**: `V4__Create_team_members_table.sql`

Stores team member information:
- Columns: id (PK), name, role, bio, image_url, social_links, created_at
- Indexes: idx_team_members_name, idx_team_members_created_at
- Supports team display and profiles

### V5 - Create Testimonials Table
**File**: `V5__Create_testimonials_table.sql`

Stores client testimonials and reviews:
- Columns: id (PK), author_name, author_title, content, rating (1-5), created_at
- Indexes: idx_testimonials_rating, idx_testimonials_created_at
- Supports testimonial display and filtering by rating

### V6 - Create Contact Messages Table
**File**: `V6__Create_contact_messages_table.sql`

Stores form submissions from contact page:
- Columns: id (PK), name, email, subject, message, status (default='new'), created_at
- Indexes: idx_contact_messages_status, idx_contact_messages_email, idx_contact_messages_created_at
- Supports message tracking and status management

### V7 - Create Initial Admin User
**File**: `V7__Create_initial_admin_user.sql`

Seeds database with initial admin user for testing and deployment:
- **Username**: admin
- **Email**: admin@katek.local
- **Password**: hashed with BCrypt (hash: `$2a$10$slYQmyNdGzin7olVN3p5be4DqH.SEZbaqP8m3z6mKm8r7g7gNDKFm`)
- **Roles**: ROLE_ADMIN, ROLE_USER
- **NOTE**: Change password immediately after first login!

## Deployment

### First Time Setup
1. Ensure PostgreSQL database exists (e.g., `katek_db`)
2. Update database connection in `application.properties`
3. Run application - Flyway will automatically apply all pending migrations

### Production Deployment
```bash
# Build JAR with migrations
mvn clean package -DskipTests

# Run application (migrations apply automatically)
java -jar target/katek-website-0.0.1-SNAPSHOT.jar
```

### Adding New Migrations
1. Create new file: `src/main/resources/db/migration/V{nextVersion}__{Description}.sql`
2. Write SQL script with idempotent operations
3. Test locally: `mvn clean test`
4. Migrations apply automatically on next deployment

## Troubleshooting

### Checksum Mismatch
If you see: "Migration checksum mismatch for migration version X"

This means a migration file was modified after being applied. Solutions:
1. **Local Dev**: Run `mvn flyway:repair` to update checksums
2. **Production**: Roll back change or create new migration to undo changes

### Migration Failures
1. Check Flyway logs in application startup output
2. Verify SQL syntax and PostgreSQL compatibility
3. Ensure foreign key references exist before constraints
4. Check for existing data conflicts (e.g., duplicate unique values)

### Reset Database (Development Only)
⚠️ **WARNING: Destructive operation!**
```sql
-- Drop all tables
DROP TABLE IF EXISTS flyway_schema_history CASCADE;
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
```

Then rebuild:
```bash
mvn clean test  # Reapplies all migrations
```

## Best Practices

1. **Always use `IF NOT EXISTS`** to make migrations idempotent
2. **Name migrations clearly** - use descriptive names for each change
3. **One concern per migration** - keep migrations focused and small
4. **Test on replica** - test migrations on production-like database
5. **Document complex migrations** - add comments for non-obvious SQL
6. **Use transactions** - Flyway wraps migrations in transactions by default
7. **Never modify applied migrations** - create new migrations to fix issues

## Performance Indexes

All tables include strategic indexes for common queries:
- Users: username and email lookups
- Projects: featured status filtering
- Team: name searching
- Messages: status filtering and email lookups
- Testimonials: rating-based filtering

## Security Notes

- Password field supports up to 500 characters (BCrypt hash compatibility)
- Foreign keys enforce referential integrity
- Timestamps (created_at, updated_at) track data lifecycle
- Admin user credentials must be changed immediately after deployment

## Version History

| Version | Date | Description |
|---------|------|-------------|
| 1 | 2026-02-10 | Users and roles tables |
| 2 | 2026-02-10 | Services table |
| 3 | 2026-02-10 | Projects table |
| 4 | 2026-02-10 | Team members table |
| 5 | 2026-02-10 | Testimonials table |
| 6 | 2026-02-10 | Contact messages table |
| 7 | 2026-02-10 | Initial admin user |

## Related Documentation
- [JWT_IMPLEMENTATION.md](JWT_IMPLEMENTATION.md) - Authentication implementation
- [README_DOCUMENTATION.md](README_DOCUMENTATION.md) - Project overview
- [Application Configuration](src/main/resources/application.properties)
