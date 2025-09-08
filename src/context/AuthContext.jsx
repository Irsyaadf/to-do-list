import { Children, createContext, useContext, useEffect, useState } from 'react';
import { auth } from '../lib/supabaseClient';

const authContext = createContext({});

export const useAuth = () =>{
    const context = useContext(authContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider")  
    }
    return context;
}

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState (null);

    useEffect(() => {
        const getInitialSession = async () => {
            const {
                data: {user},
            } = await auth.getCurrentUser();
            setUser(user);
            setLoading(false);
        };

        getInitialSession();

        const {
            data: {subscription},
        } = auth.onAuthStateChange(async (event, session) => {
            setUser(session?.user ?? null);
            setLoading(false);
        });

        return () => subscription.unsubscribe();
    }, []);

    const signIn = async (email, password) => {
        setLoading(true);

        const result = await auth.signIn(email, password);

        setLoading(false);

        return result;
    }

    const signUp = async (email, password) => {
        setLoading(true);

        const result = await auth.signUp(email, password);

        setLoading(false);

        return result;
    }

    const signOut= async () => {
        setLoading(true);

        const result = await auth.signOut();

        setLoading(false);

        return result;
    }

    const resetPassword = async (email) => {
        return await auth.resetPassword(email)
    }

    const value = {
        user,
        loading,
        signIn,
        signUp,
        signOut,
        resetPassword,
    };

    return <authContext.Provider value={value}>{children}</authContext.Provider>
}