const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const session = require('express-session');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Production optimizations
if (process.env.NODE_ENV === 'production') {
    app.set('trust proxy', 1);
}

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('.'));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'happy-tails-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: { 
        secure: process.env.NODE_ENV === 'production', 
        maxAge: 24 * 60 * 60 * 1000,
        httpOnly: true
    }
}));

// Initialize SQLite database
const db = new sqlite3.Database('./users.db', (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
    } else {
        console.log('Connected to SQLite database');
        
        // Create users table
        db.run(`CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            username TEXT UNIQUE NOT NULL,
            email TEXT UNIQUE NOT NULL,
            password TEXT NOT NULL,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            phone TEXT,
            address TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Error creating users table:', err.message);
            } else {
                console.log('Users table ready');
                
                // Now check and add role column
                db.all("PRAGMA table_info(users)", (err, columns) => {
                    if (err) {
                        console.error('Error checking table structure:', err.message);
                        return;
                    }
                    
                    const hasRoleColumn = columns.some(col => col.name === 'role');
                    
                    if (!hasRoleColumn) {
                        console.log('Adding role column to existing users table...');
                        db.run('ALTER TABLE users ADD COLUMN role TEXT DEFAULT "user"', (err) => {
                            if (err) {
                                console.error('Error adding role column:', err.message);
                            } else {
                                console.log('Role column added successfully');
                                // Update existing users to have 'user' role
                                db.run('UPDATE users SET role = "user" WHERE role IS NULL', (err) => {
                                    if (err) {
                                        console.error('Error updating existing users:', err.message);
                                    } else {
                                        console.log('Updated existing users with default role');
                                        createAdminUser();
                                    }
                                });
                            }
                        });
                    } else {
                        console.log('Role column already exists');
                        createAdminUser();
                    }
                });
            }
        });
        
        // Create additional tables for real data tracking
        db.run(`CREATE TABLE IF NOT EXISTS purchases (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER,
            pet_type TEXT NOT NULL,
            pet_name TEXT NOT NULL,
            price DECIMAL(10,2),
            quantity INTEGER DEFAULT 1,
            purchase_date DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users (id)
        )`, (err) => {
            if (err) {
                console.error('Error creating purchases table:', err.message);
            } else {
                console.log('Purchases table ready');
                // Check if quantity column exists, add if not
                db.all("PRAGMA table_info(purchases)", (err, columns) => {
                    if (err) {
                        console.error('Error checking purchases table structure:', err.message);
                        return;
                    }
                    
                    const hasQuantityColumn = columns.some(col => col.name === 'quantity');
                    
                    if (!hasQuantityColumn) {
                        console.log('Adding quantity column to purchases table...');
                        db.run('ALTER TABLE purchases ADD COLUMN quantity INTEGER DEFAULT 1', (err) => {
                            if (err) {
                                console.error('Error adding quantity column:', err.message);
                            } else {
                                console.log('Quantity column added successfully');
                            }
                        });
                    }
                });
                
                // Clear any existing fake data
                db.run('DELETE FROM purchases', (err) => {
                    if (err) {
                        console.error('Error clearing purchases:', err.message);
                    } else {
                        console.log('Purchases table cleared of any existing data');
                    }
                });
            }
        });
        
        db.run(`CREATE TABLE IF NOT EXISTS donations (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            donor_name TEXT NOT NULL,
            donor_email TEXT NOT NULL,
            amount DECIMAL(10,2) NOT NULL,
            donation_type TEXT,
            message TEXT,
            donation_date DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Error creating donations table:', err.message);
            } else {
                console.log('Donations table ready');
                // Clear any existing fake data
                db.run('DELETE FROM donations', (err) => {
                    if (err) {
                        console.error('Error clearing donations:', err.message);
                    } else {
                        console.log('Donations table cleared of any existing data');
                    }
                });
            }
        });
        
        db.run(`CREATE TABLE IF NOT EXISTS volunteers (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            first_name TEXT NOT NULL,
            last_name TEXT NOT NULL,
            email TEXT NOT NULL,
            phone TEXT,
            address TEXT,
            age_range TEXT,
            availability TEXT,
            interests TEXT,
            experience TEXT,
            status TEXT DEFAULT 'pending',
            joined_date DATETIME DEFAULT CURRENT_TIMESTAMP
        )`, (err) => {
            if (err) {
                console.error('Error creating volunteers table:', err.message);
            } else {
                console.log('Volunteers table ready');
                // Clear any existing fake data
                db.run('DELETE FROM volunteers', (err) => {
                    if (err) {
                        console.error('Error clearing volunteers:', err.message);
                    } else {
                        console.log('Volunteers table cleared of any existing data');
                    }
                });
            }
        });
        
        // Tables are ready - no sample data will be added
        // All statistics will start at zero and reflect only real user interactions
        
        async function createAdminUser() {
            try {
                // Create default admin user if it doesn't exist
                db.get('SELECT * FROM users WHERE username = ?', ['admin'], async (err, row) => {
                    if (err) {
                        console.error('Error checking for admin user:', err.message);
                        return;
                    }
                    
                    if (!row) {
                        try {
                            const hashedPassword = await bcrypt.hash('admin123', 10);
                            db.run(
                                'INSERT INTO users (username, email, password, first_name, last_name, role) VALUES (?, ?, ?, ?, ?, ?)',
                                ['admin', 'admin@happytails.org', hashedPassword, 'Admin', 'User', 'admin'],
                                function(err) {
                                    if (err) {
                                        console.error('Error creating admin user:', err.message);
                                    } else {
                                        console.log('Default admin user created (username: admin, password: admin123)');
                                    }
                                }
                            );
                        } catch (error) {
                            console.error('Error hashing admin password:', error.message);
                        }
                    } else {
                        console.log('Admin user already exists');
                        // Update existing admin user to have admin role if needed
                        if (!row.role || row.role !== 'admin') {
                            db.run('UPDATE users SET role = "admin" WHERE username = "admin"', (err) => {
                                if (err) {
                                    console.error('Error updating admin role:', err.message);
                                } else {
                                    console.log('Admin user role updated');
                                }
                            });
                        }
                    }
                });
            } catch (error) {
                console.error('Error in createAdminUser:', error.message);
            }
        }
    }
});

