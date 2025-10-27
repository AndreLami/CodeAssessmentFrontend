import { observer } from 'mobx-react-lite';
import { useNavigate } from 'react-router';
import { useActiveAccount } from '../../managers/auth/utils/auth-utils';
import { AccountRole } from '../../managers/api/models/account';
import AppRoutes from '../../routing/routes';
import { useEffect } from 'react';

interface AdminRouteGuardProps {
  children: React.ReactNode;
}

export const AdminRouteGuard = observer(({ children }: AdminRouteGuardProps) => {
  const navigate = useNavigate();
  const activeAccount = useActiveAccount();

  useEffect(() => {
    if (activeAccount?.role !== AccountRole.Admin) {
      navigate(AppRoutes.NOT_FOUND);
    }
  }, [activeAccount, navigate]);

  if (activeAccount?.role !== AccountRole.Admin) {
    return null;
  }

  return <>{children}</>;
}); 