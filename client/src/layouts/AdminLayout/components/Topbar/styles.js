export default theme => ({
  root: {
    borderBottom: `1px solid ${theme.palette.border}`,
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
    backgroundColor: theme.palette.common.white,
    display: 'flex',
    alignItems: 'center',
    height: theme.topBar.height,
    zIndex: theme.zIndex.appBar
  },
  toolbar: {
    minHeight: 'auto',
    width: '100%',
    paddingLeft: 0
  },
  brandWrapper: {
    background: theme.palette.primary.main,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '271px',
    height: theme.topBar.height,
    flexShrink: 0,
    boxShadow: '2px 0 8px rgba(0, 0, 0, 0.15)',
    transition: 'width 0.3s ease'
  },
  brandWrapperCollapsed: {
    width: theme.topBar.height,
    justifyContent: 'center'
  },
  logoIcon: {
    fontSize: '30px',
    color: theme.palette.common.white,
    marginRight: theme.spacing(2),
    flexShrink: 0,
    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
    transition: 'opacity 0.3s ease'
  },
  logoIconHidden: {
    opacity: 0,
    width: 0,
    marginRight: 0,
    overflow: 'hidden'
  },
  logo: {
    fontFamily: 'Montserrat,sans-serif',
    fontSize: '22px',
    fontWeight: 800,
    letterSpacing: 3,
    color: theme.palette.common.white,
    flexGrow: 1,
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    textShadow: '0 1px 2px rgba(0,0,0,0.1)',
    transition: 'opacity 0.3s ease'
  },
  logoHidden: {
    opacity: 0,
    width: 0,
    overflow: 'hidden'
  },
  title: {
    marginLeft: theme.spacing(3),
    textTransform: 'uppercase',
    textDecoration: 'none',
    fontSize: '14px',
    color: theme.palette.text.primary,
    fontWeight: 600
  },
  menuButton: {
    color: theme.palette.text.primary,
    marginLeft: '-4px'
  },
  notificationsButton: {
    marginLeft: 'auto',
    color: theme.palette.text.secondary
  },
  signOutButton: {
    marginLeft: theme.spacing(1),
    color: theme.palette.text.secondary
  }
});