import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Toolbar,
  Typography
} from '@mui/material';
import { matchPath, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/useCart';

function Header() {
  const { pathname } = useLocation();
  const { cartCount } = useCart();
  const getButtonVariant = (path) =>
    matchPath({ path, end: path === '/' }, pathname) ? 'contained' : 'text';

  return (
    <AppBar position="static">
      <Toolbar sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexGrow: 1 }}>
          <Box
            component="img"
            src="/images/image.png"
            alt=""
            sx={{ width: 42, height: 42, objectFit: 'contain' }}
          />
          <Box>
            <Typography variant="h6" component="h1">
              МузТорг Жуковский
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.85 }}>
              Музыкальные инструменты и оборудование
            </Typography>
          </Box>
        </Box>

        <Button
          component={NavLink}
          to="/"
          end
          color="inherit"
          variant={getButtonVariant('/')}
        >
          Главная
        </Button>

        <Button
          component={NavLink}
          to="/catalog"
          color="inherit"
          variant={getButtonVariant('/catalog')}
        >
          Каталог
        </Button>

        <Button
          component={NavLink}
          to="/order"
          color="inherit"
          variant={getButtonVariant('/order')}
        >
          Заявка
        </Button>

        <Button
          component={NavLink}
          to="/cart"
          color="inherit"
          variant={getButtonVariant('/cart')}
          startIcon={
            <Badge badgeContent={cartCount} color="secondary" showZero>
              <ShoppingCartIcon />
            </Badge>
          }
        >
          Корзина
        </Button>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
