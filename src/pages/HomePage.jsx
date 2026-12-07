import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <main className="app-main">
      <Box
        component="section"
        sx={{
          position: 'relative',
          minHeight: { xs: 360, md: 480 },
          display: 'flex',
          alignItems: 'flex-end',
          overflow: 'hidden',
          borderRadius: 2,
          color: 'common.white',
          bgcolor: 'primary.dark'
        }}
      >
        <Box
          component="picture"
          sx={{
            position: 'absolute',
            inset: 0,
            '& img': { width: '100%', height: '100%', objectFit: 'cover' }
          }}
        >
          <source
            type="image/png"
            media="(max-width: 639px)"
            srcSet="/images/image_hero_640_427.png"
          />
          <source
            type="image/png"
            media="(max-width: 1023px)"
            srcSet="/images/image_hero_960_640.png"
          />
          <Box
            component="img"
            src="/images/image_hero_1200_800.png"
            alt="Фирменный баннер музыкального магазина МузТорг Жуковский"
            fetchPriority="high"
          />
        </Box>

        {/* <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, rgba(20, 12, 24, 0.82), rgba(20, 12, 24, 0.1))'
          }}
        /> */}

        <Box sx={{ position: 'relative', maxWidth: 700, p: { xs: 3, md: 6 } }}>
          {/* <Typography variant="h2" component="h2" sx={{ fontWeight: 700, mb: 2 }}>
            МузТорг Жуковский
          </Typography> */}
          {/* <Typography variant="h6" sx={{ mb: 3, fontWeight: 400 }}>
            Музыкальные инструменты и звуковое оборудование для репетиций,
            концертов и студийной работы.
          </Typography> */}
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
            <Button component={Link} to="/catalog" variant="contained" color="secondary">
              Перейти в каталог
            </Button>
            <Button component={Link} to="/order" variant="outlined" color="inherit">
              Оставить заявку
            </Button>
          </Stack>
        </Box>
      </Box>

      <Paper
        component="section"
        elevation={0}
        sx={{ mt: 3, p: { xs: 3, md: 4 }, bgcolor: 'background.paper' }}
      >
        <Typography variant="h5" component="h3" gutterBottom>
          О магазине
        </Typography>
        <Typography color="text.secondary">
          «МузТорг Жуковский» — музыкальные инструменты и оборудование для
          начинающих музыкантов, репетиционных баз и концертных площадок.
        </Typography>
      </Paper>
    </main>
  );
}

export default HomePage;
