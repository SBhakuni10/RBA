import { genSalt, hash, compare } from 'bcrypt';

// Named export for hashing password
export const hashPassword = async (password) => {
    try {
        const salt = await genSalt(10);
        const hashedPassword = await hash(password, salt);
        return hashedPassword;
    } catch (error) {
        console.error("Error hashing password:", error);
        throw error;
    }
};

// Named export for comparing passwords
export const comparePassword = async (password, hashedPassword) => {
    try {
        return await compare(password, hashedPassword);
    } catch (error) {
        console.error("Error comparing password:", error);
        throw error;
    }
};
