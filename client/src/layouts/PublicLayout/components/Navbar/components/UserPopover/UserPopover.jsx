import React from 'react';
import Popover from '@mui/material/Popover';
import IconButton from '@mui/material/IconButton';
import PersonIcon from '@mui/icons-material/Person';

export default function UserPopover(props) {
  const [anchorEl, setAnchorEl] = React.useState(null);

  function handleClick(event) {
    setAnchorEl(event.currentTarget);
  }

  function handleClose() {
    setAnchorEl(null);
  }

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const isAnchorValid = anchorEl && document.body.contains(anchorEl);

  return (
    <>
      <IconButton aria-describedby={id} onClick={handleClick}>
        <PersonIcon fontSize="large" />
      </IconButton>
      <Popover
        id={id}
        open={open && isAnchorValid}
        anchorEl={isAnchorValid ? anchorEl : null}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}
        disableRestoreFocus>
        {props.children}
      </Popover>
    </>
  );
}