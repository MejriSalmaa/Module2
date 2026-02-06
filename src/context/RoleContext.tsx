import React, { createContext, useContext, useState, ReactNode } from 'react';
import { UserRole } from '@/types';

interface RoleContextType {
  role: UserRole;
  setRole: (role: UserRole) => void;
  userName: string;
}

const RoleContext = createContext<RoleContextType | undefined>(undefined);

export const RoleProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<UserRole>('talent');

  const userNames: Record<UserRole, string> = {
    talent: 'Alex Johnson',
    client: 'Sarah Mitchell',
    admin: 'David Chen',
  };

  return (
    <RoleContext.Provider value={{ role, setRole, userName: userNames[role] }}>
      {children}
    </RoleContext.Provider>
  );
};

export const useRole = (): RoleContextType => {
  const context = useContext(RoleContext);
  if (!context) {
    throw new Error('useRole must be used within a RoleProvider');
  }
  return context;
};
