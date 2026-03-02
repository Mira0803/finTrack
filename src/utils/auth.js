// Hardcoded Admin Account
const ADMIN_ACCOUNT = {
    id: 999,
    email: "admin@fintrack.com",
    password: "123456",
    role: "admin",
    name: "Admin User",
};


// Register User (Always Normal User)
export const registerUser = (userData) => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const userExists = users.find(
        (user) => user.email === userData.email
    );

    if (userExists) return false;

    const newUser = {
        ...userData,
        role: "user", // force user role
    };

    users.push(newUser);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", JSON.stringify(newUser));

  return newUser; // return user object
};


// Login User (Admin + Users)
export const loginUser = ({ email, password }) => {

    // Check Admin FIRST
    if (
        email === ADMIN_ACCOUNT.email &&
        password === ADMIN_ACCOUNT.password
    ) {
        localStorage.setItem("currentUser", JSON.stringify(ADMIN_ACCOUNT));
        return ADMIN_ACCOUNT;
    }

    // Check Registered Users
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const user = users.find(
        (user) => user.email === email && user.password === password
    );

    if (!user) return null;

    localStorage.setItem("currentUser", JSON.stringify(user));
    return user;
};


// Get Current User
export const getCurrentUser = () => {
    return JSON.parse(localStorage.getItem("currentUser"));
};


// Logout
export const logoutUser = () => {
    localStorage.removeItem("currentUser");
};