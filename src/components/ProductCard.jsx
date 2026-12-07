import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography
} from '@mui/material';
import { Link } from 'react-router-dom';
import {
  formatPrice,
  getFinalPrice,
  getProductCategoryName
} from '../utils/productUtils';

function ProductCard({ product, onAddToCart }) {
  const finalPrice = getFinalPrice(product);

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {product.image && (
        <CardMedia
          component="img"
          height="180"
          image={product.image}
          alt={product.title}
          sx={{ objectFit: 'contain', bgcolor: 'background.paper', p: 1 }}
        />
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" component="h2" gutterBottom>
          {product.title}
        </Typography>

        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {product.description}
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mb: 1 }}>
          <Typography variant="h6" component="p">
            {formatPrice(finalPrice)}
          </Typography>
          {product.discountPercent > 0 && (
            <Typography
              component="span"
              variant="body2"
              color="text.secondary"
              sx={{ textDecoration: 'line-through' }}
            >
              {formatPrice(product.price)}
            </Typography>
          )}
        </Box>

        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{ flexWrap: 'wrap' }}
        >
          <Chip
            label={getProductCategoryName(product.category)}
            size="small"
            variant="outlined"
          />

          <Chip
            label={product.isAvailable ? 'В наличии' : 'Под заказ'}
            color={product.isAvailable ? 'success' : 'default'}
            size="small"
          />

          {product.discountPercent > 0 && (
            <Chip
              label={`-${product.discountPercent}%`}
              color="error"
              size="small"
            />
          )}

          <Chip
            label={`Рейтинг ${product.rating}`}
            color="secondary"
            size="small"
            variant="outlined"
          />
        </Stack>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2 }}>
        <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to={`/catalog/${product.id}`}
            size="small"
            variant="outlined"
          >
            Подробнее
          </Button>

          <Button
            size="small"
            variant="contained"
            onClick={() => onAddToCart(product)}
          >
            {product.isAvailable ? 'В корзину' : 'Предзаказ'}
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ProductCard;
