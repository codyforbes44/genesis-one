# Admin User Setup Guide

## Creating Your First Admin User

After deploying your Genesis One application, you'll need to create an admin user to access the admin panel and manage the platform.

### Step 1: Sign Up as a Regular User

1. Navigate to `/auth` on your deployed application
2. Sign up with your email and password
3. **Important:** Use the email address you want to be the admin account

### Step 2: Promote User to Admin

Once you've created your account, you need to promote it to admin role:

#### Option A: Using Lovable Cloud Backend

1. Click the button below to open your backend:
   - Go to the SQL Editor
   - Run the following SQL command:

```sql
SELECT promote_user_to_admin('your-email@example.com');
```

Replace `your-email@example.com` with the email you used to sign up.

#### Option B: Manual Role Assignment

If you prefer to assign the role manually:

```sql
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin'::app_role
FROM auth.users
WHERE email = 'your-email@example.com';
```

### Step 3: Verify Admin Access

1. Log out and log back in
2. Navigate to `/admin` 
3. You should now have access to the admin panel

### Step 4: Additional Admin Users

To promote additional users to admin:

```sql
SELECT promote_user_to_admin('another-admin@example.com');
```

## Available Roles

The system supports the following roles:

- **initiate** - Default role for new users (assigned automatically)
- **member** - Full member access
- **moderator** - Moderation capabilities
- **admin** - Full administrative access

## Security Notes

- Admin roles are stored in the `user_roles` table with proper RLS policies
- The `promote_user_to_admin` function uses `SECURITY DEFINER` to allow elevation
- All admin checks use server-side validation via the `has_role()` function
- Never store role information in localStorage or client-side storage
- The first admin should be created immediately after deployment

## Troubleshooting

If you can't access the admin panel after promotion:

1. Verify the role was added:
```sql
SELECT r.role, u.email 
FROM public.user_roles r
JOIN auth.users u ON u.id = r.user_id
WHERE u.email = 'your-email@example.com';
```

2. Clear your browser cache and log out/in again
3. Check the browser console for any authentication errors