// Routes

// Serve static files
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'login.html'));
});

app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'register.html'));
});

app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'dashboard.html'));
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'admin.html'));
});

app.get('/cart.html', (req, res) => {
    res.sendFile(path.join(__dirname, 'cart.html'));
});

app.get('/payment', (req, res) => {
    if (!req.session.userId) {
        return res.redirect('/login');
    }
    res.sendFile(path.join(__dirname, 'payment.html'));
});

app.get('/terms', (req, res) => {
    res.sendFile(path.join(__dirname, 'terms.html'));
});

app.get('/privacy', (req, res) => {
    res.sendFile(path.join(__dirname, 'privacy.html'));
});

// API Routes

// Register new user
app.post('/api/register', async (req, res) => {
    const { username, email, password, firstName, lastName, phone, address } = req.body;
    
    try {
        // Validate input
        if (!username || !email || !password || !firstName || !lastName) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please fill in all required fields' 
            });
        }
        
        // Check if user already exists
        db.get('SELECT * FROM users WHERE username = ? OR email = ?', [username, email], async (err, row) => {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Database error' 
                });
            }
            
            if (row) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Username or email already exists' 
                });
            }
            
            // Hash password
            const hashedPassword = await bcrypt.hash(password, 10);
            
            // Insert new user
            db.run(
                'INSERT INTO users (username, email, password, first_name, last_name, phone, address) VALUES (?, ?, ?, ?, ?, ?, ?)',
                [username, email, hashedPassword, firstName, lastName, phone, address],
                function(err) {
                    if (err) {
                        return res.status(500).json({ 
                            success: false, 
                            message: 'Error creating user' 
                        });
                    }
                    
                    res.json({ 
                        success: true, 
                        message: 'User registered successfully',
                        userId: this.lastID
                    });
                }
            );
        });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            message: 'Server error' 
        });
    }
});

