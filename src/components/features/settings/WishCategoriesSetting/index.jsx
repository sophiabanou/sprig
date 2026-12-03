import { memo, useMemo } from 'react'
import { useCategoryActions } from '../../../../hooks/useCategoryActions'
import { useWishStore } from '../../../../store/useWishStore'
import { ROUTE_SECTIONS } from '../../../../utils/route'
import Button from '../../../ui/Button'
import Drawer from '../../../ui/Drawer'
import Icon from '../../../ui/Icon'
import IconButton from '../../../ui/IconButton'
import CategoryForm from '../../wishlist/CategoryForm'
import CategoryRow from '../../wishlist/CategoryRow'
import SettingsSection from '../SettingsSection'
import styles from './WishCategoriesSetting.module.css'

function WishCategoriesSetting() {
  const categories = useWishStore((state) => state.categories)
  const wishes = useWishStore((state) => state.wishes)
  const {
    headingRef,
    isOpen,
    formKey,
    editingCategory,
    handleNew,
    handleEdit,
    handleAdd,
    handleSave,
    handleDelete,
    handleClose,
    handleClosed,
  } = useCategoryActions()

  const wishCounts = useMemo(
    () =>
      wishes.reduce((counts, wish) => {
        counts[wish.categoryId] = (counts[wish.categoryId] ?? 0) + 1
        return counts
      }, {}),
    [wishes],
  )

  const closeButton = useMemo(
    () => <IconButton label="Close" icon="close" onClick={handleClose} />,
    [handleClose],
  )

  return (
    <SettingsSection title="Wishlist" sectionId={ROUTE_SECTIONS.WISH_CATEGORIES} headingRef={headingRef}>
      <div className={styles.card}>
        <div className={styles.top}>
          <div className={styles.text}>
            <p className={`${styles.title} textHeading`}>Categories</p>
            <p className={`${styles.description} textBody`}>
              Group your wishes. Deleting a category moves its wishes to Other.
            </p>
          </div>
          <Button variant="secondary" onClick={handleNew}>
            <Icon name="plus" size="sm" />
            New category
          </Button>
        </div>
        {categories.length > 0 ? (
          <ul className={styles.list}>
            {categories.map((category) => (
              <CategoryRow
                key={category.id}
                category={category}
                wishCount={wishCounts[category.id] ?? 0}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </ul>
        ) : (
          <p className={`${styles.empty} textBody`}>No categories yet. Every wish goes under Other.</p>
        )}
      </div>
      <Drawer
        label={editingCategory ? 'Edit category' : 'New category'}
        isOpen={isOpen}
        onClose={handleClose}
        onClosed={handleClosed}
      >
        <CategoryForm
          key={formKey}
          category={editingCategory}
          onAdd={handleAdd}
          onSave={handleSave}
          headerAction={closeButton}
        />
      </Drawer>
    </SettingsSection>
  )
}

export default memo(WishCategoriesSetting)
