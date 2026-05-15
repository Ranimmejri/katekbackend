-- V7__Create_initial_admin_user.sql
-- Create initial admin user for testing (optional - remove in production)
-- Username: admin, Password: admin (hashed with bcrypt)

-- Note: The password hash below is BCrypt of 'admin'
-- IMPORTANT: Change this password immediately after first login!

-- Insert admin user if not exists
INSERT INTO users (username, email, password, created_at, updated_at)
VALUES (
    'admin',
    'admin@katek.local',
    '$2a$10$slYQmyNdGzin7olVN3p5be4DqH.SEZbaqP8m3z6mKm8r7g7gNDKFm',
    CURRENT_TIMESTAMP,
    CURRENT_TIMESTAMP
)
ON CONFLICT (username) DO NOTHING;

-- Add ROLE_ADMIN to the admin user
INSERT INTO user_roles (user_id, roles)
SELECT id, 'ROLE_ADMIN' FROM users WHERE username = 'admin'
ON CONFLICT DO NOTHING;

-- Add ROLE_USER to the admin user as well (for testing)
INSERT INTO user_roles (user_id, roles)
SELECT id, 'ROLE_USER' FROM users WHERE username = 'admin'
ON CONFLICT DO NOTHING;