// Login user
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please provide username and password' 
        });
    }
    
    // Find user by username or email
    db.get('SELECT * FROM users WHERE username = ? OR email = ?', [username, username], async (err, user) => {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }
        
        if (!user) {
            return res.status(400).json({ 
                success: false, 
                message: 'Invalid credentials' 
            });
        }
        
        try {
            // Check password
            const isValidPassword = await bcrypt.compare(password, user.password);
            
            if (!isValidPassword) {
                return res.status(400).json({ 
                    success: false, 
                    message: 'Invalid credentials' 
                });
            }
            
            // Create session
            req.session.userId = user.id;
            req.session.username = user.username;
            req.session.email = user.email;
            req.session.firstName = user.first_name;
            req.session.lastName = user.last_name;
            req.session.role = user.role || 'user';
            
            res.json({ 
                success: true, 
                message: 'Login successful',
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    firstName: user.first_name,
                    lastName: user.last_name,
                    role: user.role || 'user'
                }
            });
        } catch (error) {
            res.status(500).json({ 
                success: false, 
                message: 'Server error' 
            });
        }
    });
});

// Get current user info
app.get('/api/user', (req, res) => {
    if (!req.session.userId) {
        return res.status(401).json({ 
            success: false, 
            message: 'Not authenticated' 
        });
    }
    
    db.get('SELECT id, username, email, first_name, last_name, phone, address, role, created_at FROM users WHERE id = ?', 
        [req.session.userId], (err, user) => {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }
        
        res.json({ 
            success: true, 
            user: user 
        });
    });
});

// Logout user
app.post('/api/logout', (req, res) => {
    req.session.destroy((err) => {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Error logging out' 
            });
        }
        
        res.json({ 
            success: true, 
            message: 'Logged out successfully' 
        });
    });
});

// Check authentication status
app.get('/api/auth-status', (req, res) => {
    res.json({ 
        authenticated: !!req.session.userId,
        user: req.session.userId ? {
            id: req.session.userId,
            username: req.session.username,
            email: req.session.email,
            firstName: req.session.firstName,
            lastName: req.session.lastName,
            role: req.session.role
        } : null
    });
});

// Admin middleware
function requireAdmin(req, res, next) {
    if (!req.session.userId || req.session.role !== 'admin') {
        return res.status(403).json({ 
            success: false, 
            message: 'Admin access required' 
        });
    }
    next();
}

// Admin API Routes

// Get all users (admin only)
app.get('/api/admin/users', requireAdmin, (req, res) => {
    db.all('SELECT id, username, email, first_name, last_name, phone, address, role, created_at FROM users ORDER BY created_at DESC', 
        (err, users) => {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }
        
        res.json({ 
            success: true, 
            users: users 
        });
    });
});

// Get user statistics (admin only)
app.get('/api/admin/stats', requireAdmin, (req, res) => {
    const queries = [
        'SELECT COUNT(*) as total_users FROM users',
        'SELECT COUNT(*) as admin_users FROM users WHERE role = "admin"',
        'SELECT COUNT(*) as regular_users FROM users WHERE role = "user"',
        'SELECT COUNT(*) as recent_users FROM users WHERE created_at >= datetime("now", "-7 days")',
        'SELECT COUNT(*) as dogs_bought FROM purchases WHERE pet_type = "dog"',
        'SELECT COUNT(*) as cats_bought FROM purchases WHERE pet_type = "cat"',
        'SELECT COUNT(DISTINCT donor_email) as total_donators FROM donations',
        'SELECT COUNT(*) as volunteers_joined FROM volunteers WHERE status = "active"'
    ];
    
    Promise.all(queries.map(query => 
        new Promise((resolve, reject) => {
            db.get(query, (err, result) => {
                if (err) reject(err);
                else resolve(result);
            });
        })
    )).then(results => {
        res.json({
            success: true,
            stats: {
                totalUsers: results[0].total_users,
                adminUsers: results[1].admin_users,
                regularUsers: results[2].regular_users,
                recentUsers: results[3].recent_users,
                dogsBought: results[4].dogs_bought,
                catsBought: results[5].cats_bought,
                totalDonators: results[6].total_donators,
                volunteersJoined: results[7].volunteers_joined
            }
        });
    }).catch(err => {
        res.status(500).json({ 
            success: false, 
            message: 'Database error' 
        });
    });
});

// Update user role (admin only)
app.put('/api/admin/users/:id/role', requireAdmin, (req, res) => {
    const { id } = req.params;
    const { role } = req.body;
    
    if (!['user', 'admin'].includes(role)) {
        return res.status(400).json({ 
            success: false, 
            message: 'Invalid role' 
        });
    }
    
    db.run('UPDATE users SET role = ? WHERE id = ?', [role, id], function(err) {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }
        
        res.json({ 
            success: true, 
            message: 'User role updated successfully' 
        });
    });
});

