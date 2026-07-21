import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Grid, Typography, Container, Paper, Chip, Box, Divider } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { Movie, CalendarToday, Star, PlayCircle } from '@mui/icons-material';
import ResponsiveMovieCard from '@/pages/Public/components/ResponsiveMovieCard/ResponsiveMovieCard';
import { getMovies } from '@/store/actions';

const useStyles = makeStyles(theme => ({
  title: {
    fontSize: '3rem',
    lineHeight: '3rem',
    textAlign: 'center',
    textTransform: 'capitalize',
    marginBottom: theme.spacing(2)
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: theme.spacing(6),
    color: theme.palette.text.secondary
  },
  infoCard: {
    padding: theme.spacing(4),
    marginBottom: theme.spacing(4),
    display: 'flex',
    alignItems: 'center',
    gap: theme.spacing(3),
    backgroundColor: theme.palette.background.default
  },
  infoIcon: {
    fontSize: '2rem',
    color: theme.palette.primary.main
  },
  infoText: {
    fontSize: '1.2rem'
  },
  categoryBadge: {
    display: 'flex',
    justifyContent: 'center',
    gap: theme.spacing(2),
    marginBottom: theme.spacing(4)
  },
  chip: {
    padding: theme.spacing(1, 3),
    fontSize: '1rem'
  },
  emptyState: {
    textAlign: 'center',
    padding: theme.spacing(12),
    color: theme.palette.text.secondary
  },
  emptyIcon: {
    fontSize: '5rem',
    marginBottom: theme.spacing(3),
    opacity: 0.5
  },
  [theme.breakpoints.down('sm')]: {
    fullWidth: { width: '100%' }
  }
}));

function MovieCategoryPage() {
  const dispatch = useDispatch();
  const { category } = useParams();
  const movies = useSelector(state => state.movieState || {});
  
  const filteredMovies = movies[category] || [];
  const allMovies = movies.movies || [];

  useEffect(() => {
    if (!allMovies.length) {
      dispatch(getMovies());
    }
  }, [allMovies, dispatch]);

  const classes = useStyles();
  
  const categoryInfo = {
    nowShowing: {
      title: 'Now Showing',
      subtitle: 'Catch these amazing movies while they are still in theaters!',
      icon: PlayCircle
    },
    comingSoon: {
      title: 'Coming Soon',
      subtitle: 'Stay tuned for these highly anticipated releases!',
      icon: CalendarToday
    }
  };

  const currentCategory = categoryInfo[category];

  if (!currentCategory) {
    return (
      <Container maxWidth="md">
        <Grid container spacing={4}>
          <Grid item xs={12}>
            <Typography className={classes.title} variant="h2" color="inherit">
              Category Not Found
            </Typography>
            <Typography className={classes.subtitle} variant="body1">
              The category you are looking for does not exist.
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <Box className={classes.emptyState}>
              <Movie className={classes.emptyIcon} />
              <Typography variant="h5" color="inherit" gutterBottom>
                Oops!
              </Typography>
              <Typography variant="body1" color="textSecondary">
                We couldn't find that category. Let's explore our available movies instead.
              </Typography>
              <Link
                to="/"
                style={{
                  display: 'inline-block',
                  marginTop: theme => theme.spacing(4),
                  padding: theme => `${theme.spacing(2)} ${theme.spacing(4)}`,
                  backgroundColor: theme => theme.palette.primary.main,
                  color: 'white',
                  borderRadius: theme => theme.spacing(1),
                  textDecoration: 'none'
                }}
              >
                Back to Home
              </Link>
            </Box>
          </Grid>
        </Grid>
      </Container>
    );
  }

  const CategoryIcon = currentCategory.icon;

  return (
    <Container maxWidth="xl">
      <Grid container spacing={4}>
        <Grid item xs={12}>
          <Typography className={classes.title} variant="h2" color="inherit">
            {currentCategory.title}
          </Typography>
          <Typography className={classes.subtitle} variant="body1">
            {currentCategory.subtitle}
          </Typography>
        </Grid>

        <Grid item xs={12}>
          <Paper className={classes.infoCard}>
            <CategoryIcon className={classes.infoIcon} />
            <div>
              <Typography className={classes.infoText} variant="h6">
                {filteredMovies.length} Movies
              </Typography>
              <Typography variant="body2" color="textSecondary">
                Browse through our selection of {category} films
              </Typography>
            </div>
          </Paper>
        </Grid>

        <Grid item xs={12}>
          <div className={classes.categoryBadge}>
            <Chip
              label="Now Showing"
              className={classes.chip}
              color={category === 'nowShowing' ? 'primary' : 'default'}
              onClick={() => window.location.href = '/movie/category/nowShowing'}
              clickable
            />
            <Chip
              label="Coming Soon"
              className={classes.chip}
              color={category === 'comingSoon' ? 'primary' : 'default'}
              onClick={() => window.location.href = '/movie/category/comingSoon'}
              clickable
            />
          </div>
        </Grid>

        {filteredMovies.length > 0 ? (
          <Grid
            container
            item
            xs={12}
            direction="column"
            alignItems="center"
            justify="center"
            spacing={3}>
            {filteredMovies.map(movie => (
              <Grid key={movie._id} item className={classes.fullWidth}>
                <ResponsiveMovieCard movie={movie} />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Grid item xs={12}>
            <Box className={classes.emptyState}>
              <Movie className={classes.emptyIcon} />
              <Typography variant="h5" color="inherit" gutterBottom>
                No Movies Available
              </Typography>
              <Typography variant="body1" color="textSecondary">
                There are currently no movies in this category. Check back later for updates!
              </Typography>
            </Box>
          </Grid>
        )}

        <Grid item xs={12}>
          <Divider />
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h5" color="inherit" style={{ marginBottom: theme => theme.spacing(3) }}>
            Explore All Categories
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={6} md={4}>
              <Paper className={classes.infoCard}>
                <PlayCircle className={classes.infoIcon} />
                <div>
                  <Typography className={classes.infoText} variant="h6">Now Showing</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {movies.nowShowing?.length || 0} movies playing now
                  </Typography>
                </div>
              </Paper>
            </Grid>
            <Grid item xs={6} md={4}>
              <Paper className={classes.infoCard}>
                <CalendarToday className={classes.infoIcon} />
                <div>
                  <Typography className={classes.infoText} variant="h6">Coming Soon</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {movies.comingSoon?.length || 0} movies coming soon
                  </Typography>
                </div>
              </Paper>
            </Grid>
            <Grid item xs={12} md={4}>
              <Paper className={classes.infoCard}>
                <Star className={classes.infoIcon} />
                <div>
                  <Typography className={classes.infoText} variant="h6">Total Movies</Typography>
                  <Typography variant="body2" color="textSecondary">
                    {allMovies.length} movies in our catalog
                  </Typography>
                </div>
              </Paper>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Container>
  );
}

export default MovieCategoryPage;