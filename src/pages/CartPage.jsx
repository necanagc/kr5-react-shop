import { useEffect, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  CardMedia,
  CircularProgress,
  Paper,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import { getProducts } from '../api/productsApi';
import { useCart } from '../context/useCart';
import { formatPrice, getFinalPrice } from '../utils/productUtils';

function CartPage() {
  const {
    cartItems,
    updateCartCount,
    removeFromCart,
    clearCart
  } = useCart();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProducts() {
      try {
        setIsLoading(true);
        setError('');
        const loadedProducts = await getProducts({ signal: controller.signal });
        setProducts(loadedProducts);
      } catch (loadError) {
        if (loadError.name === 'AbortError') {
          return;
        }

        setError(loadError.message || 'Не удалось загрузить товары корзины.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProducts();
    return () => controller.abort();
  }, [reloadKey]);

  const cartEntries = cartItems
    .map((cartItem) => ({
      ...cartItem,
      product: products.find((product) => product.id === cartItem.id)
    }))
    .filter((cartItem) => cartItem.product);

  const total = cartEntries.reduce(
    (sum, cartItem) => sum + getFinalPrice(cartItem.product) * cartItem.count,
    0
  );

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка корзины...</Typography>
        </Box>
      </main>
    );
  }

  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2}>
          <Alert severity="error">Не удалось загрузить корзину: {error}</Alert>
          <Button
            variant="contained"
            onClick={() => setReloadKey((key) => key + 1)}
          >
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }

  return (
    <main className="app-main">
      <Stack spacing={3}>
        <Typography variant="h4" component="h2">
          Корзина
        </Typography>

        {cartEntries.length === 0 ? (
          <Alert severity="info">
            Корзина пуста. Добавьте музыкальное оборудование из каталога.
          </Alert>
        ) : (
          <>
            <Stack spacing={2}>
              {cartEntries.map(({ id, count, product }) => (
                <Paper
                  component="article"
                  key={id}
                  sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', sm: '140px 1fr' },
                    gap: 2,
                    p: 2
                  }}
                >
                  <CardMedia
                    component="img"
                    image={product.image}
                    alt={product.title}
                    sx={{
                      width: '100%',
                      height: 120,
                      objectFit: 'contain',
                      bgcolor: 'background.default',
                      borderRadius: 1
                    }}
                  />
                  <Box sx={{ display: 'grid', gap: 1 }}>
                    <Typography variant="h6">{product.title}</Typography>
                    <Typography color="text.secondary">
                      {formatPrice(getFinalPrice(product))} за шт.
                    </Typography>
                    <Stack
                      direction="row"
                      spacing={1}
                      useFlexGap
                      sx={{ alignItems: 'center', flexWrap: 'wrap' }}
                    >
                      <Button
                        size="small"
                        variant="outlined"
                        aria-label={`Уменьшить количество: ${product.title}`}
                        disabled={count <= 1}
                        onClick={() => updateCartCount(id, count - 1)}
                      >
                        −
                      </Button>
                      <Typography aria-live="polite">
                        Количество: {count}
                      </Typography>
                      <Button
                        size="small"
                        variant="outlined"
                        aria-label={`Увеличить количество: ${product.title}`}
                        onClick={() => updateCartCount(id, count + 1)}
                      >
                        +
                      </Button>
                      <Button
                        size="small"
                        color="error"
                        onClick={() => removeFromCart(id)}
                      >
                        Удалить
                      </Button>
                    </Stack>
                  </Box>
                </Paper>
              ))}
            </Stack>

            <Paper sx={{ display: 'grid', gap: 2, p: 3 }}>
              <Typography variant="h5">
                Итого: {formatPrice(total)}
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button component={Link} to="/order" variant="contained">
                  Оставить заявку
                </Button>
                <Button variant="outlined" color="error" onClick={clearCart}>
                  Очистить корзину
                </Button>
                <Button component={Link} to="/catalog" variant="text">
                  Вернуться в каталог
                </Button>
              </Stack>
            </Paper>
          </>
        )}
      </Stack>
    </main>
  );
}

export default CartPage;