// Delete user (admin only)
app.delete('/api/admin/users/:id', requireAdmin, (req, res) => {
    const { id } = req.params;
    
    // Prevent admin from deleting themselves
    if (parseInt(id) === req.session.userId) {
        return res.status(400).json({ 
            success: false, 
            message: 'Cannot delete your own account' 
        });
    }
    
    db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
        if (err) {
            return res.status(500).json({ 
                success: false, 
                message: 'Database error' 
            });
        }
        
        if (this.changes === 0) {
            return res.status(404).json({ 
                success: false, 
                message: 'User not found' 
            });
        }
        
        res.json({ 
            success: true, 
            message: 'User deleted successfully' 
        });
    });
});

// Submit volunteer application
app.post('/api/volunteer', (req, res) => {
    const { firstName, lastName, email, phone, address, age, availability, interests, experience } = req.body;
    
    if (!firstName || !lastName || !email || !interests) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }
    
    db.run(
        'INSERT INTO volunteers (first_name, last_name, email, phone, address, age_range, availability, interests, experience, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        [firstName, lastName, email, phone, address, age, availability, interests, experience, 'active'],
        function(err) {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Error submitting volunteer application' 
                });
            }
            
            res.json({ 
                success: true, 
                message: 'Volunteer application submitted successfully!',
                volunteerId: this.lastID
            });
        }
    );
});

// Submit donation
app.post('/api/donate', (req, res) => {
    const { firstName, lastName, email, amount, type, message } = req.body;
    
    if (!firstName || !lastName || !email || !amount || !type) {
        return res.status(400).json({ 
            success: false, 
            message: 'Please fill in all required fields' 
        });
    }
    
    const donorName = `${firstName} ${lastName}`;
    
    db.run(
        'INSERT INTO donations (donor_name, donor_email, amount, donation_type, message) VALUES (?, ?, ?, ?, ?)',
        [donorName, email, amount, type, message],
        function(err) {
            if (err) {
                return res.status(500).json({ 
                    success: false, 
                    message: 'Error processing donation' 
                });
            }
            
            res.json({ 
                success: true, 
                message: 'Thank you for your donation!',
                donationId: this.lastID
            });
        }
    );
});

// Record pet purchase (supports both single and multiple pets)
app.post('/api/purchase', (req, res) => {
    const { petType, petName, price, pets, totals } = req.body;
    const userId = req.session.userId || null;
    
    // Handle both single pet purchase and multiple pets from cart
    if (pets && Array.isArray(pets)) {
        // Multiple pets purchase from cart
        const insertPromises = pets.map(pet => {
            return new Promise((resolve, reject) => {
                db.run(
                    'INSERT INTO purchases (user_id, pet_type, pet_name, price, quantity) VALUES (?, ?, ?, ?, ?)',
                    [userId, pet.petType, pet.name, pet.price, pet.quantity || 1],
                    function(err) {
                        if (err) reject(err);
                        else resolve(this.lastID);
                    }
                );
            });
        });
        
        Promise.all(insertPromises)
            .then(purchaseIds => {
                res.json({ 
                    success: true, 
                    message: `Successfully purchased ${pets.length} pets!`,
                    purchaseIds: purchaseIds,
                    totalAmount: totals?.grandTotal || 0
                });
            })
            .catch(err => {
                console.error('Error recording multiple purchases:', err);
                res.status(500).json({ 
                    success: false, 
                    message: 'Error recording purchases' 
                });
            });
    } else {
        // Single pet purchase (original functionality)
        if (!petType || !petName || !price) {
            return res.status(400).json({ 
                success: false, 
                message: 'Missing purchase information' 
            });
        }
        
        db.run(
            'INSERT INTO purchases (user_id, pet_type, pet_name, price, quantity) VALUES (?, ?, ?, ?, ?)',
            [userId, petType, petName, price, 1],
            function(err) {
                if (err) {
                    return res.status(500).json({ 
                        success: false, 
                        message: 'Error recording purchase' 
                    });
                }
                
                res.json({ 
                    success: true, 
                    message: 'Purchase recorded successfully!',
                    purchaseId: this.lastID
                });
            }
        );
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    db.close((err) => {
        if (err) {
            console.error('Error closing database:', err.message);
        } else {
            console.log('Database connection closed');
        }
        process.exit(0);
    });
});