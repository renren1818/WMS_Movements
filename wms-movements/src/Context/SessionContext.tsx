'use client';

import { useMediaQuery, useTheme } from '@mui/material';
import React, { createContext, ReactNode, useContext, useState } from 'react';

interface SessionProps { children: ReactNode };

interface ISession {

    isTablet: boolean;

}

const SessionContext = createContext<ISession>({} as ISession);

export const useSession = () => {

    return useContext(SessionContext);

}

export default function SessionProvider({ children }: SessionProps) {

    const theme = useTheme();

    return (
        <SessionContext.Provider value={{ isTablet: useMediaQuery(theme.breakpoints.down('xl')) }}>
            {children}
        </SessionContext.Provider>
    );

}
