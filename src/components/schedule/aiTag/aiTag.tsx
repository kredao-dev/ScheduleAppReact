import { useId, useState } from "react"
import styles from "./aiTag.module.scss"

/** Звёздочка у кабинета, распознанного нейросетью: «ИИ-ответ». */
export const AiTag = () => {
    const [open, setOpen] = useState(false)
    const hintId = useId()

    return (
        <span className={styles.aiTag}>
            <button
                type="button"
                className={styles.aiTag__mark}
                aria-label="Кабинет распознан нейросетью"
                aria-describedby={hintId}
                onClick={(event) => {
                    event.stopPropagation()
                    setOpen((value) => !value)
                }}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                onFocus={() => setOpen(true)}
                onBlur={() => setOpen(false)}
            >
                *
            </button>
            <span
                id={hintId}
                role="tooltip"
                className={`${styles.aiTag__tooltip} ${
                    open ? styles["aiTag__tooltip_open"] : ""
                }`}
            >
                ИИ-ответ
            </span>
        </span>
    )
}
