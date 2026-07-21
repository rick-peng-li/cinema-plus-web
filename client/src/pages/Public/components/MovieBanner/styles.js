export default theme => ({
  movieHero: {
    position: 'relative',
    height: props => (props.height ? props.height : '100%'),
    width: '100%',
    color: theme.palette.text.primary,
    backgroundColor: theme.palette.background.paper,
    overflow: 'hidden'
  },
  blurBackground: {
    position: 'absolute',
    top: 0,
    zIndex: 1,
    height: '100%',
    right: 0,
    backgroundSize: 'contain',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center right',
    width: '65%',
    backgroundColor: theme.palette.background.paper
  },
  infoSection: {
    position: 'relative',
    padding: theme.spacing(3),
    display: 'flex',
    alignItems: 'center',
    width: '100%',
    height: '100%',
    backgroundBlendMode: 'multiply',
    background:
      'linear-gradient(to right, rgba(255,255,255,.95) 50%, rgba(255,255,255,.8) 70%, transparent 100%)',
    zIndex: 2
  },
  movieHeader: {
    position: 'relative',
    padding: theme.spacing(3),
    maxWidth: '60%'
  },
  tag: {
    padding: theme.spacing(0.3, 3),
    marginRight: theme.spacing(1),
    border: `1px solid ${theme.palette.border}`,
    borderRadius: 25,
    backgroundColor: theme.palette.primary.light,
    color: theme.palette.primary.main
  },
  movieTitle: {
    maxWidth: '60%',
    fontSize: '32px',
    lineHeight: 1.2,
    fontWeight: 400,
    textTransform: 'capitalize',
    color: theme.palette.text.primary
  },
  director: {
    color: theme.palette.primary.main,
    fontWeight: '500',
    fontSize: '16px',
    marginTop: theme.spacing(1)
  },

  duration: {
    display: 'inline-block',
    marginTop: theme.spacing(2),
    padding: theme.spacing(1),
    border: `1px solid ${theme.palette.border}`,
    backgroundColor: theme.palette.background.default
  },
  genre: {
    display: 'inline-block',
    color: theme.palette.text.secondary,
    marginLeft: theme.spacing(2)
  },
  descriptionText: {
    color: theme.palette.text.secondary,
    padding: theme.spacing(2, 0),
    maxWidth: '60%'
  },
  footer: {
    position: 'absolute',
    left: theme.spacing(4),
    bottom: theme.spacing(2),
    zIndex: 2
  },
  icons: {
    display: 'inline-block',
    cursor: 'pointer',
    color: theme.palette.text.secondary,
    margin: theme.spacing(0, 1),
    transition: 'all 0.3s',
    '&:hover': {
      color: theme.palette.text.primary,
      transform: 'scale(1.25)',
      transition: 'all 0.3s',
      transitionDelay: '0.15s'
    }
  },
  movieActions: { position: 'absolute', bottom: 0, right: 0 },
  button: {
    width: 200,
    height: 70,
    borderRadius: 0,
    zIndex: 2,
    backgroundColor: theme.palette.primary.main
  },
  learnMore: { 
    color: theme.palette.common.white,
    backgroundColor: theme.palette.secondary.main
  },
  buttonIcon: { marginLeft: theme.spacing(2) },
  [theme.breakpoints.down('sm')]: {
    infoSection: {
      background:
        'linear-gradient(to right, rgba(255,255,255,.95) 70%, transparent 100%)'
    },
    movieHeader: { maxWidth: '90%' },
    movieTitle: {
      maxWidth: '100%',
      fontSize: '16px'
    },
    descriptionText: {
      maxWidth: '100%',
      fontSize: '12px'
    },
    tag: { padding: theme.spacing(0.3, 1), margin: theme.spacing(1, 1, 1, 0) },
    movieActions: { display: 'flex', width: '100%' },
    button: {
      flex: 1,
      fontSize: 13,
      height: 'auto',
      padding: theme.spacing(2)
    },
    footer: {
      left: theme.spacing(1),
      bottom: theme.spacing(12)
    }
  }
});