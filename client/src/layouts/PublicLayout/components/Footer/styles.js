import { makeStyles } from '@mui/styles';

export default makeStyles(theme => ({
  root: {
    padding: theme.spacing(4),
    background: theme.palette.common.white,
    color: theme.palette.text.primary,
    borderTop: `1px solid ${theme.palette.border}`
  },
  copyright: {
    marginTop: theme.spacing(2),
    marginBottom: theme.spacing(0.5),
    color: theme.palette.text.secondary
  }
}));