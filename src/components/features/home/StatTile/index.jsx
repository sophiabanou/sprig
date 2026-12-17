import { memo } from 'react'
import { getToneClass } from '../../../../utils/tones'
import Icon from '../../../ui/Icon'
import styles from './StatTile.module.css'

/* One area of the app at a glance. The title links to its page, and the link covers the whole tile. */
function StatTile({ title = '', href = '', icon = '', tone = 'lilac', stats = {}, emptyText = '' } = {}) {
  const { isEmpty = true, primary = {}, details = [] } = stats

  return (
    <li className={`${styles.tile} ${getToneClass(tone)}`}>
      <div className={styles.header}>
        <span className={styles.badge}>
          <Icon name={icon} size="sm" />
        </span>
        <h3 className="textButton">
          <a href={href} className={styles.link}>
            {title}
          </a>
        </h3>
        <Icon name="chevronRight" size="sm" className={styles.chevron} />
      </div>
      {isEmpty ? (
        <p className={`${styles.empty} textBody`}>{emptyText}</p>
      ) : (
        <dl className={styles.stats}>
          <div className={styles.primary}>
            <dt className={`${styles.label} textCaption`}>{primary.label}</dt>
            <dd className={`${styles.value} textTitle`}>{primary.value}</dd>
          </div>
          {details.map((detail) => (
            <div key={detail.label} className={styles.detail}>
              <dt className={`${styles.label} textBody`}>{detail.label}</dt>
              <dd className={`${styles.detailValue} textButton`}>{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </li>
  )
}

export default memo(StatTile)
