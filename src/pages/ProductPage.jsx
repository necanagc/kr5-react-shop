import { Link, useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getProductById } from '../api/productsApi';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Stack,
  Typography
} from '@mui/material';
import { useCart } from '../context/useCart';
import {
  formatPrice,
  getFinalPrice,
  getProductCategoryName
} from '../utils/productUtils';


function ProductPage() {
  const { productId } = useParams();
  const { addToCart } = useCart();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function loadProduct() {
      try {
        setIsLoading(true);
        setError('');

        const loadedProduct = await getProductById(productId, {
          signal: controller.signal
        });

        setProduct(loadedProduct);
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }

        setError(err.message || 'Не удалось загрузить товар.');
      } finally {
        setIsLoading(false);
      }
    }

    loadProduct();

    return () => {
      controller.abort();
    };
  }, [productId, reloadKey]);

  function handleRetry() {
    setReloadKey((prevKey) => prevKey + 1);
  }

  if (isLoading) {
    return (
      <main className="app-main">
        <Box sx={{ display: 'grid', placeItems: 'center', minHeight: 240 }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Загрузка товара...</Typography>
        </Box>
      </main>
    );
  }


  if (error) {
    return (
      <main className="app-main">
        <Stack spacing={2}>
          <Alert severity="error">Не удалось загрузить товар: {error}</Alert>

          <Button variant="contained" onClick={handleRetry}>
            Попробовать снова
          </Button>
        </Stack>
      </main>
    );
  }


  if (!product) {
    return (
      <main className="app-main">
        <Stack spacing={2}>
          <Alert severity="info">
            Товар не найден. Проверьте адрес страницы или вернитесь в каталог.
          </Alert>
          <Button component={Link} to="/catalog" variant="contained">
            Вернуться в каталог
          </Button>
        </Stack>
      </main>
    );
  }


  return (
  <main className="app-main">
    <Stack spacing={2}>
      <Button component={Link} to="/catalog" variant="text">
        ← Назад в каталог
      </Button>

      <Card sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '360px 1fr' } }}>
        {product.image && (
          <CardMedia
            component="img"
            image={product.image}
            alt={product.title}
            sx={{
              height: { xs: 240, md: '100%' },
              objectFit: 'contain',
              bgcolor: 'background.paper',
              p: 2
            }}
          />
        )}

        <CardContent>
          <Typography variant="h4" component="h2" gutterBottom>
            {product.title}
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {product.description}
          </Typography>

          <Stack
            direction="row"
            spacing={1}
            useFlexGap
            sx={{ mb: 2, flexWrap: 'wrap' }}
          >
            <Chip label={getProductCategoryName(product.category)} variant="outlined" />
            <Chip
              label={product.isAvailable ? 'В наличии' : 'Под заказ'}
              color={product.isAvailable ? 'success' : 'default'}
            />
            <Chip label={`Рейтинг ${product.rating}`} color="secondary" variant="outlined" />
            {product.discountPercent > 0 && (
              <Chip label={`-${product.discountPercent}%`} color="error" />
            )}
          </Stack>

          <Stack
            direction="row"
            spacing={1}
            sx={{ mb: 2, alignItems: 'baseline' }}
          >
            <Typography variant="h5" component="p">
              {formatPrice(getFinalPrice(product))}
            </Typography>
            {product.discountPercent > 0 && (
              <Typography
                component="span"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
              >
                {formatPrice(product.price)}
              </Typography>
            )}
          </Stack>

          <Button
            variant="contained"
            onClick={() => addToCart(product.id)}
            sx={{ mb: 1 }}
          >
            {product.isAvailable ? 'В корзину' : 'Предзаказ'}
          </Button>
          <Button component={Link} to="/order" variant="contained">
            Оставить заявку
          </Button>
        </CardContent>
      </Card>
    </Stack>
  </main>
);

}

export default ProductPage;
