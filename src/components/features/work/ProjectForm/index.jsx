import { memo, useCallback, useId } from 'react'
import { useProjectStore } from '../../../../store/useProjectStore'
import { useProjectForm } from '../../../../hooks/useProjectForm'
import Button from '../../../ui/Button'
import ColorPicker from '../../../ui/ColorPicker'
import FormFooter from '../../../ui/FormFooter'
import FormHeader from '../../../ui/FormHeader'
import Icon from '../../../ui/Icon'
import TextField from '../../../ui/TextField'
import styles from './ProjectForm.module.css'

/* Adds a new project, or edits the given one when project is set. An edited project can also be deleted when onDelete is set. */
function ProjectForm({ project = null, headerAction = null, onAdd, onSave, onDelete } = {}) {
  const addProject = useProjectStore((state) => state.addProject)
  const updateProject = useProjectStore((state) => state.updateProject)
  const headingId = useId()
  const isEditing = Boolean(project)

  const handleCreate = useCallback(
    (values = {}) => {
      const id = addProject(values)
      if (id) onAdd?.({ ...values, id })
    },
    [addProject, onAdd],
  )

  const handleUpdate = useCallback(
    (values = {}) => {
      updateProject(project.id, values)
      onSave?.({ ...project, ...values })
    },
    [project, updateProject, onSave],
  )

  const handleDelete = useCallback(() => onDelete?.(project), [project, onDelete])

  const { formRef, errors, name, tone, handleNameChange, handleToneChange, handleSubmit } = useProjectForm({
    onSubmit: isEditing ? handleUpdate : handleCreate,
    project,
  })

  return (
    <form ref={formRef} className={styles.form} aria-labelledby={headingId} onSubmit={handleSubmit} noValidate>
      <FormHeader id={headingId} title={isEditing ? 'Edit project' : 'New project'} action={headerAction} />
      <TextField label="Project" value={name} onChange={handleNameChange} error={errors.name} isRequired isAutoFocused />
      <ColorPicker value={tone} onChange={handleToneChange} />
      <FormFooter>
        {isEditing && onDelete && (
          <Button variant="secondary" size="lg" onClick={handleDelete}>
            <Icon name="trash" />
            Delete project
          </Button>
        )}
        <Button type="submit" size="lg">
          <Icon name={isEditing ? 'check' : 'plus'} />
          {isEditing ? 'Save changes' : 'Add project'}
        </Button>
      </FormFooter>
    </form>
  )
}

export default memo(ProjectForm)
