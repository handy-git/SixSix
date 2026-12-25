import { Button, Modal } from 'animal-island-ui'

export function ExitModal({ open, onCancel, onConfirm }: { open: boolean; onCancel: () => void; onConfirm: () => void }) {
  return (
    <Modal
      open={open}
      title="要先回去吗"
      onClose={onCancel}
      maskClosable
      className="ss-forest-modal"
      footer={
        <>
          <Button size="large" onClick={onCancel}>
            继续学习
          </Button>
          <Button size="large" type="primary" onClick={onConfirm}>
            回去
          </Button>
        </>
      }
    >
      这一课还没学完，回去后不会记下星星
    </Modal>
  )
}
