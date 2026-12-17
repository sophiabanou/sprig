import { memo, useCallback, useMemo, useRef, useState } from 'react'
import { useTaskGroups } from '../../../../hooks/useTaskGroups'
import { useTaskDelete } from '../../../../hooks/useTaskDelete'
import { useTaskDrawer } from '../../../../hooks/useTaskDrawer'
import { useTaskMove } from '../../../../hooks/useTaskMove'
import { DUE_CHOICE } from '../../../../hooks/useTaskForm'
import { countLeft } from '../../../../utils/tasks'
import PageHeader from '../../../layout/PageHeader'
import Button from '../../../ui/Button'
import Drawer from '../../../ui/Drawer'
import Icon from '../../../ui/Icon'
import IconButton from '../../../ui/IconButton'
import ListCard from '../../../ui/ListCard'
import Tabs from '../../../ui/Tabs'
import CompletedTasks from '../CompletedTasks'
import TaskForm from '../TaskForm'
import TaskList from '../TaskList'
import TaskRow from '../TaskRow'
import styles from './TasksPanel.module.css'

const TASK_TAB = {
  DATED: 'dated',
  GENERAL: 'general',
}

const EMPTY_COPY = {
  [TASK_TAB.DATED]: { title: 'No deadlines looming.', text: 'Enjoy it, or give a task a due date.' },
  [TASK_TAB.GENERAL]: { title: 'Nothing on your plate.', text: 'Jot down something to do whenever.' },
  allDone: { title: 'All done.', text: 'Finished tasks wait under Completed.' },
}

const TASK_TABS = [
  { id: TASK_TAB.DATED, label: 'With a date', tone: 'sky' },
  { id: TASK_TAB.GENERAL, label: 'Anytime', tone: 'sky' },
]

function TasksPanel() {
  const { dated, general } = useTaskGroups()
  const { headingRef, handleDelete } = useTaskDelete()
  const [activeTab, setActiveTab] = useState(TASK_TAB.DATED)
  const isDated = activeTab === TASK_TAB.DATED
  const tasks = isDated ? dated : general
  const rootRef = useRef(null)
  const completedToggleRef = useRef(null)
  const { open, done, movingIds, handleToggle, handleMove } = useTaskMove(tasks, {
    rootRef,
    toggleRef: completedToggleRef,
    headingRef,
  })
  const emptyCopy = open.length === 0 && done.length > 0 ? EMPTY_COPY.allDone : EMPTY_COPY[activeTab]

  const showTaskTab = useCallback((task = {}) => setActiveTab(task.dueDate ? TASK_TAB.DATED : TASK_TAB.GENERAL), [])
  const { isOpen, formKey, editingTask, handleNew, handleEdit, handleAdd, handleSave, handleClose, handleClosed } =
    useTaskDrawer({ onDone: showTaskTab })

  const newTaskButton = useMemo(
    () => (
      <Button onClick={handleNew}>
        <Icon name="plus" size="sm" />
        New task
      </Button>
    ),
    [handleNew],
  )

  const closeButton = useMemo(
    () => <IconButton label="Close" icon="close" onClick={handleClose} />,
    [handleClose],
  )

  return (
    <>
      <PageHeader
        lead="Your"
        title="tasks"
        tone="sky"
        description="Things to get done, with or without a deadline."
        headingRef={headingRef}
        action={newTaskButton}
      />
      <Tabs label="Task type" tabs={TASK_TABS} activeId={activeTab} onChange={setActiveTab}>
        <div ref={rootRef} className={styles.lists}>
          <ListCard
            title={isDated ? 'With a date' : 'Anytime'}
            illustration={isDated ? 'clock' : 'checklist'}
            tone="sky"
            meta={tasks.length > 0 ? countLeft(tasks) : ''}
            isComplete={tasks.length > 0 && tasks.every((task) => task.isDone)}
            emptyTitle={emptyCopy.title}
            emptyText={emptyCopy.text}
            isEmpty={open.length === 0}
          >
            {open.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                isMoving={movingIds.has(task.id)}
                onToggle={handleToggle}
                onMove={handleMove}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </ListCard>
          <CompletedTasks count={done.length} toggleRef={completedToggleRef}>
            <TaskList
              tasks={done}
              listKey={activeTab}
              label="Completed tasks"
              movingIds={movingIds}
              onToggle={handleToggle}
              onMove={handleMove}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </CompletedTasks>
        </div>
      </Tabs>
      <Drawer label={editingTask ? 'Edit task' : 'New task'} isOpen={isOpen} onClose={handleClose} onClosed={handleClosed}>
        <TaskForm
          key={formKey}
          task={editingTask}
          initialDueChoice={isDated ? DUE_CHOICE.TODAY : DUE_CHOICE.NONE}
          onAdd={handleAdd}
          onSave={handleSave}
          headerAction={closeButton}
        />
      </Drawer>
    </>
  )
}

export default memo(TasksPanel)
