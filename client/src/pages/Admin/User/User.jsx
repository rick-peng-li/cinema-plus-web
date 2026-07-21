import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { CircularProgress, Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography } from '@mui/material';
import { withStyles } from '@mui/styles';
import styles from './styles';
import { UsersToolbar, UsersTable, AddUser } from './components';
import ViewUser from './components/ViewUser/ViewUser';
import {
  getUsers,
  deleteUser,
  selectUser,
  selectAllUsers,
  toggleUserDialog,
  addUser,
  updateUser
} from '@/store/actions';
import { ResponsiveDialog } from '@/components';
import { getUser } from '@/utils/auth';

const User = ({ classes }) => {
  const dispatch = useDispatch();
  const [viewUser, setViewUser] = useState(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  
  const users = useSelector(state => state.userState?.users || []);
  const selectedUsers = useSelector(state => state.userState?.selectedUsers || []);
  const openDialog = useSelector(state => state.userState?.openDialog);
  const currentUser = getUser();

  useEffect(() => {
    dispatch(getUsers());
  }, [dispatch]);

  const handleEdit = (user) => {
    dispatch(selectUser(user._id));
    dispatch(toggleUserDialog());
  };

  const handleDelete = (userId) => {
    setUserToDelete([userId]);
    setOpenDeleteDialog(true);
  };

  const confirmDelete = async () => {
    for (const userId of userToDelete) {
      await dispatch(deleteUser(userId));
    }
    dispatch(getUsers());
    setOpenDeleteDialog(false);
    setUserToDelete(null);
  };

  const handleView = (user) => {
    setViewUser(user);
  };

  const renderUsers = () => {
    if (!users.length) {
      return (
        <div className={classes.progressWrapper}>
          <CircularProgress />
        </div>
      );
    }
    return (
      <UsersTable
        onSelect={user => dispatch(selectUser(user))}
        onSelectAll={() => dispatch(selectAllUsers())}
        users={users}
        selectedUsers={selectedUsers}
        onEdit={handleEdit}
        onDelete={handleDelete}
        onView={handleView}
        currentUserRole={currentUser?.role || 'user'}
        currentUserId={currentUser?._id}
      />
    );
  };

  return (
    <div className={classes.root}>
      <UsersToolbar
        users={users}
        selectedUsers={selectedUsers}
        toggleDialog={() => { dispatch(selectUser(null)); dispatch(toggleUserDialog()); }}
        deleteUser={() => { setUserToDelete(selectedUsers); setOpenDeleteDialog(true); }}
      />
      <div className={classes.content}>{renderUsers()}</div>
      <ResponsiveDialog
        id="Add-user"
        open={openDialog}
        handleClose={() => dispatch(toggleUserDialog())}>
        <AddUser
          selectedUser={users.find(user => user._id === selectedUsers[0])}
          addUser={user => dispatch(addUser(user))}
          updateUser={(id, userData) => dispatch(updateUser(id, userData))}
        />
      </ResponsiveDialog>
      <ResponsiveDialog
        id="View-user"
        open={Boolean(viewUser)}
        handleClose={() => setViewUser(null)}>
        <ViewUser user={viewUser} />
      </ResponsiveDialog>
      <Dialog
        open={openDeleteDialog}
        onClose={() => { setOpenDeleteDialog(false); setUserToDelete(null); }}
        aria-labelledby="delete-dialog-title">
        <DialogTitle id="delete-dialog-title">Confirm Delete</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete {userToDelete && userToDelete.length > 1 ? 'these users' : 'this user'}?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => { setOpenDeleteDialog(false); setUserToDelete(null); }} color="primary">
            Cancel
          </Button>
          <Button onClick={confirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default withStyles(styles)(User);