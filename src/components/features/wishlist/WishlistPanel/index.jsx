import { memo, useCallback, useMemo, useState } from 'react'
import { useWishBought } from '../../../../hooks/useWishBought'
import { useWishDelete } from '../../../../hooks/useWishDelete'
import { useWishDrawer } from '../../../../hooks/useWishDrawer'
import { useWishGroups } from '../../../../hooks/useWishGroups'
import { ROUTES } from '../../../../hooks/useRoute'
import { ROUTE_SECTIONS } from '../../../../utils/route'
import PageHeader from '../../../layout/PageHeader'
import Button from '../../../ui/Button'
import Drawer from '../../../ui/Drawer'
import Icon from '../../../ui/Icon'
import IconButton from '../../../ui/IconButton'
import Tabs from '../../../ui/Tabs'
import WishForm from '../WishForm'
import WishList from '../WishList'

const CATEGORIES_LINK = `#/${ROUTES.SETTINGS}/${ROUTE_SECTIONS.WISH_CATEGORIES}`

const WISH_TAB = {
  WANTED: 'wanted',
  BOUGHT: 'bought',
}

const WISH_TABS = [
  { id: WISH_TAB.WANTED, label: 'Wanted', tone: 'lilac' },
  { id: WISH_TAB.BOUGHT, label: 'Got it', tone: 'lilac' },
]

const LIST_COPY = {
  [WISH_TAB.WANTED]: {
    title: 'Wanted',
    illustration: 'gift',
    hint: 'Check it once you have it.',
    emptyTitle: 'Nothing on your wishlist.',
    emptyText: 'Add something you have your eye on.',
  },
  [WISH_TAB.BOUGHT]: {
    title: 'Got it',
    illustration: 'bag',
    hint: 'Uncheck it to put it back on your wishlist.',
    emptyTitle: 'Nothing ticked off yet.',
    emptyText: 'Check a wish once it is yours and it moves here.',
  },
}

function WishlistPanel() {
  const [activeTab, setActiveTab] = useState(WISH_TAB.WANTED)
  const isBoughtTab = activeTab === WISH_TAB.BOUGHT
  const { wishes, groups } = useWishGroups(isBoughtTab)
  const { headingRef, handleDelete } = useWishDelete()
  const handleToggleBought = useWishBought({ headingRef })

  const showWanted = useCallback(() => setActiveTab(WISH_TAB.WANTED), [])
  const { isOpen, formKey, editingWish, handleNew, handleEdit, handleAdd, handleSave, handleClose, handleClosed } =
    useWishDrawer({ onAdded: showWanted })

  const newWishButton = useMemo(
    () => (
      <>
        <Button variant="secondary" href={CATEGORIES_LINK}>
          <Icon name="sliders" size="sm" />
          Edit categories
        </Button>
        <Button onClick={handleNew}>
          <Icon name="plus" size="sm" />
          New wish
        </Button>
      </>
    ),
    [handleNew],
  )

  const closeButton = useMemo(
    () => <IconButton label="Close" icon="close" onClick={handleClose} />,
    [handleClose],
  )

  const copy = LIST_COPY[activeTab]

  return (
    <>
      <PageHeader
        lead="Your"
        title="wishlist"
        tone="lilac"
        description="Things you would love to have someday."
        headingRef={headingRef}
        action={newWishButton}
      />
      <Tabs label="Wishes" tabs={WISH_TABS} activeId={activeTab} onChange={setActiveTab}>
        <WishList
          title={copy.title}
          illustration={copy.illustration}
          hint={copy.hint}
          wishes={wishes}
          groups={groups}
          emptyTitle={copy.emptyTitle}
          emptyText={copy.emptyText}
          onToggleBought={handleToggleBought}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </Tabs>
      <Drawer label={editingWish ? 'Edit wish' : 'New wish'} isOpen={isOpen} onClose={handleClose} onClosed={handleClosed}>
        <WishForm key={formKey} wish={editingWish} onAdd={handleAdd} onSave={handleSave} headerAction={closeButton} />
      </Drawer>
    </>
  )
}

export default memo(WishlistPanel)
