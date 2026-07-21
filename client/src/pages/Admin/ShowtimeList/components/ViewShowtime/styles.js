export default theme => ({
  root: {
    padding: theme.spacing(2)
  },
  title: {
    marginBottom: theme.spacing(3)
  },
  fields: {
    display: 'flex',
    flexDirection: 'column',
    gap: theme.spacing(2)
  },
  field: {
    padding: theme.spacing(2),
    backgroundColor: theme.palette.grey[50],
    borderRadius: theme.spacing(1)
  },
  label: {
    color: theme.palette.text.secondary,
    marginBottom: theme.spacing(0.5)
  },
  value: {
    fontWeight: 500
  }
});