export default theme => ({
  root: {
    backgroundColor: theme.palette.common.white,
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    paddingTop: theme.spacing(3),
    paddingLeft: theme.spacing(1),
    paddingRight: theme.spacing(1),
    borderRight: `1px solid ${theme.palette.border}`
  },
  profile: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    minHeight: 'fit-content'
  },
  avatar: {
    width: '100px',
    height: '100px'
  },
  nameText: {
    marginTop: theme.spacing(2),
    color: theme.palette.text.primary
  },
  bioText: {
    color: theme.palette.text.secondary
  },
  profileDivider: {
    marginBottom: theme.spacing(2),
    marginTop: theme.spacing(2),
    backgroundColor: theme.palette.border
  },
  listSubheader: {
    color: theme.palette.text.secondary,
    fontWeight: 600
  },
  listItem: {
    cursor: 'pointer',
    '&:hover': {
      backgroundColor: theme.palette.primary.light,
      borderLeft: `4px solid ${theme.palette.primary.main}`,
      borderRadius: '4px',
      '& $listItemIcon': {
        marginLeft: '-4px'
      }
    },
    '& + &': {
      marginTop: theme.spacing(1)
    }
  },
  activeListItem: {
    borderLeft: `4px solid ${theme.palette.primary.main}`,
    borderRadius: '4px',
    backgroundColor: theme.palette.primary.light,
    '& $listItemText': {
      color: theme.palette.primary.main
    },
    '& $listItemIcon': {
      marginLeft: '-4px',
      color: theme.palette.primary.main
    }
  },
  listItemIcon: {
    marginRight: 0,
    color: theme.palette.text.secondary
  },
  listItemText: {
    fontWeight: 500,
    color: theme.palette.text.primary
  },
  listDivider: {
    marginBottom: theme.spacing(2),
    marginTop: theme.spacing(2),
    backgroundColor: theme.palette.border
  },
  'Mui-selected': {
    display: 'none'
  },
  collapseContainer: { marginTop: theme.spacing(2) },
  nestedItem: {
    cursor: 'pointer',
    paddingLeft: theme.spacing(4),
    position: 'relative',
    paddingTop: '3px',
    paddingBottom: 0,
    '&:before': {
      content: '""',
      position: 'absolute',
      top: '0px',
      left: '20px',
      display: 'block',
      height: ' 100%',
      width: '2px',
      background: theme.palette.border
    },
    '&:hover:before': {
      background: theme.palette.primary.main
    }
  },
  activeNestedItem: {
    '&:before': {
      background: theme.palette.primary.main
    }
  }
});