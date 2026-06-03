import {
  Button,
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  DialogContentText,
} from "@mui/material";

interface Props {
  deleteValue: () => void | Promise<void>;
  onClose: () => void;
  openDeleteDialogBox: boolean;
  id: string;
  dialogTitle: string;
  dialogContent: string;
}

const DeleteDialog = (props: Props) => {
  const {
    id,
    dialogTitle,
    dialogContent,
    deleteValue,
    onClose,
    openDeleteDialogBox,
  } = props;

  return (
    <Dialog open={openDeleteDialogBox} onClose={onClose}>
      <DialogTitle>{dialogTitle}</DialogTitle>
      <DialogContent>
        <DialogContentText>{dialogContent}</DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button data-cy={`${id}-delete-cancel-btn`} onClick={onClose}>
          Cancel
        </Button>
        <Button
          data-cy={`${id}-confirm-delete-btn`}
          onClick={() => deleteValue()}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteDialog;
